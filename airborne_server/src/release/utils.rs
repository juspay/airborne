// Copyright 2025 Juspay Technologies
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//    http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
use std::{
    collections::{BTreeMap, HashMap, HashSet},
    str::FromStr,
};

use actix_web::web::{self, Json};
use aws_smithy_types::Document;
use chrono::{DateTime, TimeZone, Utc};
use diesel::{
    prelude::*,
    sql_query,
    sql_types::{Array, Integer, Text},
};
use http::{uri::PathAndQuery, Uri};
use log::{debug, info};
use serde_json::Value;
use superposition_provider::utils::ConversionUtils;
use superposition_sdk::{
    operation::list_experiment::ListExperimentOutput,
    types::{ExperimentSortOn, SortBy, Variant, VariantType},
};
use url::form_urlencoded;

use crate::{
    file::utils::parse_file_key,
    package::utils::parse_package_key,
    release::types::*,
    run_blocking, types as airborne_types,
    types::{ABError, AppState},
    utils::db::{models::FileEntry, DbPool},
    utils::db::{models::PackageV2Entry, schema::hyperotaserver::packages_v2::dsl as packages_dsl},
    utils::redis::RedisCache,
};

pub fn extract_files_from_configs(opt_obj: &Option<Document>, key: &str) -> Option<Vec<String>> {
    opt_obj.as_ref().and_then(|doc| {
        if let Document::Object(obj) = doc {
            let v: Option<Vec<String>> = obj.get(key).and_then(document_to_value).and_then(|v| {
                v.as_array().map(|arr| {
                    arr.iter()
                        .filter_map(|val| val.as_str().map(|s| s.to_string()))
                        .collect()
                })
            });
            v
        } else {
            None
        }
    })
}

pub fn extract_string_from_configs(opt_obj: &Option<Document>, key: &str) -> Option<String> {
    opt_obj.as_ref().and_then(|doc| {
        if let Document::Object(obj) = doc {
            obj.get(key)
                .and_then(document_to_value)
                .and_then(|v| v.as_str().map(|s| s.to_string()))
        } else {
            None
        }
    })
}

pub fn extract_file_from_configs(opt_obj: &Option<Document>, key: &str) -> Option<String> {
    extract_string_from_configs(opt_obj, key)
}

pub fn extract_files_from_experiment(
    experimental_variant: &Option<&Variant>,
    key: &str,
) -> Vec<String> {
    experimental_variant
        .map(|v| &v.overrides)
        .and_then(|obj| obj.get(key))
        .and_then(|doc| {
            if let Document::Array(arr) = doc {
                Some(
                    arr.iter()
                        .filter_map(|d| {
                            if let Document::String(s) = d {
                                Some(s.clone())
                            } else {
                                None
                            }
                        })
                        .collect::<Vec<String>>(),
                )
            } else {
                None
            }
        })
        .unwrap_or_default()
}

pub fn extract_integer_from_experiment<T>(experimental_variant: &Option<&Variant>, key: &str) -> T
where
    T: Default + From<i32> + From<i64> + From<u32>,
{
    experimental_variant
        .map(|v| &v.overrides)
        .and_then(|obj| obj.get(key))
        .and_then(|doc: &Document| {
            if let Document::Number(s) = doc {
                let f = s.to_f64_lossy();
                if let Ok(i) = i64::try_from(f as i128) {
                    Some(T::from(i))
                } else if let Ok(u) = u32::try_from(f as u64) {
                    Some(T::from(u))
                } else {
                    None
                }
            } else {
                None
            }
        })
        .unwrap_or_default()
}

pub fn extract_string_from_experiment(
    experimental_variant: &Option<&Variant>,
    key: &str,
) -> String {
    experimental_variant
        .map(|v| &v.overrides)
        .and_then(|obj| obj.get(key))
        .and_then(|doc| {
            if let Document::String(s) = doc {
                Some(s.clone())
            } else {
                None
            }
        })
        .unwrap_or_default()
}

pub fn extract_variants_from_experiment(variants: &[Variant]) -> ExperimentVariants {
    let control = variants
        .iter()
        .find(|v| v.variant_type == VariantType::Control)
        .map(|v| v.id.clone())
        .unwrap_or_default();

    let experimentals = variants
        .iter()
        .filter(|v| v.variant_type == VariantType::Experimental)
        .map(|v| v.id.clone())
        .collect();

    ExperimentVariants {
        control,
        experimentals,
    }
}

pub fn extract_file_from_experiment(experimental_variant: &Option<&Variant>, key: &str) -> String {
    extract_string_from_experiment(experimental_variant, key)
}

