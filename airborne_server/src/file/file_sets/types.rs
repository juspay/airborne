use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
pub struct CreateFileSetSchemaReq {
    /// Name of the schema — its identity, unique within the application
    pub name: String,
    /// File keys for its first file set (version 1), e.g. "path/to/file@version:3" or "path/to/file@tag:latest";
    /// at least one is required
    pub files: Vec<String>,
    /// Metadata attached to the first file set
    pub metadata: Option<serde_json::Value>,
}

#[derive(Deserialize)]
pub struct CreateFileSetReq {
    /// File keys this file set snapshots; at least one is required
    pub files: Vec<String>,
    /// Metadata for this file set (defaults to {})
    pub metadata: Option<serde_json::Value>,
}

/// A file set: one immutable version of a schema. `files` lists file keys
/// (`path@version:N`), ordered by path then version.
#[derive(Serialize)]
pub struct FileSet {
    pub version: i32,
    pub metadata: serde_json::Value,
    pub files: Vec<String>,
    pub created_at: String,
}

/// Schema summary: name plus its latest file set's version number. Fetch
/// that file set for its files.
#[derive(Serialize, Debug, PartialEq)]
pub struct FileSetSchema {
    pub name: String,
    pub total_versions: i64,
    pub latest_version: i32,
    pub created_at: String,
    pub updated_at: String,
}

/// Schema detail: name plus one page of its file sets, newest first.
#[derive(Serialize)]
pub struct FileSetSchemaDetail {
    pub name: String,
    pub versions: Vec<FileSet>,
    pub total_items: u64,
    pub total_pages: u32,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(Deserialize)]
pub struct FileSetSchemasListQuery {
    #[serde(flatten)]
    pub pagination: crate::types::PaginatedQuery,
    pub search: Option<String>,
}
