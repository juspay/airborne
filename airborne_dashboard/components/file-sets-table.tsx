"use client";

import { useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronDown, ChevronRight, FolderPlus, Layers, Loader2, Plus, Search } from "lucide-react";
import { FileChooser, type SelectedFile } from "@/components/file-chooser";
import { useAppContext } from "@/providers/app-context";
import { apiFetch } from "@/lib/api";
import { toastSuccess } from "@/hooks/use-toast";
import { definePagePermissions, permission } from "@/lib/page-permissions";
import { usePagePermissions } from "@/hooks/use-page-permissions";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { PaginationControls } from "@/components/release/PaginationControls";
import type { FileSetSchema, FileSetSchemasResponse, FileSetSchemaDetail, FileSet } from "@/types/files";
import { fileKeysToMembers } from "@/lib/utils";

const FILE_SET_AUTHZ = definePagePermissions({
  read_file_set: permission("file_set", "read", "app"),
  create_file_set: permission("file_set", "create", "app"),
});

const FILE_SETS_PER_PAGE = 15;
const VERSIONS_PER_PAGE = 10;

function selectedFileToKey(file: SelectedFile): string {
  return `${file.file_path}@version:${file.version}`;
}

function versionFilesToSelected(version: FileSet): SelectedFile[] {
  return fileKeysToMembers(version.files).map((f) => ({ file_path: f.file_path, version: f.version, url: "" }));
}

