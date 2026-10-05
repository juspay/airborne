$version: "2.0"

namespace io.airborne.server

/// Create package request
structure CreatePackageRequest {
    /// Index file id
    @required
    index: String

    /// Optional tag to identify the package.
    tag: String

    /// Space Separated file ids to be included in the package
    @required
    files: StringList

    /// File sets whose files are included, as a JSON array of objects with
    /// "name" (the file set schema) and "version", e.g.
    /// [{"name": "hyperpay-config", "version": 3}]. A package can include only
    /// one version of each schema.
    file_sets: Document

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// A file set a package was built from, with the file keys it contributed
structure PackageFileSet {
    /// Name of the file set schema
    @required
    name: String

    /// Version of the schema (the file set) the package was built from
    @required
    version: Integer

    /// File keys of that file set ("path@version:N")
    @required
    files: StringList
}

/// List of the file sets a package was built from
list PackageFileSetList {
    /// A file set the package was built from
    member: PackageFileSet
}

/// A package as returned by the package endpoints: its files plus the file
/// sets it was built from
structure PackageDetail {
    /// Optional tag identifying the package.
    tag: String

    /// Version number assigned to the package.
    @required
    version: Integer

    /// File id of the package's index (entry) file.
    @required
    index: String

    /// File ids included in the package, including the files of its file sets.
    @required
    files: StringList

    /// File sets the package was built from; empty for a package built without file sets
    @required
    file_sets: PackageFileSetList
}

/// Package information
structure Package {
    /// Optional tag identifying the package.
    tag: String

    /// Version number assigned to the package.
    @required
    version: Integer

    /// File id of the package's index (entry) file.
    @required
    index: String

    /// File ids included in the package.
    @required
    files: StringList
}

/// List packages request
structure ListPackagesRequest {
    /// Offset for pagination (default: 1)
    @httpQuery("page")
    page: Integer

    /// Limit for pagination (default: 50)
    @httpQuery("count")
    count: Integer

    /// Search term for filtering packages using index file path
    @httpQuery("search")
    search: String

    /// If true, fetch all packages without pagination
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

/// List of packages
list PackageList {
    member: PackageDetail
}

/// Get package request
structure GetPackageRequest {
    /// Which package: "version:N" for a version number or "tag:T" for a tag
    /// (defaults to the "latest" tag when neither form is given)
    @required
    @httpQuery("package_key")
    package_key: String

    /// Name of the organisation
    @httpHeader("x-organisation")
    @required
    organisation: String

    /// Name of the application
    @httpHeader("x-application")
    @required
    application: String
}

/// List packages response
structure ListPackagesResponse {
    /// List of packages
    @required
    data: PackageList

    /// Total number of pages
    @required
    total_pages: Integer

    /// Total number of items
    @required
    total_items: Integer
}

/// Create a package: an index file plus the set of files that make up an OTA bundle, optionally including whole file sets ("file_sets", one version per schema). Pass the organisation and application in the x-organisation and x-application headers. Returns the created package with its assigned version. Requires a bearer token.
@tags(["Packages"])
@http(method: "POST", uri: "/api/packages")
@requiresauth
operation CreatePackage {
    input: CreatePackageRequest
    output: PackageDetail
    errors: [
        Unauthorized
        BadRequestError
    ]
}

/// Get one package, by version or tag, with its files and the file sets it was built from. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Packages"])
@http(method: "GET", uri: "/api/packages")
@requiresauth
@readonly
operation GetPackage {
    input: GetPackageRequest
    output: PackageDetail
    errors: [
        Unauthorized
        BadRequestError
        NotFoundError
    ]
}

/// List packages for an application, with pagination and optional search by index file path. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
@tags(["Packages"])
@http(method: "GET", uri: "/api/packages/list")
@requiresauth
@readonly
operation ListPackages {
    input: ListPackagesRequest
    output: ListPackagesResponse
    errors: [
        Unauthorized
        BadRequestError
    ]
}
