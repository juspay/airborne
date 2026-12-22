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

//! Service accounts: machine identities backed by OAuth clients that use the
//! `client_credentials` grant at the identity provider.
//!
//! The identity provider issues the tokens and holds the client secret;
//! Airborne stores no credentials. Registering a service account maps the
//! client's ID to a reserved email-shaped subject and grants that subject an
//! organisation role. On each request, a token whose client ID claim
//! (`azp` / `client_id` / `cid`) matches a registered client resolves to that
//! subject.

pub mod types;

use actix_web::{
    delete, get, post,
    web::{self, Json, ReqData},
    HttpMessage, HttpRequest, Scope,
};
use airborne_authz_macros::authz;
use chrono::Utc;
use diesel::{
    prelude::*,
    result::{DatabaseErrorKind, Error as DieselError},
};
use futures::future::try_join_all;
use log::{info, warn};

use crate::{
    middleware::auth::{require_scope_name, AuthResponse},
    provider::authn::AuthnTokenClaims,
    run_blocking,
    service_account::types::*,
    types as airborne_types,
    types::{ABError, AppState, ListResponse},
    utils::db::{models::ServiceAccountEntry, schema::hyperotaserver::service_accounts::dsl as sa},
};

/// Domain of the subjects assigned to service accounts. Reserved: a token that
/// is not from a registered client can never act as one of these subjects.
pub const SERVICE_ACCOUNT_EMAIL_DOMAIN: &str = "service-account.airborne.juspay.in";

const MAX_NAME_LENGTH: usize = 50;
const MAX_CLIENT_ID_LENGTH: usize = 255;

pub fn add_routes() -> Scope {
    Scope::new("")
        .service(register_service_account)
        .service(list_service_accounts)
        .service(update_service_account_role)
        .service(delete_service_account)
}

pub fn is_service_account_email(email: &str) -> bool {
    email
        .trim()
        .to_ascii_lowercase()
        .ends_with(&format!("@{}", SERVICE_ACCOUNT_EMAIL_DOMAIN))
}

/// Identity behind a verified access token.
pub struct ResolvedIdentity {
    /// Canonical authorization subject (lowercased email).
    pub subject: String,
    pub display_name: String,
}

/// Resolve the authorization subject for verified token claims.
///
/// Tokens issued to Airborne's own OIDC client belong to people and resolve
/// from their `email` claim. A token issued to any other client resolves to a
/// service account when that client is registered; otherwise it falls back to
/// the `email` claim. Service-account subjects are only reachable through
/// registration — an `email` claim in the reserved domain is rejected.
pub async fn resolve_identity(
    state: &AppState,
    claims: &AuthnTokenClaims,
) -> airborne_types::Result<ResolvedIdentity> {
    if let Some(client_id) = claims
        .client_identifier()
        .filter(|client_id| *client_id != state.env.authn_client_id)
    {
        if let Some(entry) = find_by_client_id(state, client_id).await? {
            return Ok(ResolvedIdentity {
                subject: entry.email.clone(),
                display_name: entry.email,
            });
        }
    }

    let subject = state.authz_provider.subject_from_claims(claims)?;
    if is_service_account_email(&subject) {
        return Err(ABError::Unauthorized(
            "Email domain is reserved for service accounts".to_string(),
        ));
    }
    Ok(ResolvedIdentity {
        subject,
        display_name: state.authz_provider.display_name_from_claims(claims),
    })
}

async fn find_by_client_id(
    state: &AppState,
    client_id: &str,
) -> airborne_types::Result<Option<ServiceAccountEntry>> {
    let pool = state.db_pool.clone();
    let client_id = client_id.to_string();
    run_blocking!({
        let mut conn = pool.get()?;
        sa::service_accounts
            .filter(sa::client_id.eq(&client_id))
            .first::<ServiceAccountEntry>(&mut conn)
            .optional()
            .map_err(ABError::from)
    })
}