pub async fn get_files_by_file_keys_async(
    pool: DbPool,
    redis_cache: &Option<RedisCache>,
    organisation: String,
    application: String,
    file_paths: Vec<String>,
) -> airborne_types::Result<Vec<FileEntry>> {
    if file_paths.is_empty() {
        return Ok(vec![]);
    }

    let mut cached_files: Vec<FileEntry> = Vec::new();
    let mut missing_file_keys: Vec<String> = Vec::new();

    // Check Redis cache for each file
    match redis_cache {
        Some(cache) => {
            for file_key in &file_paths {
                let cache_key = cache.key(&organisation, &application, &["file_entry", file_key]);

                match cache.get::<FileEntry>(&cache_key).await {
                    Ok(Some(file_entry)) => {
                        debug!("Cache hit for file: {}", file_key);
                        cached_files.push(file_entry);
                    }
                    Ok(None) => {
                        debug!("Cache miss for file: {}", file_key);
                        missing_file_keys.push(file_key.clone());
                    }
                    Err(e) => {
                        debug!(
                            "Cache error for file {}: {:?}, falling back to DB",
                            file_key, e
                        );
                        missing_file_keys.push(file_key.clone());
                    }
                }
            }
        }
        None => {
            debug!("Redis cache not available, fetching all files from DB");
            missing_file_keys = file_paths.clone();
        }
    };

    // Fetch missing files from database
    let db_files = if !missing_file_keys.is_empty() {
        debug!("Fetching {} files from database", missing_file_keys.len());
        // Clone for use in the macro and after it
        let org_clone = organisation.clone();
        let app_clone = application.clone();

        let db_result = run_blocking!({
            let mut conn = pool.get()?;

            // Partition the keys by lookup kind so each set joins against its own
            // composite index: (org_id, app_id, file_path, version) for versioned keys
            // and the partial (org_id, app_id, file_path, tag) WHERE tag IS NOT NULL for
            // tagged keys. The parallel `*_paths` / value vectors are kept in lockstep so
            // they can be zipped back together via unnest() in SQL.
            let mut version_paths: Vec<String> = Vec::new();
            let mut version_numbers: Vec<i32> = Vec::new();
            let mut tag_paths: Vec<String> = Vec::new();
            let mut tag_values: Vec<String> = Vec::new();
            for file_id in &missing_file_keys {
                let (fp, ver_opt, tag_opt) = parse_file_key(file_id);
                if let Some(v) = ver_opt {
                    version_paths.push(fp);
                    version_numbers.push(v);
                } else if let Some(t) = tag_opt {
                    tag_paths.push(fp);
                    tag_values.push(t);
                } else {
                    return Err(ABError::BadRequest("Invalid file key format".to_string()));
                }
            }

            // Build a SQL Query that joins the files table against the unnest() of the versioned and tagged keys.
            let files: Vec<FileEntry> = sql_query(
                "SELECT f.* FROM hyperotaserver.files f \
                 JOIN unnest($1::text[], $2::int4[]) AS k(file_path, version) \
                   ON f.file_path = k.file_path AND f.version = k.version \
                 WHERE f.org_id = $5 AND f.app_id = $6 \
                 UNION \
                 SELECT f.* FROM hyperotaserver.files f \
                 JOIN unnest($3::text[], $4::text[]) AS k(file_path, tag) \
                   ON f.file_path = k.file_path AND f.tag = k.tag \
                 WHERE f.org_id = $5 AND f.app_id = $6",
            )
            .bind::<Array<Text>, _>(&version_paths)
            .bind::<Array<Integer>, _>(&version_numbers)
            .bind::<Array<Text>, _>(&tag_paths)
            .bind::<Array<Text>, _>(&tag_values)
            .bind::<Text, _>(&org_clone)
            .bind::<Text, _>(&app_clone)
            .load(&mut conn)?;

            Ok(files)
        })?;

        // Cache the fetched files in Redis
        if let Some(cache) = redis_cache {
            debug!("Caching {} files in Redis", db_result.len());

            for file_entry in &db_result {
                let file_key = format!("{}@version:{}", file_entry.file_path, file_entry.version);

                let file_key_tag = file_entry
                    .tag
                    .as_ref()
                    .map(|tag| format!("{}@tag:{}", file_entry.file_path, tag));

                let cache_key = cache.key(&organisation, &application, &["file_entry", &file_key]);
                debug!("Caching file {}: {:?}", file_key, file_entry);

                // Cache for 3 days
                const FILE_CACHE_TTL: usize = 259200;

                if let Err(e) = cache.set_ex(&cache_key, file_entry, FILE_CACHE_TTL).await {
                    debug!("Failed to cache file {}: {:?}", file_key, e);
                } else {
                    debug!("Cached file: {}", file_key);
                }

                if let Some(fk_tag) = file_key_tag {
                    let cache_key_tag =
                        cache.key(&organisation, &application, &["file_entry", &fk_tag]);
                    debug!("Caching file {}: {:?}", fk_tag, file_entry);

                    if let Err(e) = cache
                        .set_ex(&cache_key_tag, file_entry, FILE_CACHE_TTL)
                        .await
                    {
                        debug!("Failed to cache file {}: {:?}", fk_tag, e);
                    } else {
                        debug!("Cached file: {}", fk_tag);
                    }
                }
            }
        } else {
            debug!("Redis cache not available, skipping caching of DB fetched files");
        }

        db_result
    } else {
        Vec::new()
    };

    let mut all_files = cached_files;
    all_files.extend(db_files);

    Ok(all_files)
}

pub fn build_release_experiment_from_experiment(
    experiment: &superposition_sdk::types::ExperimentResponse,
    package_version: i32,
) -> ReleaseExperiment {
    ReleaseExperiment {
        experiment_id: experiment.id.to_string(),
        experiment_variants: extract_variants_from_experiment(experiment.variants()),
        package_version,
        config_version: format!("v{}", package_version),
        created_at: dt(&experiment.created_at),
        traffic_percentage: experiment.traffic_percentage as u32,
        status: match experiment.status {
            superposition_sdk::types::ExperimentStatusType::Created => "CREATED",
            superposition_sdk::types::ExperimentStatusType::Inprogress => "INPROGRESS",
            superposition_sdk::types::ExperimentStatusType::Concluded => "CONCLUDED",
            superposition_sdk::types::ExperimentStatusType::Discarded => "DISCARDED",
            _ => "UNKNOWN",
        }
        .to_string(),
    }
}

