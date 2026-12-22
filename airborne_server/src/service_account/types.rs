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

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};

use crate::{provider::authz::OrganisationAccessSummary, utils::db::models::ServiceAccountEntry};

#[derive(Deserialize)]
pub struct RegisterServiceAccountRequest {
    /// Client ID of the OAuth client registered in the identity provider.
    pub client_id: String,
    pub name: String,
    #[serde(default)]
    pub description: String,
    /// Organisation role granted to the service account.
    pub role: String,
}

#[derive(Deserialize)]
pub struct UpdateServiceAccountRoleRequest {
    /// New organisation role for the service account.
    pub role: String,
}

#[derive(Serialize)]
pub struct ServiceAccountApplicationRole {
    pub application: String,
    pub role: String,
}

#[derive(Serialize)]
pub struct ServiceAccountResponse {
    pub client_id: String,
    pub name: String,
    pub email: String,
    pub description: String,
    pub created_by: String,
    pub created_at: DateTime<Utc>,
    /// Organisation role, if the service account still holds one.
    pub role: Option<String>,
    /// Roles granted on individual applications of the organisation.
    pub applications: Vec<ServiceAccountApplicationRole>,
}

impl ServiceAccountResponse {
    /// Build from the service account's access summary for its organisation.
    /// Each `access` list is the highest role first, followed by the roles it implies.
    pub fn new(entry: ServiceAccountEntry, access: Option<OrganisationAccessSummary>) -> Self {
        let (role, applications) = match access {
            Some(org) => (
                org.access.into_iter().next(),
                org.applications
                    .into_iter()
                    .filter_map(|app| {
                        app.access
                            .into_iter()
                            .next()
                            .map(|role| ServiceAccountApplicationRole {
                                application: app.application,
                                role,
                            })
                    })
                    .collect(),
            ),
            None => (None, Vec::new()),
        };
        Self::build(entry, role, applications)
    }

    /// Build for a just-registered service account, which only holds `role`.
    pub fn with_role(entry: ServiceAccountEntry, role: String) -> Self {
        Self::build(entry, Some(role), Vec::new())
    }

    fn build(
        entry: ServiceAccountEntry,
        role: Option<String>,
        applications: Vec<ServiceAccountApplicationRole>,
    ) -> Self {
        Self {
            client_id: entry.client_id,
            name: entry.name,
            email: entry.email,
            description: entry.description,
            created_by: entry.created_by,
            created_at: entry.created_at,
            role,
            applications,
        }
    }
}

#[derive(Serialize)]
pub struct DeleteServiceAccountResponse {
    pub success: bool,
}
