// File Group Types - Shared across dashboard

export type FileGroupVersion = {
  version: number;
  url: string;
  size: number;
  checksum: string;
  created_at: string;
};

export type FileGroupTag = {
  tag: string;
  version: number;
};

export type FileGroup = {
  file_path: string;
  versions: FileGroupVersion[];
  tags: FileGroupTag[];
  total_versions: number;
};

export type FileGroupsResponse = {
  groups: FileGroup[];
  total_items: number;
  total_pages: number;
};

export type TagInfo = {
  tag: string;
  count: number;
};

export type TagsResponse = {
  data: TagInfo[];
  total_items: number;
  total_pages: number;
};

export type SelectedFile = {
  file_path: string;
  version: number;
  url: string;
  tag?: string;
};

// API Request Types
export type ListFileGroupsQuery = {
  page?: number;
  count?: number;
  search?: string;
  tags?: string;
};

export type ListTagsQuery = {
  page?: number;
  count?: number;
  search?: string;
};

// File set schemas — a schema is a named, versioned collection of files, and
// each of its versions is an immutable file set. Membership references rows in
// the files table, so a file does not belong to a schema and may appear in any
// number of file sets, or none.
/** A file of a file set, parsed from its key (`path@version:N`). */
export type FileSetMember = {
  file_path: string;
  version: number;
};

/** One file set: an immutable version of a schema. */
export type FileSet = {
  version: number;
  metadata: Record<string, unknown>;
  /** File keys (`path@version:N`), ordered by path then version */
  files: string[];
  created_at: string;
};

/** Schema list summary: fetch its latest file set for the files. */
export type FileSetSchema = {
  /** Unique within the application — the schema's identity */
  name: string;
  total_versions: number;
  latest_version: number;
  created_at: string;
  updated_at: string;
};

/** A file set picked for a package: a schema pinned to a version, with that file set's files. */
export type SelectedFileSet = {
  name: string;
  version: number;
  files: FileSetMember[];
};

export type FileSetSchemaDetail = {
  name: string;
  versions: FileSet[];
  total_items: number;
  total_pages: number;
  created_at: string;
  updated_at: string;
};

export type FileSetSchemasResponse = {
  data: FileSetSchema[];
  total_items: number;
  total_pages: number;
};