pub fn dt(x: &aws_smithy_types::DateTime) -> String {
    // Convert smithy datetime to milliseconds since epoch
    let millis_since_epoch = x.to_millis().unwrap_or(0);

    // Split into whole seconds and remaining milliseconds
    let secs = millis_since_epoch / 1000;
    let millis = (millis_since_epoch % 1000) as u32;

    // Create DateTime from seconds + nanos
    let datetime = DateTime::from_timestamp(secs, millis * 1_000_000);

    // Format in ISO 8601 with milliseconds
    datetime
        .unwrap_or_else(Utc::now)
        .format("%Y-%m-%dT%H:%M:%S%.3fZ")
        .to_string()
}

// Helper function to convert serde_json::Value to Document
pub fn value_to_document(value: &serde_json::Value) -> Document {
    match value {
        serde_json::Value::Null => Document::Null,
        serde_json::Value::Bool(b) => Document::Bool(*b),
        serde_json::Value::Number(n) => {
            if let Some(i) = n.as_i64() {
                if i >= 0 {
                    Document::Number(aws_smithy_types::Number::PosInt(i as u64))
                } else {
                    Document::Number(aws_smithy_types::Number::NegInt(i))
                }
            } else if let Some(f) = n.as_f64() {
                Document::Number(aws_smithy_types::Number::Float(f))
            } else {
                Document::Null
            }
        }
        serde_json::Value::String(s) => Document::String(s.clone()),
        serde_json::Value::Array(arr) => {
            let docs: Vec<Document> = arr.iter().map(value_to_document).collect();
            Document::Array(docs)
        }
        serde_json::Value::Object(obj) => {
            let map: std::collections::HashMap<String, Document> = obj
                .iter()
                .map(|(k, v)| (k.clone(), value_to_document(v)))
                .collect();
            Document::Object(map)
        }
    }
}

// Helper function to convert Document to serde_json::Value
pub fn document_to_value(doc: &Document) -> Option<serde_json::Value> {
    match doc {
        Document::Null => Some(serde_json::Value::Null),
        Document::Bool(b) => Some(serde_json::Value::Bool(*b)),
        Document::Number(n) => match n {
            aws_smithy_types::Number::NegInt(i) => {
                Some(serde_json::Value::Number(serde_json::Number::from(*i)))
            }
            aws_smithy_types::Number::PosInt(i) => {
                if let Ok(i_as_i64) = i64::try_from(*i) {
                    Some(serde_json::Value::Number(serde_json::Number::from(
                        i_as_i64,
                    )))
                } else {
                    Some(serde_json::Value::Null)
                }
            }
            aws_smithy_types::Number::Float(f) => {
                if let Some(num) = serde_json::Number::from_f64(*f) {
                    Some(serde_json::Value::Number(num))
                } else {
                    Some(serde_json::Value::Null)
                }
            }
        },
        Document::String(s) => Some(serde_json::Value::String(s.clone())),
        Document::Array(arr) => {
            let values: Option<Vec<serde_json::Value>> =
                arr.iter().map(document_to_value).collect();
            values.map(serde_json::Value::Array)
        }
        Document::Object(obj) => {
            let map: Option<serde_json::Map<String, serde_json::Value>> = obj
                .iter()
                .map(|(k, v)| document_to_value(v).map(|val| (k.clone(), val)))
                .collect();
            map.map(serde_json::Value::Object)
        }
    }
}

pub fn parse_kv_string(input: &str) -> HashMap<String, Value> {
    input
        .split(';')
        .filter(|pair| !pair.is_empty())
        .filter_map(|pair| {
            let mut parts = pair.splitn(2, '=');
            let key = parts.next()?.trim();
            let value = parts.next()?.trim();
            Some((key.to_string(), Value::String(value.to_string())))
        })
        .collect()
}

pub async fn invalidate_cf(
    client: &aws_sdk_cloudfront::Client,
    path: String,
    distribution_id: &str,
) -> airborne_types::Result<()> {
    // Make this unique on each call
    let caller_reference = format!("invalidate-{}", uuid::Uuid::new_v4());

    let paths = aws_sdk_cloudfront::types::Paths::builder()
        .items(path)
        .quantity(1)
        .build()
        .map_err(|e| ABError::InternalServerError(format!("Failed to build paths: {}", e)))?;

    let batch = aws_sdk_cloudfront::types::InvalidationBatch::builder()
        .caller_reference(caller_reference)
        .paths(paths)
        .build()
        .map_err(|e| {
            ABError::InternalServerError(format!("Failed to build invalidation batch: {}", e))
        })?;

    let resp = client
        .create_invalidation()
        .distribution_id(distribution_id)
        .invalidation_batch(batch)
        .send()
        .await
        .map_err(|e| {
            ABError::InternalServerError(format!("Failed to send invalidation request: {}", e))
        })?;

    resp.invalidation()
        .map(|inv| {
            info!("Invalidation created: {:?}", inv.id);
        })
        .unwrap_or_else(|| {
            info!("Invalidation created but no ID returned");
        });

    Ok(())
}

fn smithy_time_to_chrono(ts: &aws_smithy_types::DateTime) -> DateTime<Utc> {
    Utc.timestamp_nanos(ts.as_nanos() as i64)
}