export function FileSetsTable() {
  const { token, org, app } = useAppContext();
  const permissions = usePagePermissions(FILE_SET_AUTHZ);
  const canRead = permissions.can("read_file_set");
  const canCreate = permissions.can("create_file_set");

  const { mutate } = useSWRConfig();
  const [expandedSet, setExpandedSet] = useState<string | null>(null);
  const [expandedVersion, setExpandedVersion] = useState<number | null>(null);
  const [versionPage, setVersionPage] = useState(1);
  const [nameSearch, setNameSearch] = useState("");
  const debouncedNameSearch = useDebouncedValue(nameSearch.trim(), 300);
  const [page, setPage] = useState(1);
  const [fileSearch, setFileSearch] = useState("");

  // Create-set / new-version dialog (shared: pick files + metadata)
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [versionTarget, setVersionTarget] = useState<FileSetSchema | null>(null); // null = creating a set
  const [nameInput, setNameInput] = useState("");
  const [memberFiles, setMemberFiles] = useState<SelectedFile[]>([]);
  const [metadataText, setMetadataText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dialogError, setDialogError] = useState<string | null>(null);

  const {
    data,
    isLoading,
    mutate: mutateSets,
  } = useSWR(
    token && org && app && canRead ? ["/file/set", org, app, debouncedNameSearch, page] : null,
    async () =>
      apiFetch<FileSetSchemasResponse>(
        "/file/set",
        {
          method: "GET",
          query: { page, count: FILE_SETS_PER_PAGE, search: debouncedNameSearch || undefined },
        },
        { token, org, app }
      ),
    // Keep the current page on screen while the next one loads.
    { revalidateOnFocus: false, keepPreviousData: true }
  );

  const fileSets = data?.data || [];
  const totalItems = data?.total_items ?? 0;
  const totalPages = data?.total_pages ?? 1;

  const handleNameSearchChange = (value: string) => {
    setNameSearch(value);
    setPage(1);
    setExpandedSet(null);
    setVersionPage(1);
  };

  const handlePageChange = (next: number) => {
    setPage(next);
    setExpandedSet(null);
    setVersionPage(1);
  };

  const handleVersionPageChange = (next: number) => {
    setVersionPage(next);
    setExpandedVersion(null);
  };

  // One page of the expanded set's version history
  const { data: expandedDetail, isLoading: isLoadingDetail } = useSWR(
    token && org && app && expandedSet ? ["/file/set/detail", org, app, expandedSet, versionPage] : null,
    async () =>
      apiFetch<FileSetSchemaDetail>(
        `/file/set/${encodeURIComponent(expandedSet!)}`,
        { method: "GET", query: { page: versionPage, count: VERSIONS_PER_PAGE } },
        { token, org, app }
      ),
    { revalidateOnFocus: false }
  );

  if (!canRead) return null;

  const openCreate = () => {
    setVersionTarget(null);
    setNameInput("");
    setMemberFiles([]);
    setMetadataText("");
    setDialogError(null);
    setIsDialogOpen(true);
  };

  const openNewVersion = async (fileSet: FileSetSchema) => {
    if (!token || !org || !app) return;
    // The list carries only the latest version number; fetch its files to
    // pre-fill the dialog.
    const latest = await apiFetch<FileSet>(
      `/file/set/${encodeURIComponent(fileSet.name)}/versions/${fileSet.latest_version}`,
      { method: "GET" },
      { token, org, app }
    );
    setVersionTarget(fileSet);
    setNameInput(fileSet.name);
    setMemberFiles(versionFilesToSelected(latest));
    setMetadataText("");
    setDialogError(null);
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!token || !org || !app) return;

    let metadata: Record<string, unknown> | undefined = undefined;
    if (metadataText.trim()) {
      try {
        metadata = JSON.parse(metadataText);
      } catch {
        setDialogError("Metadata must be valid JSON");
        return;
      }
    }

    setIsSubmitting(true);
    setDialogError(null);
    const files = memberFiles.map(selectedFileToKey);
    try {
      if (versionTarget) {
        await apiFetch(
          `/file/set/${encodeURIComponent(versionTarget.name)}`,
          { method: "POST", body: { files, ...(metadata ? { metadata } : {}) } },
          { token, org, app }
        );
        toastSuccess(`Created a new file set in "${versionTarget.name}"`);
      } else {
        await apiFetch(
          "/file/set",
          { method: "POST", body: { name: nameInput.trim(), files, ...(metadata ? { metadata } : {}) } },
          { token, org, app }
        );
        toastSuccess("File set schema created");
      }
      setIsDialogOpen(false);
      mutateSets();
      // The version history is cached separately; refresh its first page so an
      // expanded set shows the new version without collapsing and expanding again.
      if (versionTarget) {
        setVersionPage(1);
        mutate(["/file/set/detail", org, app, versionTarget.name, 1]);
      }
    } catch (error) {
      setDialogError(error instanceof Error ? error.message : "Request failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mt-6">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">
            File Set Schemas ({isLoading ? "..." : totalItems})
          </CardTitle>
          <CardDescription>
            Named, versioned collections of files. Each version is a file set you can select in packages and releases
          </CardDescription>
        </div>
        {canCreate && (
          <Button className="gap-2" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Create File Set Schema
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {(totalItems > 0 || nameSearch.trim()) && (
          <div className="relative max-w-sm mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search file set schemas..."
              value={nameSearch}
              onChange={(e) => handleNameSearchChange(e.target.value)}
              className="pl-10 h-9"
            />
          </div>
        )}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <span className="text-muted-foreground">Loading file set schemas...</span>
            </div>
          </div>
        ) : fileSets.length === 0 && nameSearch.trim() ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No file set schemas match &quot;{nameSearch.trim()}&quot;</h3>
          </div>
        ) : fileSets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FolderPlus className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No file set schemas yet</h3>
            <p className="text-muted-foreground mb-4">
              Collect related files so you can add them all at once when building a package or release.
            </p>
            {canCreate && (
              <Button className="gap-2" onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Create your first file set schema
              </Button>
            )}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10"></TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Latest</TableHead>
                <TableHead>Versions</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="w-32">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fileSets.map((fileSet) => {
                const isExpanded = expandedSet === fileSet.name;
                return [
                  <TableRow
                    key={fileSet.name}
                    className="cursor-pointer hover:bg-muted"
                    onClick={() => {
                      setExpandedSet(isExpanded ? null : fileSet.name);
                      setExpandedVersion(null);
                      setVersionPage(1);
                    }}
                  >
                    <TableCell>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{fileSet.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[10px]">
                        v{fileSet.latest_version}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">{fileSet.total_versions}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {new Date(fileSet.updated_at).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {canCreate && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2"
                            title="New file set"
                            onClick={(e) => {
                              e.stopPropagation();
                              openNewVersion(fileSet);
                            }}
                          >
                            <Layers className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>,
                  isExpanded && (
                    <TableRow key={`${fileSet.name}-expanded`} className="bg-muted/30">
                      <TableCell colSpan={6} className="p-0">
                        <div className="py-2">
                          {isLoadingDetail ? (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground pl-10 py-3">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Loading versions...
                            </div>
                          ) : (
                            <Table>
                              <TableHeader>
                                <TableRow className="bg-muted/50 hover:bg-muted/50">
                                  <TableHead className="pl-10 w-28">Version</TableHead>
                                  <TableHead>Files</TableHead>
                                  <TableHead>Metadata</TableHead>
                                  <TableHead>Created</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {(expandedDetail?.versions || []).map((v) => {
                                  const isVersionOpen = expandedVersion === v.version;
                                  const hasMetadata = Object.keys(v.metadata || {}).length > 0;
                                  return [
                                    <TableRow
                                      key={v.version}
                                      className="hover:bg-muted/50 cursor-pointer"
                                      onClick={() => {
                                        setExpandedVersion(isVersionOpen ? null : v.version);
                                        setFileSearch("");
                                      }}
                                    >
                                      <TableCell className="pl-10 font-medium">
                                        <span className="inline-flex items-center gap-1">
                                          {isVersionOpen ? (
                                            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                                          ) : (
                                            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                                          )}
                                          {v.version}
                                        </span>
                                      </TableCell>
                                      <TableCell className="text-muted-foreground text-xs">
                                        {v.files.length} file{v.files.length === 1 ? "" : "s"}
                                      </TableCell>
                                      <TableCell
                                        className="text-muted-foreground text-xs font-mono truncate max-w-md"
                                        title={hasMetadata ? JSON.stringify(v.metadata) : undefined}
                                      >
                                        {hasMetadata ? JSON.stringify(v.metadata) : "—"}
                                      </TableCell>
                                      <TableCell className="text-muted-foreground text-xs">
                                        {new Date(v.created_at).toLocaleString(undefined, {
                                          month: "short",
                                          day: "numeric",
                                          year: "numeric",
                                          hour: "2-digit",
                                          minute: "2-digit",
                                        })}
                                      </TableCell>
                                    </TableRow>,
                                    isVersionOpen && (
                                      <TableRow key={`${v.version}-files`} className="bg-muted/20 hover:bg-muted/20">
                                        <TableCell colSpan={4} className="pl-16 py-2">
                                          {hasMetadata && (
                                            <pre className="text-[11px] bg-muted/50 rounded p-2 mb-2 overflow-x-auto max-w-3xl">
                                              {JSON.stringify(v.metadata, null, 2)}
                                            </pre>
                                          )}
                                          {v.files.length > 5 && (
                                            <div className="relative max-w-xs mb-2">
                                              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/70" />
                                              <Input
                                                placeholder="Search files in this file set..."
                                                value={fileSearch}
                                                onChange={(e) => setFileSearch(e.target.value)}
                                                onClick={(e) => e.stopPropagation()}
                                                className="pl-8 h-8 text-xs"
                                              />
                                            </div>
                                          )}
                                          {v.files.length === 0 ? (
                                            <p className="text-xs text-muted-foreground">This file set has no files.</p>
                                          ) : (
                                            <Table>
                                              <TableHeader>
                                                <TableRow className="hover:bg-transparent">
                                                  <TableHead className="h-8 text-xs">File Path</TableHead>
                                                  <TableHead className="h-8 text-xs w-20">Version</TableHead>
                                                </TableRow>
                                              </TableHeader>
                                              <TableBody>
                                                {fileKeysToMembers(v.files)
                                                  .filter(
                                                    (f) =>
                                                      !fileSearch.trim() ||
                                                      f.file_path
                                                        .toLowerCase()
                                                        .includes(fileSearch.trim().toLowerCase())
                                                  )
                                                  .map((f) => (
                                                    <TableRow
                                                      key={`${f.file_path}@${f.version}`}
                                                      className="hover:bg-muted/40"
                                                    >
                                                      <TableCell className="py-1.5 font-mono text-xs">
                                                        {f.file_path}
                                                      </TableCell>
                                                      <TableCell className="py-1.5 text-xs">v{f.version}</TableCell>
                                                    </TableRow>
                                                  ))}
                                              </TableBody>
                                            </Table>
                                          )}
                                        </TableCell>
                                      </TableRow>
                                    ),
                                  ];
                                })}
                              </TableBody>
                            </Table>
                          )}
                          <div className="mt-2 pl-10">
                            <PaginationControls
                              currentPage={versionPage}
                              totalPages={expandedDetail?.total_pages ?? 1}
                              onPageChange={handleVersionPageChange}
                            />
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ),
                ];
              })}
            </TableBody>
          </Table>
        )}
        <div className="mt-4">
          <PaginationControls currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
      </CardContent>

      {/* Create set / new version dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-3xl max-h-[85vh] overflow-y-auto overflow-x-hidden">
          <DialogHeader>
            <DialogTitle>
              {versionTarget ? `New file set in "${versionTarget.name}"` : "Create File Set Schema"}
            </DialogTitle>
            <DialogDescription>
              {versionTarget
                ? `Creates file set v${versionTarget.latest_version + 1} — an immutable snapshot of the files you pick, with its own metadata. Pre-filled with the latest file set's files.`
                : "Name the schema (unique within the application), pick the files for its first file set (v1), and optionally attach metadata."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {!versionTarget && (
              <div className="space-y-2">
                <Label htmlFor="file-set-name">Schema Name</Label>
                <Input
                  id="file-set-name"
                  placeholder="e.g., hyperpay-config"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                />
              </div>
            )}
            <div className="space-y-2">
              <Label>Files ({memberFiles.length} selected, at least one required)</Label>
              <FileChooser mode="multi" selected={memberFiles} onChange={setMemberFiles} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="file-set-metadata">File Set Metadata (JSON, optional)</Label>
              <Textarea
                id="file-set-metadata"
                placeholder='{"release_notes":"bumped hyperpay bundle","jira":"PICAF-123"}'
                rows={3}
                value={metadataText}
                onChange={(e) => setMetadataText(e.target.value)}
              />
            </div>
            {dialogError && <p className="text-sm text-red-600">{dialogError}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || memberFiles.length === 0 || (!versionTarget && !nameInput.trim())}
            >
              {isSubmitting
                ? versionTarget
                  ? "Creating file set..."
                  : "Creating..."
                : versionTarget
                  ? "Create File Set"
                  : "Create Schema"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