fn get_org_context(req: &HttpRequest) -> airborne_types::Result<(String, AuthResponse)> {
    let auth = req
        .extensions()
        .get::<AuthResponse>()
        .cloned()
        .ok_or_else(|| ABError::Unauthorized("Missing auth context".to_string()))?;
    let organisation = require_scope_name(auth.organisation.clone(), "organisation")?;
    Ok((organisation, auth))
}

fn validate_name(name: &str) -> airborne_types::Result<String> {
    let name = name.trim().to_ascii_lowercase();
    if name.is_empty() {
        return Err(ABError::BadRequest(
            "Service account name cannot be empty".to_string(),
        ));
    }
    if name.len() > MAX_NAME_LENGTH {
        return Err(ABError::BadRequest(format!(
            "Service account name must be at most {} characters",
            MAX_NAME_LENGTH
        )));
    }
    if !name
        .chars()
        .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-' || c == '_')
    {
        return Err(ABError::BadRequest(
            "Service account name can only contain: a-z, 0-9, -, _".to_string(),
        ));
    }
    Ok(name)
}

fn validate_client_id(client_id: &str, airborne_client_id: &str) -> airborne_types::Result<String> {
    let client_id = client_id.trim();
    if client_id.is_empty() {
        return Err(ABError::BadRequest("Client ID cannot be empty".to_string()));
    }
    if client_id.len() > MAX_CLIENT_ID_LENGTH {
        return Err(ABError::BadRequest(format!(
            "Client ID must be at most {} characters",
            MAX_CLIENT_ID_LENGTH
        )));
    }
    if !client_id
        .chars()
        .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.' | ':' | '@'))
    {
        return Err(ABError::BadRequest(
            "Client ID can only contain: a-z, A-Z, 0-9, -, _, ., :, @".to_string(),
        ));
    }
    if client_id == airborne_client_id {
        return Err(ABError::BadRequest(
            "Client ID is Airborne's own OIDC client; register a separate client for the service account"
                .to_string(),
        ));
    }
    Ok(client_id.to_string())
}

fn build_email(name: &str, organisation: &str) -> String {
    // Service account names cannot contain '.', so the first '.' always
    // separates the name from the organisation.
    format!(
        "{}.{}@{}",
        name,
        organisation.trim().to_ascii_lowercase(),
        SERVICE_ACCOUNT_EMAIL_DOMAIN
    )
}

fn validate_role(role: &str) -> airborne_types::Result<String> {
    let role = role.trim();
    if role.is_empty() {
        return Err(ABError::BadRequest("Role cannot be empty".to_string()));
    }
    if role.eq_ignore_ascii_case("owner") {
        return Err(ABError::BadRequest(
            "Service accounts cannot be organisation owners".to_string(),
        ));
    }
    Ok(role.to_string())
}

async fn find_in_org(
    state: &AppState,
    client_id: &str,
    organisation: &str,
) -> airborne_types::Result<ServiceAccountEntry> {
    let pool = state.db_pool.clone();
    let client_id = client_id.to_string();
    let organisation = organisation.to_string();
    run_blocking!({
        let mut conn = pool.get()?;
        sa::service_accounts
            .filter(sa::client_id.eq(&client_id))
            .filter(sa::organisation.eq(&organisation))
            .first::<ServiceAccountEntry>(&mut conn)
            .optional()
            .map_err(ABError::from)
    })?
    .ok_or_else(|| ABError::NotFound("Service account not found".to_string()))
}

/// Attach the service account's current organisation and application roles.
async fn with_roles(
    state: &AppState,
    entry: ServiceAccountEntry,
) -> airborne_types::Result<ServiceAccountResponse> {
    let summary = state
        .authz_provider
        .get_user_access_summary(state, &entry.email)
        .await?;
    let access = summary
        .organisations
        .into_iter()
        .find(|org| org.name == entry.organisation);
    Ok(ServiceAccountResponse::new(entry, access))
}