/// Superposition config-key prefix the unresolved bundle is narrowed to.
const PROPERTIES_PREFIX: &str = "config.properties";

/// Redis key part for the cached bundle, under the shared `<prefix>:<org>:<app>:`
/// namespace.
const UNRESOLVED_PROPERTIES_KEY: &str = "unresolved_properties";

/// Backstop only — every mutation that can change the bundle refreshes it
/// explicitly (see [`refresh_unresolved_properties`]).
const UNRESOLVED_PROPERTIES_TTL: usize = 7 * 24 * 60 * 60;

/// Fetches the unresolved Superposition bundle for a workspace, narrowed to the
/// `config.properties` key space, in the shape `superposition_core` consumes.
pub async fn fetch_unresolved_properties(
    state: &web::Data<AppState>,
    workspace_name: &str,
) -> airborne_types::Result<UnresolvedProperties> {
    let superposition_org_id = state.env.superposition_org_id.clone();

    let config_fut = state
        .superposition_client
        .get_config()
        .org_id(superposition_org_id.clone())
        .workspace_id(workspace_name.to_string())
        .prefix(PROPERTIES_PREFIX)
        .send();

    let experiments_fut = state
        .superposition_client
        .get_experiment_config()
        .org_id(superposition_org_id)
        .workspace_id(workspace_name.to_string())
        .prefix(PROPERTIES_PREFIX)
        .send();

    let (config_output, experiment_output) = tokio::join!(config_fut, experiments_fut);

    let config_output = config_output.map_err(|e| {
        ABError::InternalServerError(format!("Failed to fetch config from Superposition: {}", e))
    })?;
    let experiment_output = experiment_output.map_err(|e| {
        ABError::InternalServerError(format!(
            "Failed to fetch experiment config from Superposition: {}",
            e
        ))
    })?;

    let config_version = config_output.version.clone();
    let config_last_modified = smithy_time_to_chrono(&config_output.last_modified);
    let experiments_last_modified = smithy_time_to_chrono(&experiment_output.last_modified);

    // Reuse the SDK -> superposition_types conversion the local-resolution
    // provider uses, so the payload is byte-identical to what a client that
    // talked to Superposition directly would have received.
    let config = ConversionUtils::convert_get_config_response(config_output)
        .map_err(|e| ABError::InternalServerError(format!("Failed to convert config: {}", e)))?;
    let experiment_config = ConversionUtils::convert_experiment_config_response(experiment_output)
        .map_err(|e| {
            ABError::InternalServerError(format!("Failed to convert experiment config: {}", e))
        })?;

    fn to_value<T: serde::Serialize>(what: &str, v: &T) -> airborne_types::Result<Value> {
        serde_json::to_value(v).map_err(|e| {
            ABError::InternalServerError(format!("Failed to serialise {}: {}", what, e))
        })
    }

    Ok(UnresolvedProperties {
        config: to_value("config", &config)?,
        config_version,
        config_last_modified,
        experiments: to_value("experiments", &experiment_config.experiments)?,
        experiment_groups: to_value("experiment groups", &experiment_config.experiment_groups)?,
        experiments_last_modified,
    })
}

/// Redis-first read of the unresolved bundle for an (org, app).
///
/// Cache-aside rather than [`RedisCache::get_or_try_set`] on purpose: that helper
/// propagates a Redis error instead of falling through, and losing Redis should
/// cost latency, not the bundle. A Redis failure is logged and treated as a miss.
///
/// Populates with `SET … NX` so that a reader whose fetch raced a mutation cannot
/// clobber the newer bundle [`refresh_unresolved_properties`] wrote. Writers still
/// overwrite unconditionally — theirs is always the authoritative value.
pub async fn get_unresolved_properties(
    state: &web::Data<AppState>,
    organisation: &str,
    application: &str,
    workspace_name: &str,
) -> airborne_types::Result<UnresolvedProperties> {
    let cached_key = state
        .redis_cache
        .as_ref()
        .map(|cache| cache.key(organisation, application, &[UNRESOLVED_PROPERTIES_KEY]));

    if let (Some(cache), Some(key)) = (state.redis_cache.as_ref(), cached_key.as_ref()) {
        match cache.get::<UnresolvedProperties>(key).await {
            Ok(Some(hit)) => return Ok(hit),
            Ok(None) => {}
            Err(e) => log::warn!(
                "[UNRESOLVED PROPERTIES] cache read failed for {}/{}, falling back to \
                 Superposition: {}",
                organisation,
                application,
                e
            ),
        }
    }

    let fresh = fetch_unresolved_properties(state, workspace_name).await?;

    if let (Some(cache), Some(key)) = (state.redis_cache.as_ref(), cached_key.as_ref()) {
        match cache
            .set_ex_nx(key, &fresh, UNRESOLVED_PROPERTIES_TTL)
            .await
        {
            Ok(true) => {}
            Ok(false) => debug!(
                "[UNRESOLVED PROPERTIES] cache was populated concurrently for {}/{}; keeping \
                 the stored bundle",
                organisation, application
            ),
            Err(e) => log::warn!(
                "[UNRESOLVED PROPERTIES] cache write failed for {}/{}: {}",
                organisation,
                application,
                e
            ),
        }
    }

    Ok(fresh)
}

