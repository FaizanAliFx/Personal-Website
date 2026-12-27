import { type FormEvent, useCallback, useEffect, useState } from "react";
import {
  ExternalLink,
  FilePlus2,
  Plus,
  RefreshCw,
  Save,
} from "lucide-react";
import { ConfirmDialog } from "@/src/components/ConfirmDialog";
import {
  WorkspaceApiError,
  appendSheetRow,
  createSpreadsheet,
  getSpreadsheetMetadata,
  listSpreadsheets,
  readSheetValues,
  updateSheetCell,
  type DriveFile,
  type SpreadsheetMeta,
} from "@/src/lib/workspaceApi";

interface SheetsPanelProps {
  token: string;
  initialSpreadsheetId?: string | null;
  onUnauthorized: () => void;
}

export function SheetsPanel({
  token,
  initialSpreadsheetId = null,
  onUnauthorized,
}: SheetsPanelProps) {
  const [spreadsheets, setSpreadsheets] = useState<DriveFile[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [selectedId, setSelectedId] = useState<string>(initialSpreadsheetId || "");
  const [manualId, setManualId] = useState("");
  const [meta, setMeta] = useState<SpreadsheetMeta | null>(null);
  const [activeTab, setActiveTab] = useState<string>("");
  const [rows, setRows] = useState<string[][]>([]);
  const [loadingSheet, setLoadingSheet] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Mutations (all gated by ConfirmDialog)
  const [newSheetTitle, setNewSheetTitle] = useState("");
  const [newRowText, setNewRowText] = useState("");
  const [cellRef, setCellRef] = useState("A1");
  const [cellVal, setCellVal] = useState("");
  const [pendingCreate, setPendingCreate] = useState<string | null>(null);
  const [pendingRow, setPendingRow] = useState<string[] | null>(null);
  const [pendingCell, setPendingCell] = useState<{ cell: string; value: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const loadList = useCallback(async () => {
    setLoadingList(true);
    setError(null);
    try {
      const files = await listSpreadsheets(token);
      setSpreadsheets(files);
      if (!selectedId && !initialSpreadsheetId && files.length > 0) {
        setSelectedId(files[0].id);
      }
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not list Google Sheets.");
    } finally {
      setLoadingList(false);
    }
  }, [token, selectedId, initialSpreadsheetId, onUnauthorized]);

  useEffect(() => {
    void loadList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (initialSpreadsheetId) {
      setSelectedId(initialSpreadsheetId);
    }
  }, [initialSpreadsheetId]);

  const loadSpreadsheet = useCallback(
    async (id: string, requestedTab?: string) => {
      if (!id) return;
      setLoadingSheet(true);
      setError(null);
      try {
        const metadata = await getSpreadsheetMetadata(token, id);
        setMeta(metadata);
        const tabToUse =
          requestedTab && metadata.sheets.some((s) => s.title === requestedTab)
            ? requestedTab
            : metadata.sheets[0]?.title || "";
        setActiveTab(tabToUse);
        if (tabToUse) {
          const values = await readSheetValues(token, id, tabToUse, "A1:Z100");
          setRows(values);
        } else {
          setRows([]);
        }
      } catch (err) {
        if (err instanceof WorkspaceApiError && err.status === 401) {
          onUnauthorized();
          return;
        }
        setError(err instanceof Error ? err.message : "Could not open spreadsheet.");
      } finally {
        setLoadingSheet(false);
      }
    },
    [token, onUnauthorized]
  );

  useEffect(() => {
    if (selectedId) {
      void loadSpreadsheet(selectedId);
    }
  }, [selectedId, loadSpreadsheet]);

  const switchTab = async (tabTitle: string) => {
    if (!selectedId) return;
    setActiveTab(tabTitle);
    setLoadingSheet(true);
    setError(null);
    try {
      const values = await readSheetValues(token, selectedId, tabTitle, "A1:Z100");
      setRows(values);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not read sheet tab.");
    } finally {
      setLoadingSheet(false);
    }
  };

  const handleOpenManual = (e: FormEvent) => {
    e.preventDefault();
    const raw = manualId.trim();
    if (!raw) return;
    // Allow pasting a full Sheets URL or raw spreadsheet ID
    const match = raw.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    setSelectedId(match ? match[1] : raw);
  };

  const confirmCreate = async () => {
    if (!pendingCreate) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const created = await createSpreadsheet(token, pendingCreate, "Campaigns");
      setNotice(`Created spreadsheet "${created.title}".`);
      setNewSheetTitle("");
      setPendingCreate(null);
      await loadList();
      setSelectedId(created.spreadsheetId);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not create spreadsheet.");
    } finally {
      setBusy(false);
    }
  };

  const handleAppendRequest = (e: FormEvent) => {
    e.preventDefault();
    const cols = newRowText
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (!cols.length || !selectedId || !activeTab) return;
    setPendingRow(cols);
  };

  const confirmAppendRow = async () => {
    if (!pendingRow || !selectedId || !activeTab) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await appendSheetRow(token, selectedId, activeTab, pendingRow);
      setNotice(`Appended row to "${activeTab}".`);
      setNewRowText("");
      setPendingRow(null);
      await switchTab(activeTab);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not append row.");
    } finally {
      setBusy(false);
    }
  };

  const handleCellUpdateRequest = (e: FormEvent) => {
    e.preventDefault();
    const cell = cellRef.trim().toUpperCase();
    if (!/^[A-Z]+[1-9]\d*$/.test(cell)) {
      setError("Enter a valid cell reference such as A1 or B2.");
      return;
    }
    setPendingCell({ cell, value: cellVal });
  };

  const confirmCellUpdate = async () => {
    if (!pendingCell || !selectedId || !activeTab) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await updateSheetCell(token, selectedId, activeTab, pendingCell.cell, pendingCell.value);
      setNotice(`Updated ${activeTab}!${pendingCell.cell}.`);
      setPendingCell(null);
      await switchTab(activeTab);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not update cell.");
    } finally {
      setBusy(false);
    }
  };

  const maxCols = rows.reduce((m, r) => Math.max(m, r.length), 0);

  return (
    <div className="space-y-5">
      {/* Picker & Create */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
          <div className="lg:col-span-5 space-y-1">
            <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
              Select Spreadsheet
            </label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              disabled={loadingList}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
            >
              {spreadsheets.length === 0 ? (
                <option value="">No spreadsheets found</option>
              ) : (
                spreadsheets.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))
              )}
            </select>
          </div>

          <form onSubmit={handleOpenManual} className="lg:col-span-4 flex items-end gap-2">
            <div className="flex-1 space-y-1">
              <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
                Or Paste Sheet URL / ID
              </label>
              <input
                value={manualId}
                onChange={(e) => setManualId(e.target.value)}
                placeholder="Spreadsheet ID or link"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-brand-ink text-white font-display text-xs font-semibold uppercase tracking-wider hover:bg-brand-accent shrink-0"
            >
              Open
            </button>
          </form>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newSheetTitle.trim()) setPendingCreate(newSheetTitle.trim());
            }}
            className="lg:col-span-3 flex items-end gap-2"
          >
            <div className="flex-1 space-y-1">
              <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
                Create New Sheet
              </label>
              <input
                value={newSheetTitle}
                onChange={(e) => setNewSheetTitle(e.target.value)}
                placeholder="Title"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
            </div>
            <button
              type="submit"
              disabled={!newSheetTitle.trim()}
              className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-brand-accent text-white font-display text-xs font-semibold uppercase tracking-wider hover:bg-brand-accent2 disabled:opacity-45 shrink-0"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              New
            </button>
          </form>
        </div>

        {/* Sheet tabs from real metadata */}
        {meta && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {meta.sheets.map((tab) => (
                <button
                  key={tab.sheetId}
                  type="button"
                  onClick={() => void switchTab(tab.title)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-display font-semibold transition-colors ${
                    activeTab === tab.title
                      ? "bg-brand-accent text-white"
                      : "bg-slate-100 text-brand-body hover:bg-slate-200"
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {meta.spreadsheetUrl && (
                <a
                  href={meta.spreadsheetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-brand-accent hover:underline"
                >
                  Open in Google Sheets
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => selectedId && void loadSpreadsheet(selectedId, activeTab)}
                aria-label="Refresh spreadsheet"
                className="p-2 rounded-xl border border-slate-200 bg-white hover:border-brand-accent"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingSheet ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>
        )}
      </div>

      {notice && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
          {notice}
        </div>
      )}

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between gap-3 text-xs text-red-700">
          <span>{error}</span>
          {selectedId && (
            <button
              type="button"
              onClick={() => void loadSpreadsheet(selectedId, activeTab)}
              className="font-semibold underline shrink-0"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {/* Write controls */}
      {meta && activeTab && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <form onSubmit={handleAppendRequest} className="glass-card rounded-2xl p-4 space-y-2.5">
            <label className="text-xs font-display font-bold uppercase tracking-wider text-brand-ink">
              Append Row to &ldquo;{activeTab}&rdquo;
            </label>
            <div className="flex items-center gap-2">
              <input
                value={newRowText}
                onChange={(e) => setNewRowText(e.target.value)}
                placeholder="Comma-separated values (e.g. Brand A, $5000, 4.2x)"
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
              <button
                type="submit"
                disabled={!newRowText.trim()}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-brand-ink text-white hover:bg-brand-accent font-display text-xs font-semibold uppercase tracking-wider disabled:opacity-45 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Append
              </button>
            </div>
          </form>

          <form onSubmit={handleCellUpdateRequest} className="glass-card rounded-2xl p-4 space-y-2.5">
            <label className="text-xs font-display font-bold uppercase tracking-wider text-brand-ink">
              Update Cell in &ldquo;{activeTab}&rdquo;
            </label>
            <div className="flex items-center gap-2">
              <input
                value={cellRef}
                onChange={(e) => setCellRef(e.target.value)}
                placeholder="A1"
                className="w-20 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-mono uppercase text-brand-ink outline-none focus:border-brand-accent"
              />
              <input
                value={cellVal}
                onChange={(e) => setCellVal(e.target.value)}
                placeholder="New value"
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-brand-accent text-white hover:bg-brand-accent2 font-display text-xs font-semibold uppercase tracking-wider shrink-0"
              >
                <Save className="w-3.5 h-3.5" />
                Update
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {loadingSheet ? (
          <div className="p-5 space-y-2.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-9 rounded-lg bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : !meta ? (
          <div className="p-10 text-center space-y-1.5">
            <p className="font-display font-semibold text-base text-brand-ink">
              Select or create a Google Sheet
            </p>
            <p className="text-sm text-brand-muted">
              Choose an existing spreadsheet above, paste a Sheet URL, or create a new one.
            </p>
          </div>
        ) : rows.length === 0 ? (
          <div className="p-10 text-center space-y-1.5">
            <p className="font-display font-semibold text-base text-brand-ink">
              &ldquo;{activeTab}&rdquo; is empty
            </p>
            <p className="text-sm text-brand-muted">
              Use the Append Row form above to add your first data row.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto max-h-[480px]">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-3 py-2 text-[11px] font-mono text-brand-muted w-12">#</th>
                  {Array.from({ length: maxCols }).map((_, cIdx) => (
                    <th
                      key={cIdx}
                      className="px-3.5 py-2 text-[11px] font-display font-semibold text-brand-ink whitespace-nowrap border-l border-slate-200/70"
                    >
                      {rows[0]?.[cIdx] ?? ""}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.slice(1).map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-blue-50/35">
                    <td className="px-3 py-2 text-xs font-mono text-brand-muted tabular-nums">
                      {rIdx + 2}
                    </td>
                    {Array.from({ length: maxCols }).map((_, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-3.5 py-2 text-xs sm:text-sm text-brand-body whitespace-nowrap border-l border-slate-100 tabular-nums"
                      >
                        {row[cIdx] ?? ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(pendingCreate)}
        title="Create new Google Sheet?"
        description={`Create a new spreadsheet titled "${pendingCreate ?? ""}" with a "Campaigns" tab in your Google Drive?`}
        confirmLabel="Create Sheet"
        busy={busy}
        onConfirm={() => void confirmCreate()}
        onCancel={() => setPendingCreate(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingRow)}
        title="Append row to spreadsheet?"
        description={`Add a new row to "${activeTab}" with values: ${pendingRow?.join(" | ") ?? ""}?`}
        confirmLabel="Append Row"
        busy={busy}
        onConfirm={() => void confirmAppendRow()}
        onCancel={() => setPendingRow(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingCell)}
        title="Overwrite spreadsheet cell?"
        description={`Update cell ${activeTab}!${pendingCell?.cell ?? ""} to "${pendingCell?.value ?? ""}"?`}
        confirmLabel="Update Cell"
        busy={busy}
        onConfirm={() => void confirmCellUpdate()}
        onCancel={() => setPendingCell(null)}
      />
    </div>
  );
}
