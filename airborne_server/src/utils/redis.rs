use std::{future::Future, sync::Arc};

use log::{debug, error, info};
use redis::aio::ConnectionManager;
use redis::AsyncCommands;
use serde::{de::DeserializeOwned, Serialize};

use crate::{
    types::ABError,
    utils::metrics::{CACHE_FAILS, CACHE_HITS, CACHE_KEY_LEVELS, CACHE_MISSES, INSTANCE_ID},
};

#[derive(Debug)]
pub struct RedisKey {
    key: String,
    labels: Vec<String>,
}

/// Number of fixed (non key-hierarchy) labels: instance, prefix, org, app.
const FIXED_LABELS: usize = 4;

impl RedisKey {
    /// Keep only the first `levels` key-hierarchy labels; report the rest as
    /// `"none"`. The Redis key string itself is unchanged.
    fn with_labeled_levels(mut self, levels: usize) -> Self {
        for level in self.labels.iter_mut().skip(FIXED_LABELS + levels) {
            *level = "none".to_string();
        }
        self
    }
}

#[derive(Clone)]
pub struct RedisCache {
    conn: Arc<ConnectionManager>,
    prefix: String,
}

impl RedisCache {
    /// Create a Redis-backed cache with a shared (multiplexed) connection.
    pub async fn new(client: redis::Client, prefix: impl Into<String>) -> Result<Self, ABError> {
        let mgr = ConnectionManager::new(client)
            .await
            .map_err(|e| ABError::InternalServerError(format!("redis connect: {e}")))?;
        info!("Connected to Redis cache");
        Ok(Self {
            conn: Arc::new(mgr),
            prefix: prefix.into(),
        })
    }

    /// Build a namespaced key: "prefix:org:app:part1:part2:...".
    pub fn key(&self, organisation: &str, application: &str, parts: &[&str]) -> RedisKey {
        let mut k = String::with_capacity(
            self.prefix.len()
                + 1
                + organisation.len()
                + 1
                + application.len()
                + 1
                + parts.iter().map(|s| s.len() + 1).sum::<usize>(),
        );
        k.push_str(&self.prefix);
        k.push(':');
        k.push_str(organisation);
        k.push(':');
        k.push_str(application);
        for p in parts {
            k.push(':');
            k.push_str(p);
        }

        let mut labels = Vec::with_capacity(4 + CACHE_KEY_LEVELS);
        labels.push(INSTANCE_ID.clone());
        labels.push(self.prefix.clone());
        labels.push(organisation.to_string());
        labels.push(application.to_string());

        // Fill up to CACHE_KEY_LEVELS levels, pad with "none"
        for i in 0..CACHE_KEY_LEVELS {
            if let Some(p) = parts.get(i) {
                labels.push((*p).to_string());
            } else {
                labels.push("none".to_string());
            }
        }

        RedisKey { key: k, labels }
    }

    /// Like [`key`](Self::key), but records **constant** metric labels: the
    /// key-hierarchy levels are reported as `"none"` instead of the actual
    /// `parts`.
    ///
    /// Use this when a `parts` value is high-cardinality or secret (e.g. an
    /// OAuth state). The value still goes into the Redis key so lookups work,
    /// but it never becomes a metric label value — avoiding a cardinality
    /// explosion and keeping secrets out of the metrics backend. Note the value
    /// can still appear in the key string that is logged, so callers should
    /// pass a non-secret token (e.g. a hash) rather than the raw secret.
    pub fn key_unlabeled(&self, organisation: &str, application: &str, parts: &[&str]) -> RedisKey {
        self.key(organisation, application, parts)
            .with_labeled_levels(0)
    }

    /// Build the key `"prefix:org:app:namespace:part1:part2:..."`, labelling
    /// metrics with `namespace` only (`level_1`); every level from `parts` is
    /// reported as `"none"`.
    ///
    /// Use this whenever `parts` name an individual entity (a file path +
    /// version/tag, a package id, ...). Labelling them would create a new time
    /// series per entity — e.g. one per file in a release config.
    pub fn key_high_cardinality(
        &self,
        organisation: &str,
        application: &str,
        namespace: &str,
        parts: &[&str],
    ) -> RedisKey {
        let mut all_parts = Vec::with_capacity(1 + parts.len());
        all_parts.push(namespace);
        all_parts.extend_from_slice(parts);
        self.key(organisation, application, &all_parts)
            .with_labeled_levels(1)
    }

    /// GET and JSON-deserialize into T. Returns Ok(None) on cache miss.
    pub async fn get<T: DeserializeOwned>(
        &self,
        redis_key: &RedisKey,
    ) -> Result<Option<T>, ABError> {
        let mut r = (*self.conn).clone();
        let key = redis_key.key.clone();
        let bytes: Option<Vec<u8>> = r.get(&key).await.map_err(|e| {
            error!("Failed to GET {key}: {e}");
            CACHE_FAILS.with_label_values(&redis_key.labels).inc();
            ABError::InternalServerError("service error".to_string())
        })?;

        match bytes {
            None => {
                CACHE_MISSES.with_label_values(&redis_key.labels).inc();
                Ok(None)
            }
            Some(b) => {
                let val = serde_json::from_slice::<T>(&b).map_err(|e| {
                    CACHE_FAILS.with_label_values(&redis_key.labels).inc();
                    error!("Failed to decode cache {key}: {e}");
                    ABError::InternalServerError("service error".to_string())
                })?;
                debug!("Cache hit for key {:?}", redis_key);
                CACHE_HITS.with_label_values(&redis_key.labels).inc();
                Ok(Some(val))
            }
        }
    }