/// Re-reads the bundle from Superposition and writes it back to the cache.
///
/// Call this from every mutation that can change what the bundle contains
pub async fn refresh_unresolved_properties(
    state: &web::Data<AppState>,
    organisation: &str,
    application: &str,
    workspace_name: &str,
) {
    let Some(cache) = state.redis_cache.as_ref() else {
        return;
    };

    let key = cache.key(organisation, application, &[UNRESOLVED_PROPERTIES_KEY]);

    let outcome = match fetch_unresolved_properties(state, workspace_name).await {
        Err(e) => Err(format!("could not re-read from Superposition: {}", e)),
        Ok(fresh) => cache
            .set_ex(&key, &fresh, UNRESOLVED_PROPERTIES_TTL)
            .await
            .map_err(|e| format!("cache write failed: {}", e)),
    };

    let Err(reason) = outcome else {
        info!(
            "[UNRESOLVED PROPERTIES] refreshed cache for {}/{}",
            organisation, application
        );
        return;
    };

    // Whatever went wrong, the pre-mutation bundle must not survive in the cache.
    log::error!(
        "[UNRESOLVED PROPERTIES] {} for {}/{}; dropping the cached entry so the next reader \
         refills it",
        reason,
        organisation,
        application
    );
    if let Err(e) = cache.del(&key).await {
        log::error!(
            "[UNRESOLVED PROPERTIES] dropping the cached entry for {}/{} also failed; stale \
             properties may be served until the {}s TTL expires: {}",
            organisation,
            application,
            UNRESOLVED_PROPERTIES_TTL,
            e
        );
    }
}

pub async fn check_non_concluded_releases(
    superposition_org_id: String,
    dims: HashMap<String, Value>,
    state: web::Data<AppState>,
    workspace: String,
) -> airborne_types::Result<bool> {
    let experiments_list = list_experiments_by_context(
        ListExperimentsQuery {
            superposition_org_id: superposition_org_id.clone(),
            workspace_name: workspace.clone(),
            context: dims,
            strict_mode: true,
            page: None,
            count: None,
            all: true,
            status: None,
        },
        state.clone(),
    )
    .await?;

    let non_concluded_exists = experiments_list.data().iter().any(|exp| {
        matches!(
            exp.status,
            superposition_sdk::types::ExperimentStatusType::Created
                | superposition_sdk::types::ExperimentStatusType::Inprogress
        )
    });
    Ok(non_concluded_exists)
}

/// The first file path that appears at two versions, as (path, lower,
/// higher). A device keeps one file per path, so a release can carry only
/// one version of each; the same file seen twice is not a clash.
fn path_with_two_versions(files: &[FileEntry]) -> Option<(String, i32, i32)> {
    let mut version_by_path: HashMap<&str, i32> = HashMap::new();
    for file in files {
        match version_by_path.insert(&file.file_path, file.version) {
            Some(prev) if prev != file.version => {
                return Some((
                    file.file_path.clone(),
                    prev.min(file.version),
                    prev.max(file.version),
                ));
            }
            _ => {}
        }
    }
    None
}

/// Drop exact repeats of a file key, keeping the first-seen order. Other
/// versions of the same path are kept; `path_with_two_versions` decides them.
fn unique_keys(keys: Vec<String>) -> Vec<String> {
    let mut seen = HashSet::new();
    keys.into_iter()
        .filter(|k| seen.insert(k.clone()))
        .collect()
}

