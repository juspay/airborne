import { AirborneServiceException as __BaseException } from "./AirborneServiceException";
import { ExceptionOptionType as __ExceptionOptionType } from "@smithy/smithy-client";
import { StreamingBlobTypes, DocumentType as __DocumentType } from "@smithy/types";
/**
 * Bad request error
 * @public
 */
export declare class BadRequestError extends __BaseException {
    readonly name: "BadRequestError";
    readonly $fault: "client";
    /**
     * @internal
     */
    constructor(opts: __ExceptionOptionType<BadRequestError, __BaseException>);
}
/**
 * Application information
 * @public
 */
export interface Application {
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Access levels of the user for the organisation
     * @public
     */
    access: (string)[] | undefined;
}
/**
 * Create application request
 * @public
 */
export interface CreateApplicationRequest {
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
}
/**
 * @public
 */
export declare class ForbiddenError extends __BaseException {
    readonly name: "ForbiddenError";
    readonly $fault: "client";
    /**
     * @internal
     */
    constructor(opts: __ExceptionOptionType<ForbiddenError, __BaseException>);
}
/**
 * Internal server error
 * @public
 */
export declare class InternalServerError extends __BaseException {
    readonly name: "InternalServerError";
    readonly $fault: "server";
    /**
     * @internal
     */
    constructor(opts: __ExceptionOptionType<InternalServerError, __BaseException>);
}
/**
 * Not found error
 * @public
 */
export declare class NotFoundError extends __BaseException {
    readonly name: "NotFoundError";
    readonly $fault: "client";
    /**
     * @internal
     */
    constructor(opts: __ExceptionOptionType<NotFoundError, __BaseException>);
}
/**
 * Unauthorized error
 * @public
 */
export declare class Unauthorized extends __BaseException {
    readonly name: "Unauthorized";
    readonly $fault: "client";
    /**
     * @internal
     */
    constructor(opts: __ExceptionOptionType<Unauthorized, __BaseException>);
}
/**
 * @public
 * @enum
 */
export declare const DimensionType: {
    /**
     * A cohort dimension whose values depend on another dimension.
     */
    readonly COHORT: "cohort";
    /**
     * A standard dimension with independent values.
     */
    readonly STANDARD: "standard";
};
/**
 * @public
 */
export type DimensionType = typeof DimensionType[keyof typeof DimensionType];
/**
 * Create dimension request type
 * @public
 */
