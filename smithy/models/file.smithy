$version: "2.0"

namespace io.airborne.server

/// Update file request
structure UpdateFileRequest {
    /// The file key in the path (e.g., "$file_path@version:$version_number" or "$file_path@tag:$tag")
    @required
    @httpLabel
    file_key: String

    /// New tag to update the file with. Send an empty string to remove the file's tag.
    @required
    tag: String

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}


/// Update the tag of an existing file, identified by its file key in the path (a file path with a version or tag, e.g. "path/to/file@version:3" or "path/to/file@tag:prod"). An empty tag removes the file's tag. Pass the organisation and application in the x-organisation and x-application headers. Returns the updated file. Requires a bearer token.
@tags(["Files"])
@http(method: "PATCH", uri: "/api/file/{file_key}")
@requiresauth
operation UpdateFile {
    input: UpdateFileRequest,
    output: CreateFileResponse,
    errors: [
        Unauthorized
        BadRequestError
    ]
}

/// Create file request
structure CreateFileRequest {
    /// Path where the file will be stored on sdk
    @required
    file_path: String

    /// URL from where the file can be downloaded
    @required
    url: String

    /// Tag to identify the file. An empty tag is treated as no tag.
    tag: String

    /// Metadata associated with the file in Stringified JSON format or a file attachment
    metadata: Document

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// Create file response
structure CreateFileResponse {
    /// id of the file
    @required
    id: String

    /// Path where the file is stored on sdk
    @required
    file_path: String

    /// URL from where the file can be downloaded
    @required
    url: String

    /// Version of the file
    @required
    version: Integer

    /// Tag associated with the file
    tag: String

    /// Size of the file in bytes
    @required
    size: Integer

    /// Checksum of the file
    @required
    checksum: String

    /// Metadata associated with the file
    @required
    metadata: Document

    /// Status of the file
    @required
    status: String

    /// Date of creation of the file
    @required
    created_at: String
}

/// List files request
structure ListFilesRequest {
    /// Page number for pagination
    @httpQuery("page")
    page: Integer

    /// Number of files per page
    @httpQuery("per_page")
    per_page: Integer

    /// Search query to filter files
    @httpQuery("search")
    search: String

    /// Tags to filter files by (comma-separated for multiple values, e.g., "prod,dev,staging")
    @httpQuery("tags")
    tags: String

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// List of file responses
list FileResponseList {
    /// A file response
    member: CreateFileResponse
}

/// List files response
structure ListFilesResponse {
    /// Name of the organisation
    @required
    organisation: String

    /// Name of the application
    @required
    application: String

    /// List of files
    @required
    files: FileResponseList

    /// Total number of files
    @required
    total: Integer

    /// Current page number
    @required
    page: Integer

    /// Number of files per page
    @required
    per_page: Integer
}

/// Represents a streaming binary blob
@streaming
blob StreamingBlob

/// Upload file request
structure UploadFileRequest {
    /// File path of file to be uploaded
    @httpPayload
    @required
    file: StreamingBlob

    /// Path where the file will be stored on sdk
    @httpQuery("file_path")
    @required
    file_path: String

    /// Tag to identify the file. An empty tag is treated as no tag.
    @httpQuery("tag")
    tag: String

    /// SHA-256 digest of the file, encoded in Base64, used by the server to verify the integrity of the uploaded file
    @httpHeader("x-checksum")
    @required
    checksum: String

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// Register a file by URL, recording its metadata and assigning it a version. Pass the organisation and application in the x-organisation and x-application headers. Use this when the file is already hosted somewhere the server can reach; to upload the bytes directly, use UploadFile instead. Requires a bearer token.
@tags(["Files"])
@http(method: "POST", uri: "/api/file")
@requiresauth
operation CreateFile {
    input: CreateFileRequest
    output: CreateFileResponse
    errors: [
        Unauthorized
        BadRequestError
    ]
}

/// List files for an application, with pagination and optional search and tag filters. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Files"])
@http(method: "GET", uri: "/api/file/list")
@requiresauth
@readonly
operation ListFiles {
    input: ListFilesRequest
    output: ListFilesResponse
    errors: [
        Unauthorized
        BadRequestError
    ]
}

/// Upload a file's bytes directly as the request body and register it in one step. Send the raw file as the payload, with its Base64-encoded SHA-256 digest in the x-checksum header and the organisation and application in the x-organisation and x-application headers. Returns the created file. Requires a bearer token.
@tags(["Files"])
@http(method: "POST", uri: "/api/file/upload")
@requiresauth
operation UploadFile {
    input: UploadFileRequest
    output: CreateFileResponse
    errors: [
        Unauthorized
        BadRequestError
    ]
}

/// List file tags request
structure ListFileTagsRequest {
    /// Page number for pagination
    @httpQuery("page")
    page: Integer

    /// Number of tags per page
    @httpQuery("per_page")
    per_page: Integer

    /// Search query to filter tags
    @httpQuery("search")
    search: String

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// File tag response
structure FileTagResponse {
    /// The tag value
    @required
    tag: String

    /// Number of files with this tag
    @required
    count: Integer
}

/// List of file tag responses
list FileTagResponseList {
    /// A file tag response
    member: FileTagResponse
}

/// List file tags response
structure ListFileTagsResponse {
    /// List of tags
    @required
    tags: FileTagResponseList

    /// Total number of unique tags
    @required
    total: Integer

    /// Current page number
    @required
    page: Integer

    /// Number of tags per page
    @required
    per_page: Integer
}

/// List file tags operation
@http(method: "GET", uri: "/api/file/tags")
@requiresauth
@readonly
operation ListFileTags {
    input: ListFileTagsRequest
    output: ListFileTagsResponse
    errors: [
        Unauthorized
        BadRequestError
    ]
}

/// Represents a version within a file group
structure FileGroupVersion {
    /// The version number
    @required
    version: Integer

    /// URL from where the file can be downloaded
    @required
    url: String

    /// Size of the file in bytes
    @required
    size: Integer

    /// Date when this version was created
    @required
    created_at: String
}

/// List of file group versions
list FileGroupVersionList {
    /// A file group version
    member: FileGroupVersion
}

/// Represents a tag associated with a specific version
structure FileGroupTag {
    /// The tag value
    @required
    tag: String

    /// The version this tag is associated with
    @required
    version: Integer
}

/// List of file group tags
list FileGroupTagList {
    /// A file group tag
    member: FileGroupTag
}

/// Represents a group of file versions
structure FileGroup {
    /// The file path (unique identifier for the group)
    @required
    file_path: String

    /// Total number of versions for this file
    @required
    total_versions: Integer

    /// List of all versions
    @required
    versions: FileGroupVersionList

    /// List of tags associated with versions
    @required
    tags: FileGroupTagList
}

/// List of file groups
list FileGroupList {
    /// A file group
    member: FileGroup
}

/// List file groups request
structure ListFileGroupsRequest {
    /// Page number for pagination
    @httpQuery("page")
    page: Integer

    /// Number of groups per page
    @httpQuery("count")
    count: Integer

    /// Search query to filter files by path
    @httpQuery("search")
    search: String

    /// Tags to filter files by (comma-separated for multiple values)
    @httpQuery("tags")
    tags: String

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// List file groups response
structure ListFileGroupsResponse {
    /// List of file groups
    @required
    groups: FileGroupList

    /// Total number of groups matching the query
    @required
    total_items: Integer

    /// Total number of pages
    @required
    total_pages: Integer

    /// Current page number
    @required
    page: Integer

    /// Number of groups per page
    @required
    count: Integer
}

/// List files grouped by path, so that all versions and tags of a file appear together. Supports pagination and optional search and tag filters. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Files"])
@http(method: "GET", uri: "/api/file/groups")
@requiresauth
@readonly
operation ListFileGroups {
    input: ListFileGroupsRequest
    output: ListFileGroupsResponse
    errors: [
        Unauthorized
        BadRequestError
    ]
}

// ─── File Sets ───
// A file set schema is a named, versioned collection of files; each of its
// versions is an immutable file set. Files do not belong to a schema: a file
// may appear in any number of file sets, or none.

/// List of file keys, e.g. "path/to/file@version:3" or "path/to/file@tag:latest"
list FileKeyList {
    /// A file key
    member: String
}

/// A file set: one immutable version of a file set schema, with its files and its own metadata
structure FileSet {
    /// Version number within the schema, starting at 1
    @required
    version: Integer

    /// Metadata attached to this file set (arbitrary JSON object)
    @required
    metadata: Document

    /// File keys in this file set, e.g. "path/to/file@version:3",
    /// ordered by path then version
    @required
    files: FileKeyList

    /// When the file set was created (RFC 3339)
    @required
    created_at: String
}

/// List of file sets, newest first
list FileSetList {
    /// A file set
    member: FileSet
}

/// A file set schema summary: its name plus its latest file set's version number
structure FileSetSchema {
    /// Name of the schema — its identity, unique within the application
    @required
    name: String

    /// Total number of file sets (versions) in the schema
    @required
    total_versions: Long

    /// Version number of the latest file set
    @required
    latest_version: Integer

    /// When the schema was created (RFC 3339)
    @required
    created_at: String

    /// When the schema last got a new file set (RFC 3339)
    @required
    updated_at: String
}

/// A file set schema with one page of its file sets
structure FileSetSchemaDetail {
    /// Name of the schema — its identity, unique within the application
    @required
    name: String

    /// One page of the schema's file sets, newest first
    @required
    versions: FileSetList

    /// Total number of file sets in the schema
    @required
    total_items: Long

    /// Total number of pages
    @required
    total_pages: Integer

    /// When the schema was created (RFC 3339)
    @required
    created_at: String

    /// When the schema last got a new file set (RFC 3339)
    @required
    updated_at: String
}

/// List of file set schemas
list FileSetSchemaList {
    /// A file set schema
    member: FileSetSchema
}

/// Create file set schema request
structure CreateFileSetSchemaRequest {
    /// Name of the schema, unique within the application
    @required
    name: String

    /// File keys for its first file set (version 1); at least one is required
    @required
    @length(min: 1)
    files: FileKeyList

    /// Metadata attached to the first file set (arbitrary JSON object)
    metadata: Document

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// Get file set schema request
structure GetFileSetSchemaRequest {
    /// Name of the schema
    @required
    @httpLabel
    name: String

    /// Page number for pagination
    @httpQuery("page")
    page: Integer

    /// Number of file sets per page
    @httpQuery("count")
    count: Integer

    /// If true, fetch all file sets without pagination
    @httpQuery("all")
    all: Boolean

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// List file set schemas request
structure ListFileSetSchemasRequest {
    /// Page number for pagination
    @httpQuery("page")
    page: Integer

    /// Number of schemas per page
    @httpQuery("count")
    count: Integer

    /// If true, fetch all schemas without pagination
    @httpQuery("all")
    all: Boolean

    /// Search query to filter schemas by name
    @httpQuery("search")
    search: String

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// List file set schemas response
structure ListFileSetSchemasResponse {
    /// List of file set schemas
    @required
    data: FileSetSchemaList

    /// Total number of schemas
    @required
    total_items: Long

    /// Total number of pages
    @required
    total_pages: Integer
}

/// Create file set request
structure CreateFileSetRequest {
    /// Name of the schema to add the file set to
    @required
    @httpLabel
    name: String

    /// File keys in the new file set; at least one is required
    @required
    @length(min: 1)
    files: FileKeyList

    /// Metadata for the new file set (arbitrary JSON object; defaults to {})
    metadata: Document

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// Get file set request
structure GetFileSetRequest {
    /// Name of the schema
    @required
    @httpLabel
    name: String

    // Not named `version`: the generated CLI's own --version flag would
    // capture that option.
    /// Version number of the file set within the schema
    @required
    @httpLabel
    set_version: Integer

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// Create a new file set in a file set schema: an immutable snapshot of the given files with its own metadata. Its version number is assigned automatically. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Files"])
@http(method: "POST", uri: "/api/file/set/{name}")
@requiresauth
operation CreateFileSet {
    input: CreateFileSetRequest
    output: FileSet
    errors: [
        Unauthorized
        BadRequestError
        NotFoundError
        ConflictError
    ]
}

/// Get one file set of a schema, by version number, with its file keys and metadata. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Files"])
@http(method: "GET", uri: "/api/file/set/{name}/versions/{set_version}")
@requiresauth
@readonly
operation GetFileSet {
    input: GetFileSetRequest
    output: FileSet
    errors: [
        Unauthorized
        BadRequestError
        NotFoundError
    ]
}

/// Create a file set schema: a named, versioned collection of files that can be selected together when building packages and releases. Names are unique within the application; the given files and metadata become its first file set (version 1). Every file key must resolve to an existing file. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Files"])
@http(method: "POST", uri: "/api/file/set")
@requiresauth
operation CreateFileSetSchema {
    input: CreateFileSetSchemaRequest
    output: FileSetSchema
    errors: [
        Unauthorized
        BadRequestError
    ]
}

/// List the file set schemas of the application, ordered by name. Supports pagination and an optional name search. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Files"])
@http(method: "GET", uri: "/api/file/set")
@requiresauth
@readonly
operation ListFileSetSchemas {
    input: ListFileSetSchemasRequest
    output: ListFileSetSchemasResponse
    errors: [
        Unauthorized
        BadRequestError
    ]
}

/// Get a file set schema by name with one page of its file sets (file keys and metadata per file set), newest first. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Files"])
@http(method: "GET", uri: "/api/file/set/{name}")
@requiresauth
@readonly
operation GetFileSetSchema {
    input: GetFileSetSchemaRequest
    output: FileSetSchemaDetail
    errors: [
        Unauthorized
        BadRequestError
        NotFoundError
    ]
}