pub async fn build_overrides(
    req: &Json<CreateReleaseRequest>,
    superposition_org_id: String,
    application: String,
    organisation: String,
    dims: HashMap<String, Value>,
    state: web::Data<AppState>,
    workspace: String,
) -> airborne_types::Result<BuildOverrides> {
    let resolved_config_builder = dims.iter().fold(
        state
            .superposition_client
            .get_resolved_config()
            .workspace_id(workspace.clone())
            .org_id(superposition_org_id.clone())
            .context("variantIds", vec![].into()),
        |builder, (key, value)| {
            builder.context(
                key.clone(),
                Document::String(value.as_str().unwrap_or("").to_string()),
            )
        },
    );

    let resolved_config = resolved_config_builder.send().await;
    info!("resolved config result: {:?}", resolved_config);

    let config_document = match resolved_config {
        Ok(config) => {
            info!("config from superposition: {:?}", config);
            Some(config.config)
        }
        Err(e) => {
            info!("Failed to get resolved config: {}", e);
            None
        }
    };

    let imp_from_configs = extract_files_from_configs(&config_document, "package.important");
    let lazy_from_configs = extract_files_from_configs(&config_document, "package.lazy");
    let resources_from_configs = extract_files_from_configs(&config_document, "resources");

    // If you give me package_id -> I'll expect you to provide me complete important and lazy splits
    // If you just want to PATCH the important or lazy blocks -> DO NOT provide me the package_id
    //
    let mut package_update = false;
    let mut is_first_release = false;
    let opt_pkg_version_from_config = &config_document.as_ref().and_then(|doc| {
        if let Document::Object(obj) = doc {
            obj.get("package.version").and_then(document_to_value)
        } else {
            None
        }
    });
    if let Some(pkg_version_from_config) = opt_pkg_version_from_config {
        is_first_release = pkg_version_from_config == 0;
    }
    let pkg_version = if let Some(package_id) = &req.package_id {
        package_update = true;
        let (version_opt, _) = parse_package_key(package_id);
        version_opt.ok_or_else(|| {
            ABError::InternalServerError(format!(
                "Package ID should contain version: {}",
                package_id
            ))
        })?
    } else {
        if is_first_release {
            return Err(ABError::BadRequest(
                "First release must provide package_id".to_string(),
            ));
        }
        if !opt_pkg_version_from_config.is_some() {
            let pool = state.db_pool.clone();
            let org = organisation.clone();
            let app = application.clone();

            run_blocking!({
                let mut conn = pool.get()?;
                packages_dsl::packages_v2
                    .filter(
                        packages_dsl::org_id
                            .eq(&org)
                            .and(packages_dsl::app_id.eq(&app)),
                    )
                    .order_by(packages_dsl::version.desc())
                    .select(packages_dsl::version)
                    .first::<i32>(&mut conn)
                    .map_err(|_| {
                        ABError::NotFound("No packages found for this application".to_string())
                    })
            })?
        } else {
            let version = opt_pkg_version_from_config
                .as_ref()
                .and_then(|v| v.as_i64())
                .map(|v| v as i32)
                .ok_or_else(|| {
                    ABError::BadRequest("Could not extract package version from config".to_string())
                })?;
            version
        }
    };

    let package_data = {
        let pool = state.db_pool.clone();
        let org = organisation.clone();
        let app = application.clone();

        run_blocking!({
            let mut conn = pool.get()?;
            packages_dsl::packages_v2
                .filter(
                    packages_dsl::org_id
                        .eq(&org)
                        .and(packages_dsl::app_id.eq(&app))
                        .and(packages_dsl::version.eq(pkg_version)),
                )
                .select(PackageV2Entry::as_select())
                .first::<PackageV2Entry>(&mut conn)
                .map_err(|_| {
                    ABError::NotFound(format!("Package version {} not found", pkg_version))
                })
        })?
    };

    // check any resources don't overlap with important or lazy
    let check_resource_duplicacy = |resources: &Vec<String>| -> bool {
        for resource in resources {
            if package_data.files.contains(&Some(resource.clone())) {
                return true;
            }
        }
        false
    };

    // check if a file group exists in package  -> returns (exists, file_that_does_not_exist)
    let check_file_group_exists_in_package = |file_paths: &Vec<String>| -> (bool, Option<String>) {
        for file_path in file_paths {
            if !package_data.files.contains(&Some(file_path.clone())) {
                return (false, Some(file_path.clone()));
            }
        }
        (true, None)
    };

    let (final_important, final_lazy, final_resources, final_properties) =
        if let Some(package_req) = &req.package {
            // case where package_id is provided -> Expect to get important and lazy : package_update is true
            // case where package_id is not provided and package block is provided -> Use whatever is in request package and others from config : package_update is false
            let mut f_imp: Option<Vec<String>> = if package_update {
                Some(vec![])
            } else {
                imp_from_configs
            };
            let mut f_lazy: Option<Vec<String>> = if package_update {
                Some(vec![])
            } else {
                lazy_from_configs
            };

            if let Some(req_imp) = &package_req.important {
                let (exists, file_that_does_not_exist) =
                    check_file_group_exists_in_package(req_imp);
                if !exists {
                    return Err(ABError::BadRequest(format!(
                        "Important file '{}' not found in package {}",
                        file_that_does_not_exist.unwrap_or_default(),
                        pkg_version
                    )));
                }
                f_imp = Some(req_imp.clone());
            }

            if let Some(req_lazy) = &package_req.lazy {
                let (exists, file_that_does_not_exist) =
                    check_file_group_exists_in_package(req_lazy);
                if !exists {
                    return Err(ABError::BadRequest(format!(
                        "Lazy file '{}' not found in package {}",
                        file_that_does_not_exist.unwrap_or_default(),
                        pkg_version
                    )));
                }
                f_lazy = Some(req_lazy.clone());
            }
            if let (Some(important), Some(lazy)) = (&package_req.important, &package_req.lazy) {
                let important_set: HashSet<&String> = important.iter().collect();
                let lazy_set: HashSet<&String> = lazy.iter().collect();
                let overlap: Vec<&String> =
                    important_set.intersection(&lazy_set).cloned().collect();
                if !overlap.is_empty() {
                    return Err(ABError::BadRequest(format!(
                        "Files cannot be in both important and lazy splits: {:?}",
                        overlap
                    )));
                }
            }

            let f_resources = if let Some(resources) = &req.resources {
                if check_resource_duplicacy(resources) {
                    return Err(ABError::BadRequest(format!(
                        "Resource cannot be a file in package {}",
                        pkg_version
                    )));
                }
                req.resources.clone()
            } else {
                if resources_from_configs.is_some()
                    && check_resource_duplicacy(&resources_from_configs.clone().unwrap_or_default())
                {
                    return Err(ABError::BadRequest(format!(
                        "Resource cannot be a file in package {}",
                        pkg_version
                    )));
                }
                resources_from_configs
            };

            (f_imp, f_lazy, f_resources, package_req.properties.clone())
        } else {
            // handle if package id is provided but package block was not provided
            if req.package_id.is_some() {
                return Err(ABError::BadRequest(
                    "Package ID provided but no package block in request".to_string(),
                ));
            }

            (
                imp_from_configs,
                lazy_from_configs,
                resources_from_configs,
                None,
            )
        };
    // The same resource key listed twice is kept once.
    let final_resources = final_resources.map(unique_keys);

    info!(
        "Final: {:?}",
        (
            final_important.clone(),
            final_lazy.clone(),
            final_resources.clone()
        )
    );

    let combined_files = package_data
        .files
        .iter()
        .filter_map(|f| f.as_ref().cloned())
        .chain(final_resources.clone().unwrap_or_default())
        .chain(vec![package_data.index.clone()])
        .collect::<Vec<String>>();

    let files = get_files_by_file_keys_async(
        state.db_pool.clone(),
        &state.redis_cache,
        organisation.clone(),
        application.clone(),
        combined_files.clone(),
    )
    .await
    .map_err(|e| ABError::InternalServerError(format!("Failed to get files by keys: {}", e)))?;

    if files.len() != combined_files.len() {
        return Err(ABError::InternalServerError(
            "Some files were missing in DB".to_string(),
        ));
    }

    // Package files, index and resources together: one version per path.
    if let Some((path, lower, higher)) = path_with_two_versions(&files) {
        return Err(ABError::BadRequest(format!(
            "File '{}' is included in this release at version {} and version {}; \
             a release can contain only one version of a file",
            path, lower, higher
        )));
    }

    let config_version = uuid::Uuid::new_v4().to_string();

    let mut control_overrides = std::collections::HashMap::new();
    control_overrides.insert(
        "package.version".to_string(),
        Document::Number(aws_smithy_types::Number::PosInt(pkg_version as u64)),
    );

    let put_config_props_in_experiment = |properties: &BTreeMap<String, Document>,
                                          overrides_map: &mut HashMap<String, Document>|
     -> () {
        for (key, value) in properties {
            overrides_map.insert(format!("config.properties.{}", key), value.clone());
        }
    };

    let opt_old_config_props = config_document.as_ref().and_then(|doc| {
        if let Document::Object(obj) = doc {
            Some(
                obj.iter()
                    .filter_map(|(k, v)| {
                        if k.starts_with("config.properties.") {
                            Some((
                                k.strip_prefix("config.properties.").unwrap().to_string(),
                                v.clone(),
                            ))
                        } else {
                            None
                        }
                    })
                    .collect::<BTreeMap<_, _>>(),
            )
        } else {
            None
        }
    });
    let opt_old_config_props_cloned = opt_old_config_props.clone();

    if let Some(Document::Object(obj)) = &config_document {
        for (key, value) in obj {
            // Skip build-tracking keys that are not part of release experiments
            if key.starts_with("build.") {
                continue;
            }
            control_overrides.insert(key.clone(), value.clone());
        }
    } else {
        return Err(ABError::InternalServerError(
            "Resolved config is not an object".to_string(),
        ));
    }

    let mut experimental_overrides: std::collections::HashMap<String, Document> =
        std::collections::HashMap::new();
    experimental_overrides.insert(
        "config.version".to_string(),
        Document::String(config_version.clone()),
    );
    experimental_overrides.insert(
        "config.boot_timeout".to_string(),
        Document::Number(aws_smithy_types::Number::PosInt(req.config.boot_timeout)),
    );
    experimental_overrides.insert(
        "config.release_config_timeout".to_string(),
        Document::Number(aws_smithy_types::Number::PosInt(
            req.config.release_config_timeout,
        )),
    );
    experimental_overrides.insert(
        "config.properties".to_string(),
        Document::Object(std::collections::HashMap::new()),
    );
    let config_properties: BTreeMap<String, aws_smithy_types::Document> =
        if let Some(ref props) = req.config.properties {
            props
                .iter()
                .map(|(k, v)| (k.clone(), value_to_document(v)))
                .collect()
        } else {
            opt_old_config_props_cloned.unwrap_or_default()
        };

    put_config_props_in_experiment(&config_properties, &mut experimental_overrides);
    experimental_overrides.insert(
        "package.name".to_string(),
        Document::String(application.clone()),
    );
    experimental_overrides.insert(
        "package.version".to_string(),
        Document::Number(aws_smithy_types::Number::PosInt(pkg_version as u64)),
    );
    experimental_overrides.insert(
        "package.index".to_string(),
        Document::String(package_data.index.clone()),
    );

    if let Some(ref properties) = final_properties {
        experimental_overrides.insert(
            "package.properties".to_string(),
            value_to_document(properties),
        );
    } else {
        experimental_overrides.insert(
            "package.properties".to_string(),
            Document::Object(std::collections::HashMap::new()),
        );
    }
    if let Some(ref imp_vec) = final_important {
        let imp_docs: Vec<Document> = imp_vec.iter().cloned().map(Document::String).collect();
        experimental_overrides.insert("package.important".to_string(), Document::Array(imp_docs));
    }
    if let Some(ref lazy_vec) = final_lazy {
        let lazy_docs: Vec<Document> = lazy_vec.iter().cloned().map(Document::String).collect();
        experimental_overrides.insert("package.lazy".to_string(), Document::Array(lazy_docs));
    }
    if let Some(ref resources) = final_resources {
        let res_docs: Vec<Document> = resources.iter().cloned().map(Document::String).collect();
        experimental_overrides.insert("resources".to_string(), Document::Array(res_docs));
    }

    info!("Control overrides: {:?}", control_overrides);
    info!("Experimental overrides: {:?}", experimental_overrides);

    Ok(BuildOverrides {
        final_important,
        package_data,
        is_first_release,
        final_lazy,
        final_resources,
        config_version,
        config_properties,
        pkg_version,
        files,
        final_properties,
        control_overrides,
        experimental_overrides,
    })
}

