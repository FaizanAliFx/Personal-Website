import { type ChangeEvent, type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderPlus,
  Image as ImageIcon,
  RefreshCw,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { ConfirmDialog } from "@/src/components/ConfirmDialog";
import {
  WorkspaceApiError,
  createDriveFolder,
  deleteDriveFile,
  listDriveFiles,
  uploadDriveFile,
  type DriveFile,
} from "@/src/lib/workspaceApi";

interface DrivePanelProps {
  token: string;
  onUnauthorized: () => void;
  onOpenSheet: (spreadsheetId: string) => void;
}

function formatBytes(raw?: string): string {
  if (!raw) return "—";
  const bytes = Number(raw);
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileIcon(mimeType: string) {
  if (mimeType === "application/vnd.google-apps.folder") return Folder;
  if (mimeType === "application/vnd.google-apps.spreadsheet") return FileSpreadsheet;
  if (mimeType.startsWith("image/") || mimeType.startsWith("video/")) return ImageIcon;
  return FileText;
}

function getTypeLabel(mimeType: string): string {
  if (mimeType === "application/vnd.google-apps.folder") return "Folder";
  if (mimeType === "application/vnd.google-apps.spreadsheet") return "Google Sheet";
  if (mimeType === "application/vnd.google-apps.document") return "Google Doc";
  if (mimeType === "application/vnd.google-apps.presentation") return "Google Slides";
  if (mimeType.startsWith("image/")) return "Image";
  if (mimeType.startsWith("video/")) return "Video";
  if (mimeType === "application/pdf") return "PDF";
  return "File";
}

export function DrivePanel({ token, onUnauthorized, onOpenSheet }: DrivePanelProps) {
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [newFolderName, setNewFolderName] = useState("");
  const [pendingUpload, setPendingUpload] = useState<File | null>(null);
  const [pendingFolder, setPendingFolder] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<DriveFile | null>(null);
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const fetchFiles = useCallback(
    async (queryVal = search, filterVal = filter) => {
      setLoading(true);
      setError(null);
      try {
        const list = await listDriveFiles(token, { query: queryVal, mimeFilter: filterVal });
        setFiles(list);
      } catch (err) {
        if (err instanceof WorkspaceApiError && err.status === 401) {
          onUnauthorized();
          return;
        }
        setError(err instanceof Error ? err.message : "Could not load Google Drive files.");
      } finally {
        setLoading(false);
      }
    },
    [token, search, filter, onUnauthorized]
  );

  useEffect(() => {
    void fetchFiles("", filter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, filter]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    void fetchFiles(search, filter);
  };

  const handleCreateFolderRequest = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newFolderName.trim();
    if (!trimmed) return;
    setPendingFolder(trimmed);
  };

  const confirmCreateFolder = async () => {
    if (!pendingFolder) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await createDriveFolder(token, pendingFolder);
      setNotice(`Created folder "${pendingFolder}" in Google Drive.`);
      setNewFolderName("");
      setPendingFolder(null);
      await fetchFiles(search, filter);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not create folder.");
    } finally {
      setBusy(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPendingUpload(file);
    }
    e.target.value = "";
  };

  const confirmUpload = async () => {
    if (!pendingUpload) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const uploaded = await uploadDriveFile(token, pendingUpload);
      setNotice(`Uploaded "${uploaded.name}" to Google Drive.`);
      setPendingUpload(null);
      await fetchFiles(search, filter);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await deleteDriveFile(token, pendingDelete.id);
      setNotice(`Deleted "${pendingDelete.name}" from Google Drive.`);
      setPendingDelete(null);
      await fetchFiles(search, filter);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not delete file.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <form onSubmit={handleSearch} className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Drive files..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-brand-ink text-white font-display text-xs font-semibold uppercase tracking-wider hover:bg-brand-accent transition-colors shrink-0"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <form onSubmit={handleCreateFolderRequest} className="flex items-center gap-1.5">
              <input
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="New folder name"
                className="w-36 sm:w-44 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
              <button
                type="submit"
                disabled={!newFolderName.trim()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:border-brand-accent text-xs font-display font-semibold uppercase tracking-wider text-brand-ink disabled:opacity-45 shrink-0"
              >
                <FolderPlus className="w-3.5 h-3.5 text-brand-accent" />
                Folder
              </button>
            </form>

            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-accent text-white hover:bg-brand-accent2 text-xs font-display font-semibold uppercase tracking-wider shrink-0"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload
            </button>

            <button
              type="button"
              onClick={() => void fetchFiles(search, filter)}
              aria-label="Refresh files"
              className="p-2 rounded-xl border border-slate-200 bg-white hover:border-brand-accent text-brand-ink"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "all", label: "All Files" },
            { id: "folder", label: "Folders" },
            { id: "spreadsheet", label: "Spreadsheets" },
            { id: "document", label: "Documents" },
            { id: "media", label: "Media" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-display font-semibold transition-colors ${
                filter === item.id
                  ? "bg-blue-50 text-brand-accent border border-blue-200"
                  : "text-brand-body hover:bg-slate-100 border border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
          {notice}
        </div>
      )}

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between gap-3 text-xs text-red-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void fetchFiles(search, filter)}
            className="font-semibold underline shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {/* List */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 rounded-xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : files.length === 0 ? (
          <div className="p-10 text-center space-y-1.5">
            <p className="font-display font-semibold text-base text-brand-ink">No matching files found</p>
            <p className="text-sm text-brand-muted">
              Try a different search or upload a file to your Google Drive.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted bg-slate-50/70">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Modified</th>
                  <th className="px-4 py-3 tabular-nums">Size</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {files.map((file) => {
                  const Icon = getFileIcon(file.mimeType);
                  const isSheet = file.mimeType === "application/vnd.google-apps.spreadsheet";
                  return (
                    <tr key={file.id} className="hover:bg-blue-50/40 transition-colors">
                      <td className="px-4 py-3 font-medium text-brand-ink">
                        <div className="flex items-center gap-2.5 min-w-[200px]">
                          <Icon className="w-4 h-4 text-brand-accent shrink-0" />
                          <span className="truncate max-w-[320px]">{file.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-brand-muted whitespace-nowrap">
                        {getTypeLabel(file.mimeType)}
                      </td>
                      <td className="px-4 py-3 text-xs text-brand-muted whitespace-nowrap tabular-nums">
                        {file.modifiedTime ? new Date(file.modifiedTime).toLocaleDateString() : "—"}
                      </td>
                      <td className="px-4 py-3 text-xs text-brand-muted whitespace-nowrap tabular-nums">
                        {formatBytes(file.size)}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {isSheet && (
                            <button
                              type="button"
                              onClick={() => onOpenSheet(file.id)}
                              className="px-2.5 py-1 rounded-lg bg-blue-50 text-brand-accent hover:bg-blue-100 text-xs font-display font-semibold"
                            >
                              Open in Sheets
                            </button>
                          )}
                          {file.webViewLink && (
                            <a
                              href={file.webViewLink}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Open ${file.name} in Google Drive`}
                              className="p-1.5 rounded-lg border border-slate-200 hover:border-brand-accent text-brand-body"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setPendingDelete(file)}
                            aria-label={`Delete ${file.name}`}
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-red-300 hover:bg-red-50 text-red-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(pendingFolder)}
        title="Create Google Drive folder?"
        description={`Create a new folder named "${pendingFolder ?? ""}" in your Google Drive?`}
        confirmLabel="Create Folder"
        busy={busy}
        onConfirm={() => void confirmCreateFolder()}
        onCancel={() => setPendingFolder(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingUpload)}
        title="Upload file to Google Drive?"
        description={`Upload "${pendingUpload?.name ?? ""}" (${formatBytes(
          pendingUpload ? String(pendingUpload.size) : undefined
        )}) to your Google Drive?`}
        confirmLabel="Upload File"
        busy={busy}
        onConfirm={() => void confirmUpload()}
        onCancel={() => setPendingUpload(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete file from Google Drive?"
        description={`Permanently delete "${pendingDelete?.name ?? ""}" from your Google Drive? This action cannot be undone.`}
        confirmLabel="Delete"
        tone="danger"
        busy={busy}
        onConfirm={() => void confirmDelete()}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