#[authz(
    resource = "service_account",
    action = "create",
    org_roles = ["owner", "admin"],
    app_roles = []
)]
#[post("")]
async fn register_service_account(
    req: HttpRequest,
    body: Json<RegisterServiceAccountRequest>,
    auth_response: ReqData<AuthResponse>,
    state: web::Data<AppState>,
) -> airborne_types::Result<Json<ServiceAccountResponse>> {
    let (organisation, auth) = get_org_context(&req)?;
    let body = body.into_inner();

    let client_id = validate_client_id(&body.client_id, &state.env.authn_client_id)?;
    let name = validate_name(&body.name)?;
    let role = validate_role(&body.role)?;

    let entry = ServiceAccountEntry {
        client_id,
        email: build_email(&name, &organisation),
        name,
        description: body.description.trim().to_string(),
        organisation: organisation.clone(),
        created_by: auth.sub.clone(),
        created_at: Utc::now(),
    };

    let pool = state.db_pool.clone();
    let new_entry = entry.clone();
    run_blocking!({
        let mut conn = pool.get()?;
        diesel::insert_into(sa::service_accounts)
            .values(&new_entry)
            .execute(&mut conn)
            .map_err(|error| match error {
                DieselError::DatabaseError(DatabaseErrorKind::UniqueViolation, _) => {
                    ABError::Conflict(
                        "A service account with this client ID or name already exists".to_string(),
                    )
                }
                other => ABError::from(other),
            })?;
        Ok(())
    })?;

    if let Err(error) = state
        .authz_provider
        .add_organisation_user(
            state.get_ref(),
            &auth.sub,
            &organisation,
            &entry.email,
            &role,
        )
        .await
    {
        // Keep registration all-or-nothing: drop the row if the role grant failed.
        let pool = state.db_pool.clone();
        let client_id = entry.client_id.clone();
        if let Err(cleanup_error) = run_blocking!({
            let mut conn = pool.get()?;
            diesel::delete(sa::service_accounts.filter(sa::client_id.eq(&client_id)))
                .execute(&mut conn)?;
            Ok(())
        }) {
            warn!(
                "[SERVICE ACCOUNT] Failed to roll back '{}' in org '{}' after role grant failure: {}",
                entry.name, organisation, cleanup_error
            );
        }
        return Err(error);
    }

    info!(
        "[SERVICE ACCOUNT] Registered '{}' (client '{}') in org '{}' with role '{}'",
        entry.name, entry.client_id, organisation, role
    );
    Ok(Json(ServiceAccountResponse::with_role(entry, role)))
}

#[authz(
    resource = "service_account",
    action = "read",
    org_roles = ["owner", "admin"],
    app_roles = []
)]
#[get("")]
async fn list_service_accounts(
    req: HttpRequest,
    auth_response: ReqData<AuthResponse>,
    state: web::Data<AppState>,
) -> airborne_types::Result<Json<ListResponse<Vec<ServiceAccountResponse>>>> {
    let (organisation, _) = get_org_context(&req)?;

    let pool = state.db_pool.clone();
    let entries = run_blocking!({
        let mut conn = pool.get()?;
        sa::service_accounts
            .filter(sa::organisation.eq(&organisation))
            .order(sa::created_at.asc())
            .load::<ServiceAccountEntry>(&mut conn)
            .map_err(ABError::from)
    })?;

    let data = try_join_all(
        entries
            .into_iter()
            .map(|entry| with_roles(state.get_ref(), entry)),
    )
    .await?;
    Ok(Json(ListResponse { data }))
}

#[authz(
    resource = "service_account",
    action = "update",
    org_roles = ["owner", "admin"],
    app_roles = []
)]
#[post("/{client_id}/role")]
async fn update_service_account_role(
    req: HttpRequest,
    path: web::Path<String>,
    body: Json<UpdateServiceAccountRoleRequest>,
    auth_response: ReqData<AuthResponse>,
    state: web::Data<AppState>,
) -> airborne_types::Result<Json<ServiceAccountResponse>> {
    let (organisation, auth) = get_org_context(&req)?;
    let role = validate_role(&body.role)?;
    let entry = find_in_org(state.get_ref(), &path.into_inner(), &organisation).await?;

    state
        .authz_provider
        .update_organisation_user(
            state.get_ref(),
            &auth.sub,
            &organisation,
            &entry.email,
            &role,
        )
        .await?;

    info!(
        "[SERVICE ACCOUNT] Set role of '{}' (client '{}') in org '{}' to '{}'",
        entry.name, entry.client_id, organisation, role
    );
    Ok(Json(with_roles(state.get_ref(), entry).await?))
}