    /// Atomically GET and DELETE (Redis `GETDEL`), JSON-deserializing into T.
    /// Returns `Ok(None)` if the key was absent.
    pub async fn get_del<T: DeserializeOwned>(
        &self,
        redis_key: &RedisKey,
    ) -> Result<Option<T>, ABError> {
        let mut r = (*self.conn).clone();
        let key = redis_key.key.clone();
        let bytes: Option<Vec<u8>> = r.get_del(&key).await.map_err(|e| {
            error!("Failed to GETDEL {key}: {e}");
            CACHE_FAILS.with_label_values(&redis_key.labels).inc();
            ABError::InternalServerError("service error".to_string())
        })?;

        match bytes {
            None => {
                CACHE_MISSES.with_label_values(&redis_key.labels).inc();
                Ok(None)
            }
            Some(b) => {
                let val = serde_json::from_slice::<T>(&b).map_err(|e| {
                    CACHE_FAILS.with_label_values(&redis_key.labels).inc();
                    error!("Failed to decode cache {key}: {e}");
                    ABError::InternalServerError("service error".to_string())
                })?;
                debug!("Cache hit for key {:?}", redis_key);
                CACHE_HITS.with_label_values(&redis_key.labels).inc();
                Ok(Some(val))
            }
        }
    }

    /// SET with TTL (seconds), JSON-serializing the value.
    pub async fn set_ex<T: Serialize>(
        &self,
        redis_key: &RedisKey,
        value: &T,
        ttl_secs: usize,
    ) -> Result<(), ABError> {
        let mut r = (*self.conn).clone();
        let key = redis_key.key.clone();
        let payload = serde_json::to_vec(value).map_err(|e| {
            error!("Failed to encode cache {key}: {e}");
            CACHE_FAILS.with_label_values(&redis_key.labels).inc();
            ABError::InternalServerError("service error".to_string())
        })?;

        let _: () = redis::cmd("SET")
            .arg(&key)
            .arg(payload)
            .arg("EX")
            .arg(ttl_secs)
            .query_async(&mut r)
            .await
            .map_err(|e| {
                error!("Failed to SET {key}: {e}");
                CACHE_FAILS.with_label_values(&redis_key.labels).inc();
                ABError::InternalServerError("service error".to_string())
            })?;
        Ok(())
    }

    #[allow(unused)]
    pub async fn del(&self, redis_key: &RedisKey) -> Result<(), ABError> {
        let mut r = (*self.conn).clone();
        let key = redis_key.key.clone();
        let _: () = r.del(&key).await.map_err(|e| {
            error!("Failed to DEL {key}: {e}");
            CACHE_FAILS.with_label_values(&redis_key.labels).inc();
            ABError::InternalServerError("service error".to_string())
        })?;
        Ok(())
    }

    /// Get the cached value, or compute it via `fetch_fn`, then cache it.
    ///
    /// - `key`: Redis key
    /// - `ttl_secs`: expiration time in seconds
    /// - `fetch_fn`: async closure returning the value if not cached
    pub async fn get_or_try_set<T, F, Fut>(
        &self,
        key: &RedisKey,
        ttl_secs: usize,
        fetch_fn: F,
    ) -> Result<T, ABError>
    where
        T: Serialize + DeserializeOwned + Clone + Send + Sync + 'static,
        F: FnOnce() -> Fut,
        Fut: Future<Output = Result<T, ABError>>,
    {
        if let Some(val) = self.get::<T>(key).await? {
            return Ok(val);
        }

        let val = fetch_fn().await?;

        let _ = self.set_ex(key, &val, ttl_secs).await;

        Ok(val)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn redis_key(parts: &[&str]) -> RedisKey {
        let mut labels = vec![
            "instance".to_string(),
            "prefix".to_string(),
            "org".to_string(),
            "app".to_string(),
        ];
        for i in 0..CACHE_KEY_LEVELS {
            labels.push(parts.get(i).unwrap_or(&"none").to_string());
        }
        RedisKey {
            key: format!("prefix:org:app:{}", parts.join(":")),
            labels,
        }
    }

    #[test]
    fn labeled_levels_keeps_namespace_and_drops_ids() {
        let key = redis_key(&["file_entry", "index.js@version:3"]).with_labeled_levels(1);
        assert_eq!(key.key, "prefix:org:app:file_entry:index.js@version:3");
        assert_eq!(
            key.labels,
            [
                "instance",
                "prefix",
                "org",
                "app",
                "file_entry",
                "none",
                "none",
                "none",
                "none"
            ]
        );
    }

    #[test]
    fn zero_labeled_levels_drops_all_levels() {
        let key = redis_key(&["state_hash"]).with_labeled_levels(0);
        assert_eq!(key.key, "prefix:org:app:state_hash");
        assert_eq!(&key.labels[..4], ["instance", "prefix", "org", "app"]);
        assert!(key.labels[4..].iter().all(|l| l == "none"));
    }
}