pub async fn list_experiments_by_context(
    experiment_query: ListExperimentsQuery,
    state: web::Data<AppState>,
) -> airborne_types::Result<ListExperimentOutput> {
    let mut experiments_builder = state
        .superposition_client
        .list_experiment()
        .org_id(experiment_query.superposition_org_id)
        .workspace_id(experiment_query.workspace_name)
        .dimension_match_strategy(superposition_sdk::types::DimensionMatchStrategy::Exact)
        .global_experiments_only(
            experiment_query.context.is_empty() && experiment_query.strict_mode,
        )
        .sort_on(ExperimentSortOn::CreatedAt)
        .sort_by(SortBy::Desc);

    if experiment_query.all || (experiment_query.page.is_none() && experiment_query.count.is_none())
    {
        experiments_builder = experiments_builder.all(true);
    } else {
        if let Some(p) = experiment_query.page {
            experiments_builder = experiments_builder.page(p as i32);
        }
        if let Some(c) = experiment_query.count {
            experiments_builder = experiments_builder.count(c as i32);
        }
    }

    if let Some(s) = experiment_query.status {
        experiments_builder = experiments_builder.status(s);
    }

    let experiments_builder = experiments_builder.customize().mutate_request(move |req| {
        let uri: http::Uri = match req.uri().parse() {
            Ok(uri) => uri,
            Err(e) => {
                info!("Failed to parse URI from request: {:?}", e);
                return;
            }
        };

        let mut parts = uri.into_parts();
        let (path, existing_q) = match parts.path_and_query.take() {
            Some(pq) => {
                let s = pq.as_str();
                match s.split_once('?') {
                    Some((p, q)) => (p.to_string(), Some(q.to_string())),
                    None => (s.to_string(), None),
                }
            }
            None => ("/".to_string(), None),
        };

        let mut ser = form_urlencoded::Serializer::new(String::new());
        if let Some(eq) = existing_q {
            for (k, v) in form_urlencoded::parse(eq.as_bytes()) {
                ser.append_pair(&k, &v);
            }
        }
        for (k, v) in &experiment_query.context {
            if let Some(val_str) = v.as_str() {
                ser.append_pair(&format!("dimension[{k}]"), val_str);
            }
        }

        let new_q = ser.finish();
        let pq = if new_q.is_empty() {
            path
        } else {
            format!("{path}?{new_q}")
        };

        let path_and_query = match PathAndQuery::from_str(&pq) {
            Ok(pq) => pq,
            Err(e) => {
                info!("Failed to create valid path/query from '{}': {:?}", pq, e);
                return; // Skip URI modification on error
            }
        };

        parts.path_and_query = Some(path_and_query);

        let new_uri = match Uri::from_parts(parts) {
            Ok(uri) => uri,
            Err(e) => {
                info!("Failed to create valid URI from parts: {:?}", e);
                return;
            }
        };

        *req.uri_mut() = new_uri.into();
    });

    let experiments_list = experiments_builder.send().await.map_err(|e| {
        info!("Failed to list experiments: {:?}", e);
        ABError::InternalServerError("Failed to list experiments from Superposition".to_string())
    })?;
    Ok(experiments_list)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn file(path: &str, version: i32) -> FileEntry {
        FileEntry {
            id: uuid::Uuid::new_v4(),
            app_id: "app".to_string(),
            org_id: "org".to_string(),
            version,
            tag: None,
            url: format!("https://cdn.example.com/{}", path),
            file_path: path.to_string(),
            size: 1,
            checksum: "sum".to_string(),
            metadata: serde_json::json!({}),
            created_at: DateTime::<Utc>::from_timestamp(0, 0).unwrap(),
        }
    }

    fn keys(list: &[&str]) -> Vec<String> {
        list.iter().map(|k| k.to_string()).collect()
    }

    // --- path_with_two_versions: a release holds one version per path ---

    #[test]
    fn two_versions_of_one_path_are_reported() {
        let files = vec![
            file("config/hyperpay.json", 2),
            file("index.js", 1),
            file("config/hyperpay.json", 1),
        ];
        assert_eq!(
            path_with_two_versions(&files),
            Some(("config/hyperpay.json".to_string(), 1, 2))
        );
    }

    #[test]
    fn resource_clashing_with_a_package_file_is_reported() {
        // The package brings logo.png v1; a resource asks for v3.
        let files = vec![
            file("index.js", 1),
            file("logo.png", 1),
            file("logo.png", 3),
        ];
        assert_eq!(
            path_with_two_versions(&files),
            Some(("logo.png".to_string(), 1, 3))
        );
    }

    #[test]
    fn same_file_twice_is_not_a_clash() {
        let files = vec![file("a.js", 1), file("a.js", 1)];
        assert_eq!(path_with_two_versions(&files), None);
    }

    #[test]
    fn different_paths_are_not_a_clash() {
        let files = vec![file("a.js", 1), file("b.js", 2), file("c.js", 3)];
        assert_eq!(path_with_two_versions(&files), None);
    }

    #[test]
    fn no_files_is_not_a_clash() {
        assert_eq!(path_with_two_versions(&[]), None);
    }

    // --- unique_keys: an exact repeat is kept once ---

    #[test]
    fn exact_repeats_are_kept_once_in_order() {
        assert_eq!(
            unique_keys(keys(&["b@version:1", "a@version:2", "b@version:1"])),
            keys(&["b@version:1", "a@version:2"])
        );
    }

    #[test]
    fn other_versions_of_a_path_are_both_kept() {
        // The one-version-per-path check, not dedupe, decides these.
        assert_eq!(
            unique_keys(keys(&["a@version:1", "a@version:2"])),
            keys(&["a@version:1", "a@version:2"])
        );
    }
}