#[authz(
    resource = "service_account",
    action = "delete",
    org_roles = ["owner", "admin"],
    app_roles = []
)]
#[delete("/{client_id}")]
async fn delete_service_account(
    req: HttpRequest,
    path: web::Path<String>,
    auth_response: ReqData<AuthResponse>,
    state: web::Data<AppState>,
) -> airborne_types::Result<Json<DeleteServiceAccountResponse>> {
    let (organisation, auth) = get_org_context(&req)?;
    let client_id = path.into_inner();

    // Deleting the row revokes access immediately: the client no longer
    // resolves to the service-account subject.
    let pool = state.db_pool.clone();
    let org_filter = organisation.clone();
    let entry = run_blocking!({
        let mut conn = pool.get()?;
        diesel::delete(
            sa::service_accounts
                .filter(sa::client_id.eq(&client_id))
                .filter(sa::organisation.eq(&org_filter)),
        )
        .get_result::<ServiceAccountEntry>(&mut conn)
        .optional()
        .map_err(ABError::from)
    })?
    .ok_or_else(|| ABError::NotFound("Service account not found".to_string()))?;

    // The membership is unreachable once the row is gone; removing it keeps the
    // organisation's member list clean.
    if let Err(error) = state
        .authz_provider
        .remove_organisation_user(state.get_ref(), &auth.sub, &organisation, &entry.email)
        .await
    {
        warn!(
            "[SERVICE ACCOUNT] Deleted '{}' in org '{}' but failed to remove its membership: {}",
            entry.name, organisation, error
        );
    }

    info!(
        "[SERVICE ACCOUNT] Deleted '{}' (client '{}') from org '{}'",
        entry.name, entry.client_id, organisation
    );
    Ok(Json(DeleteServiceAccountResponse { success: true }))
}

#[cfg(test)]
mod tests {
    use super::{
        build_email, is_service_account_email, validate_client_id, validate_name, validate_role,
    };

    #[test]
    fn validates_and_normalises_names() {
        assert_eq!(validate_name("  CI-Deploy_1 ").unwrap(), "ci-deploy_1");
        assert!(validate_name("").is_err());
        assert!(validate_name("has.dot").is_err());
        assert!(validate_name("has space").is_err());
        assert!(validate_name(&"a".repeat(51)).is_err());
    }

    #[test]
    fn validates_client_ids() {
        assert_eq!(
            validate_client_id(" 0oa1b2c3 ", "airborne").unwrap(),
            "0oa1b2c3"
        );
        assert!(validate_client_id("ci:bot@team.example", "airborne").is_ok());
        assert!(validate_client_id("", "airborne").is_err());
        assert!(validate_client_id("has/slash", "airborne").is_err());
        assert!(validate_client_id("airborne", "airborne").is_err());
    }

    #[test]
    fn validates_roles() {
        assert_eq!(validate_role(" write ").unwrap(), "write");
        assert_eq!(validate_role("release_manager").unwrap(), "release_manager");
        assert!(validate_role("").is_err());
        assert!(validate_role("owner").is_err());
        assert!(validate_role("Owner").is_err());
    }

    #[test]
    fn builds_reserved_emails() {
        let email = build_email("ci-deploy", "acme.mobile");
        assert_eq!(
            email,
            "ci-deploy.acme.mobile@service-account.airborne.juspay.in"
        );
        assert!(is_service_account_email(&email));
        assert!(is_service_account_email(
            " CI.ACME@SERVICE-ACCOUNT.AIRBORNE.JUSPAY.IN "
        ));
        assert!(!is_service_account_email("dev@acme.com"));
        assert!(!is_service_account_email(
            "x@evil-service-account.airborne.juspay.in"
        ));
    }
}