export interface CreateDimensionRequest {
    /**
     * Name of the dimension
     * @public
     */
    dimension: string | undefined;
    /**
     * Description of the dimension
     * @public
     */
    description: string | undefined;
    /**
     * Type of the dimension
     * @public
     */
    dimension_type: DimensionType | undefined;
    /**
     * Identifier of the dimension this depends on (required for cohort dimensions, ignored for standard dimensions)
     * @public
     */
    depends_on?: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * A created dimension.
 * @public
 */
export interface CreateDimensionResponse {
    /**
     * Name of the dimension
     * @public
     */
    dimension: string | undefined;
    /**
     * Description of the dimension
     * @public
     */
    description: __DocumentType | undefined;
    /**
     * Position of the dimension
     * @public
     */
    position: number | undefined;
    /**
     * Schema of the dimension
     * @public
     */
    schema?: __DocumentType | undefined;
    /**
     * Reason for the change
     * @public
     */
    change_reason: string | undefined;
}
/**
 * Create file request
 * @public
 */
export interface CreateFileRequest {
    /**
     * Path where the file will be stored on sdk
     * @public
     */
    file_path: string | undefined;
    /**
     * URL from where the file can be downloaded
     * @public
     */
    url: string | undefined;
    /**
     * Tag to identify the file
     * @public
     */
    tag?: string | undefined;
    /**
     * Metadata associated with the file in Stringified JSON format or a file attachment
     * @public
     */
    metadata?: __DocumentType | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Create file response
 * @public
 */
export interface CreateFileResponse {
    /**
     * id of the file
     * @public
     */
    id: string | undefined;
    /**
     * Path where the file is stored on sdk
     * @public
     */
    file_path: string | undefined;
    /**
     * URL from where the file can be downloaded
     * @public
     */
    url: string | undefined;
    /**
     * Version of the file
     * @public
     */
    version: number | undefined;
    /**
     * Tag associated with the file
     * @public
     */
    tag?: string | undefined;
    /**
     * Size of the file in bytes
     * @public
     */
    size: number | undefined;
    /**
     * Checksum of the file
     * @public
     */
    checksum: string | undefined;
    /**
     * Metadata associated with the file
     * @public
     */
    metadata: __DocumentType | undefined;
    /**
     * Status of the file
     * @public
     */
    status: string | undefined;
    /**
     * Date of creation of the file
     * @public
     */
    created_at: string | undefined;
}
/**
 * Conflict error: the request lost a race with a concurrent change; retry it
 * @public
 */
export declare class ConflictError extends __BaseException {
    readonly name: "ConflictError";
    readonly $fault: "client";
    /**
     * @internal
     */
    constructor(opts: __ExceptionOptionType<ConflictError, __BaseException>);
}
/**
 * Create file set request
 * @public
 */
export interface CreateFileSetRequest {
    /**
     * Name of the schema to add the file set to
     * @public
     */
    name: string | undefined;
    /**
     * File keys in the new file set; at least one is required
     * @public
     */
    files: (string)[] | undefined;
    /**
     * Metadata for the new file set (arbitrary JSON object; defaults to \{\})
     * @public
     */
    metadata?: __DocumentType | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * A file set: one immutable version of a file set schema, with its files and its own metadata
 * @public
 */
export interface FileSet {
    /**
     * Version number within the schema, starting at 1
     * @public
     */
    version: number | undefined;
    /**
     * Metadata attached to this file set (arbitrary JSON object)
     * @public
     */
    metadata: __DocumentType | undefined;
    /**
     * File keys in this file set, e.g. "path/to/file@version:3",
     * ordered by path then version
     * @public
     */
    files: (string)[] | undefined;
    /**
     * When the file set was created (RFC 3339)
     * @public
     */
    created_at: string | undefined;
}
/**
 * Create file set schema request
 * @public
 */
export interface CreateFileSetSchemaRequest {
    /**
     * Name of the schema, unique within the application
     * @public
     */
    name: string | undefined;
    /**
     * File keys for its first file set (version 1); at least one is required
     * @public
     */
    files: (string)[] | undefined;
    /**
     * Metadata attached to the first file set (arbitrary JSON object)
     * @public
     */
    metadata?: __DocumentType | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * A file set schema summary: its name plus its latest file set's version number
 * @public
 */
export interface FileSetSchema {
    /**
     * Name of the schema — its identity, unique within the application
     * @public
     */
    name: string | undefined;
    /**
     * Total number of file sets (versions) in the schema
     * @public
     */
    total_versions: number | undefined;
    /**
     * Version number of the latest file set
     * @public
     */
    latest_version: number | undefined;
    /**
     * When the schema was created (RFC 3339)
     * @public
     */
    created_at: string | undefined;
    /**
     * When the schema last got a new file set (RFC 3339)
     * @public
     */
    updated_at: string | undefined;
}
/**
 * Organisation creation request
 * @public
 */
export interface CreateOrganisationRequest {
    /**
     * Name for the new organisation.
     * @public
     */
    name: string | undefined;
}
/**
 * Organisation information
 * @public
 */
export interface Organisation {
    /**
     * Name of the organisation
     * @public
     */
    name: string | undefined;
    /**
     * List of applications under the organisation
     * @public
     */
    applications: (Application)[] | undefined;
    /**
     * Access levels of the user for the organisation
     * @public
     */
    access: (string)[] | undefined;
}
/**
 * Create package request
 * @public
 */
export interface CreatePackageRequest {
    /**
     * Index file id
     * @public
     */
    index: string | undefined;
    /**
     * Optional tag to identify the package.
     * @public
     */
    tag?: string | undefined;
    /**
     * Space Separated file ids to be included in the package
     * @public
     */
    files: (string)[] | undefined;
    /**
     * File sets whose files are included, as a JSON array of objects with
     * "name" (the file set schema) and "version", e.g.
     * [\{"name": "hyperpay-config", "version": 3\}]. A package can include only
     * one version of each schema.
     * @public
     */
    file_sets?: __DocumentType | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * A file set a package was built from, with the file keys it contributed
 * @public
 */
export interface PackageFileSet {
    /**
     * Name of the file set schema
     * @public
     */
    name: string | undefined;
    /**
     * Version of the schema (the file set) the package was built from
     * @public
     */
    version: number | undefined;
    /**
     * File keys of that file set ("path@version:N")
     * @public
     */
    files: (string)[] | undefined;
}
/**
 * A package as returned by the package endpoints: its files plus the file
 * sets it was built from
 * @public
 */
export interface PackageDetail {
    /**
     * Optional tag identifying the package.
     * @public
     */
    tag?: string | undefined;
    /**
     * Version number assigned to the package.
     * @public
     */
    version: number | undefined;
    /**
     * File id of the package's index (entry) file.
     * @public
     */
    index: string | undefined;
    /**
     * File ids included in the package, including the files of its file sets.
     * @public
     */
    files: (string)[] | undefined;
    /**
     * File sets the package was built from; empty for a package built without file sets
     * @public
     */
    file_sets: (PackageFileSet)[] | undefined;
}
/**
 * Create release request config
 * @public
 */
export interface CreateReleaseRequestConfig {
    /**
     * Timeout for the release config in seconds
     * @public
     */
    release_config_timeout: number | undefined;
    /**
     * Timeout for the package in seconds
     * @public
     */
    boot_timeout: number | undefined;
    /**
     * Properties of the config in Stringified JSON format
     * @public
     */
    properties: __DocumentType | undefined;
}
/**
 * Create release request package
 * @public
 */
export interface CreateReleaseRequestPackage {
    /**
     * Properties of the package in Stringified JSON format or a file attachment
     * @public
     */
    properties?: __DocumentType | undefined;
    /**
     * Important files in the package
     * @public
     */
    important?: (string)[] | undefined;
    /**
     * Lazy files in the package
     * @public
     */
    lazy?: (string)[] | undefined;
}
/**
 * Request body for creating a release.
 * @public
 */
export interface CreateReleaseRequest {
    /**
     * config for the release
     * @public
     */
    config: CreateReleaseRequestConfig | undefined;
    /**
     * Package ID for the release
     * @public
     */
    package_id?: string | undefined;
    /**
     * Package details for the release
     * @public
     */
    package?: CreateReleaseRequestPackage | undefined;
    /**
     * Dimensions for the release in key-value format
     * @public
     */
    dimensions?: Record<string, __DocumentType> | undefined;
    /**
     * Resources for the release
     * @public
     */
    resources?: (string)[] | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Configuration properties
 * @public
 */
export interface ConfigProperties {
    /**
     * Tenant-specific configuration, as a JSON document.
     * @public
     */
    tenant_info: __DocumentType | undefined;
}
/**
 * Resolved release configuration returned to callers.
 * @public
 */
export interface GetReleaseConfig {
    /**
     * Version identifier of the config.
     * @public
     */
    version: string | undefined;
    /**
     * Time allowed for fetching the release config, in seconds.
     * @public
     */
    release_config_timeout: number | undefined;
    /**
     * Time allowed for the app to boot, in seconds.
     * @public
     */
    boot_timeout: number | undefined;
    /**
     * Config properties.
     * @public
     */
    properties: ConfigProperties | undefined;
}
/**
 * Details of the experiment backing a release, used to ramp it out gradually.
 * @public
 */
export interface ReleaseExperiment {
    /**
     * Identifier of the experiment.
     * @public
     */
    experiment_id?: string | undefined;
    /**
     * Package version served by the experiment.
     * @public
     */
    package_version?: number | undefined;
    /**
     * Config version served by the experiment.
     * @public
     */
    config_version?: string | undefined;
    /**
     * Time the experiment was created.
     * @public
     */
    created_at?: string | undefined;
    /**
     * Percentage of traffic currently routed to this release.
     * @public
     */
    traffic_percentage?: number | undefined;
    /**
     * Current status of the experiment.
     * @public
     */
    status?: string | undefined;
}
/**
 * A file as served to the SDK, with the location and checksum needed to download and verify it.
 * @public
 */
export interface ServeFile {
    /**
     * Path where the file is stored on the SDK.
     * @public
     */
    file_path?: string | undefined;
    /**
     * URL the SDK downloads the file from.
     * @public
     */
    url?: string | undefined;
    /**
     * Checksum used to verify the downloaded file.
     * @public
     */
    checksum?: string | undefined;
    /**
     * Size of the file in bytes
     * @public
     */
    size?: number | undefined;
}
/**
 * A package as served to the SDK: the index file plus the files that make up the OTA bundle.
 * @public
 */
export interface ServePackage {
    /**
     * Name of the package.
     * @public
     */
    name?: string | undefined;
    /**
     * Version of the package.
     * @public
     */
    version?: string | undefined;
    /**
     * The package's index (entry) file.
     * @public
     */
    index?: ServeFile | undefined;
    /**
     * Package properties, as a JSON document.
     * @public
     */
    properties?: __DocumentType | undefined;
    /**
     * Files that must be downloaded before boot.
     * @public
     */
    important?: (ServeFile)[] | undefined;
    /**
     * Files that can be downloaded lazily after boot.
     * @public
     */
    lazy?: (ServeFile)[] | undefined;
}
/**
 * A created release.
 * @public
 */
export interface CreateReleaseResponse {
    /**
     * ID of the release
     * @public
     */
    id: string | undefined;
    /**
     * Creation time of the release
     * @public
     */
    created_at: string | undefined;
    /**
     * Status of the release
     * @public
     */
    config: GetReleaseConfig | undefined;
    /**
     * Package details of the release
     * @public
     */
    package: ServePackage | undefined;
    /**
     * Experiment details of the release
     * @public
     */
    experiment?: ReleaseExperiment | undefined;
    /**
     * Dimensions associated with the release
     * @public
     */
    dimensions: Record<string, __DocumentType> | undefined;
}
/**
 * @public
 */
export interface DeleteDimensionRequest {
    /**
     * Name of the dimension
     * @public
     */
    dimension: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Get file set request
 * @public
 */
export interface GetFileSetRequest {
    /**
     * Name of the schema
     * @public
     */
    name: string | undefined;
    /**
     * Version number of the file set within the schema
     * @public
     */
    set_version: number | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * A file set schema with one page of its file sets
 * @public
 */
export interface FileSetSchemaDetail {
    /**
     * Name of the schema — its identity, unique within the application
     * @public
     */
    name: string | undefined;
    /**
     * One page of the schema's file sets, newest first
     * @public
     */
    versions: (FileSet)[] | undefined;
    /**
     * Total number of file sets in the schema
     * @public
     */
    total_items: number | undefined;
    /**
     * Total number of pages
     * @public
     */
    total_pages: number | undefined;
    /**
     * When the schema was created (RFC 3339)
     * @public
     */
    created_at: string | undefined;
    /**
     * When the schema last got a new file set (RFC 3339)
     * @public
     */
    updated_at: string | undefined;
}
/**
 * Get file set schema request
 * @public
 */
export interface GetFileSetSchemaRequest {
    /**
     * Name of the schema
     * @public
     */
    name: string | undefined;
    /**
     * Page number for pagination
     * @public
     */
    page?: number | undefined;
    /**
     * Number of file sets per page
     * @public
     */
    count?: number | undefined;
    /**
     * If true, fetch all file sets without pagination
     * @public
     */
    all?: boolean | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Get package request
 * @public
 */
export interface GetPackageRequest {
    /**
     * Which package: "version:N" for a version number or "tag:T" for a tag
     * (defaults to the "latest" tag when neither form is given)
     * @public
     */
    package_key: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Path and headers for fetching a single release.
 * @public
 */
export interface GetReleaseRequest {
    /**
     * ID of the release
     * @public
     */
    releaseId: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * A release with its full details.
 * @public
 */
export interface GetReleaseResponse {
    /**
     * ID of the release.
     * @public
     */
    id?: string | undefined;
    /**
     * Time the release was created.
     * @public
     */
    created_at?: string | undefined;
    /**
     * Resolved config of the release.
     * @public
     */
    config?: GetReleaseConfig | undefined;
    /**
     * Package served by the release.
     * @public
     */
    package?: ServePackage | undefined;
    /**
     * Additional resources served with the release.
     * @public
     */
    resources?: (ServeFile)[] | undefined;
    /**
     * Experiment backing the release, when it is being ramped.
     * @public
     */
    experiment?: ReleaseExperiment | undefined;
    /**
     * Targeting dimensions the release applies to.
     * @public
     */
    dimensions?: Record<string, __DocumentType> | undefined;
}
/**
 * Tokens returned after a successful login.
 * @public
 */
export interface UserToken {
    /**
     * Bearer token to send in the Authorization header on authenticated requests.
     * @public
     */
    access_token: string | undefined;
    /**
     * Type of the token (e.g. "Bearer").
     * @public
     */
    token_type: string | undefined;
    /**
     * Lifetime of the access token, in seconds.
     * @public
     */
    expires_in: number | undefined;
    /**
     * Token used to obtain a new access token once the current one expires.
     * @public
     */
    refresh_token: string | undefined;
    /**
     * Lifetime of the refresh token, in seconds.
     * @public
     */
    refresh_expires_in: number | undefined;
}
/**
 * Information about the authenticated user.
 * @public
 */
export interface User {
    /**
     * Unique identifier of the user.
     * @public
     */
    user_id: string | undefined;
    /**
     * Organisations the user belongs to, with the user's access level in each.
     * @public
     */
    organisations: (Organisation)[] | undefined;
    /**
     * Tokens issued for the user, when available.
     * @public
     */
    user_token?: UserToken | undefined;
}
/**
 * Query parameters and headers for listing dimensions.
 * @public
 */
export interface ListDimensionsRequest {
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
    /**
     * Page number for pagination.
     * @public
     */
    page?: number | undefined;
    /**
     * Number of dimensions per page.
     * @public
     */
    count?: number | undefined;
}
/**
 * A targeting dimension.
 * @public
 */
export interface DimensionResponse {
    /**
     * Name of the dimension
     * @public
     */
    dimension: string | undefined;
    /**
     * Description of the dimension
     * @public
     */
    description: __DocumentType | undefined;
    /**
     * Position of the dimension
     * @public
     */
    position: number | undefined;
    /**
     * Schema of the dimension
     * @public
     */
    schema?: __DocumentType | undefined;
    /**
     * Reason for the change
     * @public
     */
    change_reason: string | undefined;
    /**
     * Whether a value for this dimension is required when targeting.
     * @public
     */
    mandatory?: boolean | undefined;
}
/**
 * Paginated list of dimensions.
 * @public
 */
export interface ListDimensionsResponse {
    /**
     * Total number of pages.
     * @public
     */
    total_pages?: number | undefined;
    /**
     * Total number of dimensions.
     * @public
     */
    total_items?: number | undefined;
    /**
     * Dimensions on this page.
     * @public
     */
    data?: (DimensionResponse)[] | undefined;
}
/**
 * List file groups request
 * @public
 */
export interface ListFileGroupsRequest {
    /**
     * Page number for pagination
     * @public
     */
    page?: number | undefined;
    /**
     * Number of groups per page
     * @public
     */
    count?: number | undefined;
    /**
     * Search query to filter files by path
     * @public
     */
    search?: string | undefined;
    /**
     * Tags to filter files by (comma-separated for multiple values)
     * @public
     */
    tags?: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Represents a tag associated with a specific version
 * @public
 */
export interface FileGroupTag {
    /**
     * The tag value
     * @public
     */
    tag: string | undefined;
    /**
     * The version this tag is associated with
     * @public
     */
    version: number | undefined;
}
/**
 * Represents a version within a file group
 * @public
 */
export interface FileGroupVersion {
    /**
     * The version number
     * @public
     */
    version: number | undefined;
    /**
     * URL from where the file can be downloaded
     * @public
     */
    url: string | undefined;
    /**
     * Size of the file in bytes
     * @public
     */
    size: number | undefined;
    /**
     * Date when this version was created
     * @public
     */
    created_at: string | undefined;
}
/**
 * Represents a group of file versions
 * @public
 */
export interface FileGroup {
    /**
     * The file path (unique identifier for the group)
     * @public
     */
    file_path: string | undefined;
    /**
     * Total number of versions for this file
     * @public
     */
    total_versions: number | undefined;
    /**
     * List of all versions
     * @public
     */
    versions: (FileGroupVersion)[] | undefined;
    /**
     * List of tags associated with versions
     * @public
     */
    tags: (FileGroupTag)[] | undefined;
}
/**
 * List file groups response
 * @public
 */
export interface ListFileGroupsResponse {
    /**
     * List of file groups
     * @public
     */
    groups: (FileGroup)[] | undefined;
    /**
     * Total number of groups matching the query
     * @public
     */
    total_items: number | undefined;
    /**
     * Total number of pages
     * @public
     */
    total_pages: number | undefined;
    /**
     * Current page number
     * @public
     */
    page: number | undefined;
    /**
     * Number of groups per page
     * @public
     */
    count: number | undefined;
}
/**
 * List files request
 * @public
 */
export interface ListFilesRequest {
    /**
     * Page number for pagination
     * @public
     */
    page?: number | undefined;
    /**
     * Number of files per page
     * @public
     */
    per_page?: number | undefined;
    /**
     * Search query to filter files
     * @public
     */
    search?: string | undefined;
    /**
     * Tags to filter files by (comma-separated for multiple values, e.g., "prod,dev,staging")
     * @public
     */
    tags?: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * List files response
 * @public
 */
export interface ListFilesResponse {
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
    /**
     * List of files
     * @public
     */
    files: (CreateFileResponse)[] | undefined;
    /**
     * Total number of files
     * @public
     */
    total: number | undefined;
    /**
     * Current page number
     * @public
     */
    page: number | undefined;
    /**
     * Number of files per page
     * @public
     */
    per_page: number | undefined;
}
/**
 * List file set schemas request
 * @public
 */
export interface ListFileSetSchemasRequest {
    /**
     * Page number for pagination
     * @public
     */
    page?: number | undefined;
    /**
     * Number of schemas per page
     * @public
     */
    count?: number | undefined;
    /**
     * If true, fetch all schemas without pagination
     * @public
     */
    all?: boolean | undefined;
    /**
     * Search query to filter schemas by name
     * @public
     */
    search?: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * List file set schemas response
 * @public
 */
export interface ListFileSetSchemasResponse {
    /**
     * List of file set schemas
     * @public
     */
    data: (FileSetSchema)[] | undefined;
    /**
     * Total number of schemas
     * @public
     */
    total_items: number | undefined;
    /**
     * Total number of pages
     * @public
     */
    total_pages: number | undefined;
}
/**
 * List organisations response
 * @public
 */
export interface ListOrganisationsResponse {
    /**
     * List of organisations
     * @public
     */
    organisations: (Organisation)[] | undefined;
}
/**
 * List packages request
 * @public
 */
export interface ListPackagesRequest {
    /**
     * Offset for pagination (default: 1)
     * @public
     */
    page?: number | undefined;
    /**
     * Limit for pagination (default: 50)
     * @public
     */
    count?: number | undefined;
    /**
     * Search term for filtering packages using index file path
     * @public
     */
    search?: string | undefined;
    /**
     * If true, fetch all packages without pagination
     * @public
     */
    all?: boolean | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * List packages response
 * @public
 */
export interface ListPackagesResponse {
    /**
     * List of packages
     * @public
     */
    data: (PackageDetail)[] | undefined;
    /**
     * Total number of pages
     * @public
     */
    total_pages: number | undefined;
    /**
     * Total number of items
     * @public
     */
    total_items: number | undefined;
}
/**
 * Query parameters and headers for listing releases.
 * @public
 */
export interface ListReleasesRequest {
    /**
     * dimension to filter releases in format key1=value1;key2=value2
     * @public
     */
    dimension?: string | undefined;
    /**
     * Page number for pagination (default: 1)
     * @public
     */
    page?: number | undefined;
    /**
     * Count of releases per page for pagination (default: 50)
     * @public
     */
    count?: number | undefined;
    /**
     * If true, fetch all releases without pagination
     * @public
     */
    all?: boolean | undefined;
    /**
     * Status to filter releases
     * @public
     */
    status?: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Paginated list of releases.
 * @public
 */
export interface ListReleasesResponse {
    /**
     * List of releases
     * @public
     */
    data: (GetReleaseResponse)[] | undefined;
    /**
     * Total number of pages
     * @public
     */
    total_pages: number | undefined;
    /**
     * Total number of items
     * @public
     */
    total_items: number | undefined;
}
/**
 * User credentials for login
 * @public
 */
export interface UserCredentials {
    /**
     * Gmail of the user
     * @public
     */
    client_id: string | undefined;
    /**
     * Password of the user
     * @public
     */
    client_secret: string | undefined;
}
/**
 * Request organisation request
 * @public
 */
export interface RequestOrganisationRequest {
    /**
     * Name of the organisation
     * @public
     */
    organisation_name: string | undefined;
    /**
     * Name of the requester
     * @public
     */
    name: string | undefined;
    /**
     * Email of the requester
     * @public
     */
    email: string | undefined;
    /**
     * Phone number of the requester
     * @public
     */
    phone: string | undefined;
    /**
     * App store link
     * @public
     */
    app_store_link: string | undefined;
    /**
     * Play store link
     * @public
     */
    play_store_link: string | undefined;
}
/**
 * Request organisation response
 * @public
 */
export interface RequestOrganisationResponse {
    /**
     * Name of the organisation
     * @public
     */
    organisation_name: string | undefined;
    /**
     * Message indicating the status of the request
     * @public
     */
    message: string | undefined;
}
/**
 * Input for get release operations
 * @public
 */
export interface GetServeReleaseInput {
    /**
     * Name of the organisation.
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application.
     * @public
     */
    application: string | undefined;
}
/**
 * Package information
 * @public
 */
export interface Package {
    /**
     * Optional tag identifying the package.
     * @public
     */
    tag?: string | undefined;
    /**
     * Version number assigned to the package.
     * @public
     */
    version: number | undefined;
    /**
     * File id of the package's index (entry) file.
     * @public
     */
    index: string | undefined;
    /**
     * File ids included in the package.
     * @public
     */
    files: (string)[] | undefined;
}
/**
 * Release configuration
 * @public
 */
export interface ReleaseConfig {
    /**
     * Resolved release config.
     * @public
     */
    config: GetReleaseConfig | undefined;
    /**
     * Package to boot from.
     * @public
     */
    package: Package | undefined;
    /**
     * Additional resources for the release, as a JSON document.
     * @public
     */
    resources: __DocumentType | undefined;
}
/**
 * @public
 */
export interface UpdateDimensionRequest {
    /**
     * Name of the dimension
     * @public
     */
    dimension: string | undefined;
    /**
     * Reason for the change
     * @public
     */
    change_reason: string | undefined;
    /**
     * New position of the dimension
     * @public
     */
    position: number | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Update file request
 * @public
 */
export interface UpdateFileRequest {
    /**
     * The file key in the path (e.g., "$file_path@version:$version_number" or "$file_path@tag:$tag")
     * @public
     */
    file_key: string | undefined;
    /**
     * New tag to update the file with
     * @public
     */
    tag: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * Upload file request
 * @public
 */
export interface UploadFileRequest {
    /**
     * File path of file to be uploaded
     * @public
     */
    file: StreamingBlobTypes | undefined;
    /**
     * Path where the file will be stored on sdk
     * @public
     */
    file_path: string | undefined;
    /**
     * tag to identify the file
     * @public
     */
    tag?: string | undefined;
    /**
     * SHA-256 digest of the file, encoded in Base64, used by the server to verify the integrity of the uploaded file
     * @public
     */
    checksum: string | undefined;
    /**
     * Name of the organisation
     * @public
     */
    organisation: string | undefined;
    /**
     * Name of the application
     * @public
     */
    application: string | undefined;
}
/**
 * @internal
 */
export declare const UploadFileRequestFilterSensitiveLog: (obj: UploadFileRequest) => any;
