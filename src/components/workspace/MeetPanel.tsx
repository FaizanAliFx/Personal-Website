import { type FormEvent, useCallback, useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  PhoneOff,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  Users,
  Video,
} from "lucide-react";
import {
  WorkspaceApiError,
  createMeetSpace,
  endActiveMeetConference,
  getMeetSpace,
  listMeetConferenceRecords,
  listMeetParticipants,
  updateMeetSpaceConfig,
  type MeetAccessType,
  type MeetConferenceRecord,
  type MeetEntryPointAccess,
  type MeetParticipant,
  type MeetSpace,
} from "@/src/lib/workspaceApi";
import { ConfirmDialog } from "@/src/components/ConfirmDialog";

interface MeetPanelProps {
  token: string;
  onUnauthorized: () => void;
}

const ACCESS_LABELS: Record<MeetAccessType, string> = {
  OPEN: "Open (anyone with link)",
  TRUSTED: "Trusted (org + invited)",
  RESTRICTED: "Restricted (host must admit)",
};

const ENTRY_LABELS: Record<MeetEntryPointAccess, string> = {
  ALL: "All entry points",
  CREATOR_APP_ONLY: "App-created entry points only",
};

function formatDateTime(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function getParticipantLabel(p: MeetParticipant): string {
  return (
    p.signedinUser?.displayName ||
    p.anonymousUser?.displayName ||
    p.phoneUser?.displayName ||
    "Participant"
  );
}

export function MeetPanel({ token, onUnauthorized }: MeetPanelProps) {
  // Active space creation / lookup state
  const [newAccessType, setNewAccessType] = useState<MeetAccessType>("OPEN");
  const [newEntryAccess, setNewEntryAccess] = useState<MeetEntryPointAccess>("ALL");
  const [lookupInput, setLookupInput] = useState("");
  const [activeSpace, setActiveSpace] = useState<MeetSpace | null>(null);
  const [editAccessType, setEditAccessType] = useState<MeetAccessType>("OPEN");
  const [editEntryAccess, setEditEntryAccess] = useState<MeetEntryPointAccess>("ALL");
  const [copiedUri, setCopiedUri] = useState(false);

  const [spaceLoading, setSpaceLoading] = useState(false);
  const [spaceError, setSpaceError] = useState<string | null>(null);
  const [spaceNotice, setSpaceNotice] = useState<string | null>(null);

  // Conference records state
  const [records, setRecords] = useState<MeetConferenceRecord[]>([]);
  const [recordsLoading, setRecordsLoading] = useState(true);
  const [recordsError, setRecordsError] = useState<string | null>(null);

  // Expanded participant view
  const [selectedRecordName, setSelectedRecordName] = useState<string | null>(null);
  const [participants, setParticipants] = useState<MeetParticipant[]>([]);
  const [participantsLoading, setParticipantsLoading] = useState(false);
  const [participantsError, setParticipantsError] = useState<string | null>(null);

  // Confirmation modal state
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    tone: "primary" | "danger";
    action: () => Promise<void>;
  } | null>(null);
  const [confirmBusy, setConfirmBusy] = useState(false);

  const fetchRecords = useCallback(async () => {
    setRecordsLoading(true);
    setRecordsError(null);
    try {
      const items = await listMeetConferenceRecords(token, 20);
      setRecords(items);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setRecordsError(
        err instanceof Error ? err.message : "Could not load Google Meet conference records."
      );
    } finally {
      setRecordsLoading(false);
    }
  }, [token, onUnauthorized]);

  useEffect(() => {
    void fetchRecords();
  }, [fetchRecords]);

  const applySpace = (space: MeetSpace) => {
    setActiveSpace(space);
    setEditAccessType(space.config?.accessType || "OPEN");
    setEditEntryAccess(space.config?.entryPointAccess || "ALL");
  };

  const runConfirmed = async () => {
    if (!confirmState) return;
    setConfirmBusy(true);
    try {
      await confirmState.action();
      setConfirmState(null);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        setConfirmState(null);
        onUnauthorized();
        return;
      }
      setSpaceError(err instanceof Error ? err.message : "Google Meet action failed.");
      setConfirmState(null);
    } finally {
      setConfirmBusy(false);
    }
  };

  const handleRequestCreateSpace = () => {
    setSpaceError(null);
    setSpaceNotice(null);
    setConfirmState({
      open: true,
      title: "Create a Google Meet room?",
      description: `A new meeting space will be created in your Google account with "${ACCESS_LABELS[newAccessType]}" access and "${ENTRY_LABELS[newEntryAccess]}".`,
      confirmLabel: "Create Meet Room",
      tone: "primary",
      action: async () => {
        const created = await createMeetSpace(token, {
          accessType: newAccessType,
          entryPointAccess: newEntryAccess,
        });
        applySpace(created);
        setSpaceNotice("New Google Meet room created successfully.");
      },
    });
  };

  const handleLookupSpace = async (e: FormEvent) => {
    e.preventDefault();
    const raw = lookupInput.trim();
    if (!raw) return;

    // Extract code from full meet.google.com URL if pasted
    const urlMatch = raw.match(/meet\.google\.com\/([a-z0-9-]+)/i);
    const identifier = urlMatch ? urlMatch[1] : raw;

    setSpaceLoading(true);
    setSpaceError(null);
    setSpaceNotice(null);
    try {
      const space = await getMeetSpace(token, identifier);
      applySpace(space);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setSpaceError(err instanceof Error ? err.message : "Could not find that meeting space.");
    } finally {
      setSpaceLoading(false);
    }
  };

  const handleRequestUpdateSettings = () => {
    if (!activeSpace) return;
    setSpaceError(null);
    setSpaceNotice(null);
    const label = activeSpace.meetingCode || activeSpace.name;
    setConfirmState({
      open: true,
      title: "Update Google Meet settings?",
      description: `Update "${label}" to "${ACCESS_LABELS[editAccessType]}" and "${ENTRY_LABELS[editEntryAccess]}".`,
      confirmLabel: "Save Settings",
      tone: "primary",
      action: async () => {
        const updated = await updateMeetSpaceConfig(token, activeSpace.name, {
          accessType: editAccessType,
          entryPointAccess: editEntryAccess,
        });
        applySpace(updated);
        setSpaceNotice("Meeting space settings updated.");
      },
    });
  };

  const handleRequestEndConference = () => {
    if (!activeSpace) return;
    setSpaceError(null);
    setSpaceNotice(null);
    const label = activeSpace.meetingCode || activeSpace.name;
    setConfirmState({
      open: true,
      title: "End active conference?",
      description: `This will immediately end the ongoing Google Meet call in "${label}" for everyone currently connected.`,
      confirmLabel: "End Call",
      tone: "danger",
      action: async () => {
        await endActiveMeetConference(token, activeSpace.name);
        const refreshed = await getMeetSpace(token, activeSpace.name);
        applySpace(refreshed);
        setSpaceNotice("Active conference ended.");
        void fetchRecords();
      },
    });
  };

  const handleCopyUri = async (uri: string) => {
    try {
      await navigator.clipboard.writeText(uri);
      setCopiedUri(true);
      setTimeout(() => setCopiedUri(false), 1800);
    } catch {
      setSpaceNotice("Copy failed — select and copy the link manually.");
    }
  };

  const handleSelectRecord = async (recordName: string) => {
    if (selectedRecordName === recordName) {
      setSelectedRecordName(null);
      setParticipants([]);
      setParticipantsError(null);
      return;
    }
    setSelectedRecordName(recordName);
    setParticipantsLoading(true);
    setParticipantsError(null);
    try {
      const items = await listMeetParticipants(token, recordName, 30);
      setParticipants(items);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setParticipantsError(
        err instanceof Error ? err.message : "Could not load participants for this conference."
      );
    } finally {
      setParticipantsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Create Meeting Room */}
        <section className="lg:col-span-6 glass-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-brand-accent shrink-0">
              <Video className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-bold text-lg text-brand-ink">
                Create Meeting Room
              </h2>
              <p className="text-xs text-brand-muted">
                Launch an instant Google Meet link for client consultations or campaign reviews.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
              Access Level
              <select
                value={newAccessType}
                onChange={(e) => setNewAccessType(e.target.value as MeetAccessType)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-brand-ink outline-none focus:border-brand-accent"
              >
                <option value="OPEN">Open (anyone with link)</option>
                <option value="TRUSTED">Trusted (org + invited)</option>
                <option value="RESTRICTED">Restricted (host admits)</option>
              </select>
            </label>

            <label className="space-y-1 text-xs font-display font-semibold text-brand-ink">
              Entry Points
              <select
                value={newEntryAccess}
                onChange={(e) => setNewEntryAccess(e.target.value as MeetEntryPointAccess)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-brand-ink outline-none focus:border-brand-accent"
              >
                <option value="ALL">All entry points</option>
                <option value="CREATOR_APP_ONLY">App-created only</option>
              </select>
            </label>
          </div>

          <button
            type="button"
            onClick={handleRequestCreateSpace}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider w-full sm:w-auto"
          >
            <Plus className="w-4 h-4" />
            Create Google Meet Space
          </button>
        </section>

        {/* Lookup Existing Space */}
        <section className="lg:col-span-6 glass-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-brand-ink shrink-0">
              <Search className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-bold text-lg text-brand-ink">
                Look Up a Meet Space
              </h2>
              <p className="text-xs text-brand-muted">
                Paste a Google Meet link, meeting code (e.g. abc-defg-hij), or space ID to view or
                update settings.
              </p>
            </div>
          </div>

          <form onSubmit={(e) => void handleLookupSpace(e)} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="https://meet.google.com/abc-defg-hij"
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
            />
            <button
              type="submit"
              disabled={spaceLoading || !lookupInput.trim()}
              className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-brand-accent font-display text-xs font-semibold uppercase tracking-wider text-brand-ink disabled:opacity-50 shrink-0"
            >
              {spaceLoading ? "Looking up..." : "Find Space"}
            </button>
          </form>

          {spaceNotice && (
            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
              {spaceNotice}
            </div>
          )}

          {spaceError && (
            <div className="px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
              {spaceError}
            </div>
          )}
        </section>
      </div>

      {/* Active Space Details & Settings */}
      {activeSpace && (
        <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-5 border border-blue-200/80">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Active Meeting Space
              </p>
              <h3 className="font-display font-bold text-xl text-brand-ink">
                {activeSpace.meetingCode || activeSpace.name}
              </h3>
              {activeSpace.meetingUri && (
                <p className="text-xs text-brand-muted break-all">{activeSpace.meetingUri}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeSpace.meetingUri && (
                <>
                  <button
                    type="button"
                    onClick={() => void handleCopyUri(activeSpace.meetingUri!)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:border-brand-accent text-xs font-display font-semibold text-brand-ink"
                  >
                    {copiedUri ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedUri ? "Copied" : "Copy Link"}
                  </button>
                  <a
                    href={activeSpace.meetingUri}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-accent text-white hover:bg-blue-700 text-xs font-display font-semibold"
                  >
                    Join in Meet
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </>
              )}
              {activeSpace.activeConference && (
                <button
                  type="button"
                  onClick={handleRequestEndConference}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-display font-semibold text-red-700"
                >
                  <PhoneOff className="w-3.5 h-3.5" />
                  End Active Call
                </button>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <label className="md:col-span-5 space-y-1 text-xs font-display font-semibold text-brand-ink">
              Access Setting
              <select
                value={editAccessType}
                onChange={(e) => setEditAccessType(e.target.value as MeetAccessType)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-brand-ink outline-none focus:border-brand-accent"
              >
                <option value="OPEN">Open (anyone with link)</option>
                <option value="TRUSTED">Trusted (org + invited)</option>
                <option value="RESTRICTED">Restricted (host admits)</option>
              </select>
            </label>

            <label className="md:col-span-5 space-y-1 text-xs font-display font-semibold text-brand-ink">
              Entry Point Setting
              <select
                value={editEntryAccess}
                onChange={(e) => setEditEntryAccess(e.target.value as MeetEntryPointAccess)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-brand-ink outline-none focus:border-brand-accent"
              >
                <option value="ALL">All entry points</option>
                <option value="CREATOR_APP_ONLY">App-created only</option>
              </select>
            </label>

            <button
              type="button"
              onClick={handleRequestUpdateSettings}
              className="md:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-brand-accent text-xs font-display font-semibold text-brand-ink"
            >
              <Settings2 className="w-3.5 h-3.5" />
              Save
            </button>
          </div>
        </section>
      )}

      {/* Conference Records */}
      <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-lg text-brand-ink">
              Recent Conference Records
            </h2>
            <p className="text-xs text-brand-muted">
              Select a past or active Google Meet session to inspect participant activity.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void fetchRecords()}
            disabled={recordsLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:border-brand-accent text-xs font-display font-semibold text-brand-ink disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${recordsLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {recordsLoading ? (
          <div className="space-y-2.5">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-16 rounded-2xl bg-slate-100 animate-pulse"
              />
            ))}
          </div>
        ) : recordsError ? (
          <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-medium text-red-700">{recordsError}</p>
            <button
              type="button"
              onClick={() => void fetchRecords()}
              className="px-4 py-1.5 rounded-full bg-white border border-red-200 text-xs font-display font-semibold text-red-700 hover:bg-red-100 self-start sm:self-auto"
            >
              Retry
            </button>
          </div>
        ) : records.length === 0 ? (
          <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-8 text-center space-y-1.5">
            <Video className="w-6 h-6 text-brand-muted mx-auto" />
            <p className="font-display font-semibold text-sm text-brand-ink">
              No conference records found yet
            </p>
            <p className="text-xs text-brand-muted max-w-sm mx-auto">
              Create a meeting space above and host a call—past and active conferences will appear
              here automatically.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {records.map((rec) => {
              const isSelected = selectedRecordName === rec.name;
              const isLive = Boolean(rec.startTime && !rec.endTime);
              return (
                <div
                  key={rec.name}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => void handleSelectRecord(rec.name)}
                    className="w-full p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left hover:bg-slate-50 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-semibold text-sm text-brand-ink truncate">
                          {rec.space || rec.name}
                        </span>
                        {isLive && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-display text-[10px] font-semibold uppercase tracking-wider">
                            Live
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-brand-muted mt-0.5">
                        Started: {formatDateTime(rec.startTime)}
                        {rec.endTime ? ` · Ended: ${formatDateTime(rec.endTime)}` : ""}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-brand-accent shrink-0">
                      <Users className="w-3.5 h-3.5" />
                      {isSelected ? "Hide participants" : "View participants"}
                    </span>
                  </button>

                  {isSelected && (
                    <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/70">
                      {participantsLoading ? (
                        <p className="text-xs text-brand-muted py-2">Loading participants...</p>
                      ) : participantsError ? (
                        <p className="text-xs text-red-700 py-2">{participantsError}</p>
                      ) : participants.length === 0 ? (
                        <p className="text-xs text-brand-muted py-2">
                          No participant entries returned for this conference.
                        </p>
                      ) : (
                        <ul className="divide-y divide-slate-200/80">
                          {participants.map((p) => (
                            <li
                              key={p.name}
                              className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                            >
                              <span className="font-medium text-brand-ink">
                                {getParticipantLabel(p)}
                              </span>
                              <span className="text-brand-muted tabular-nums">
                                {formatDateTime(p.earliestStartTime)}
                                {p.latestEndTime ? ` → ${formatDateTime(p.latestEndTime)}` : ""}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(confirmState?.open)}
        title={confirmState?.title || ""}
        description={confirmState?.description || ""}
        confirmLabel={confirmState?.confirmLabel || "Confirm"}
        tone={confirmState?.tone || "primary"}
        busy={confirmBusy}
        onConfirm={() => void runConfirmed()}
        onCancel={() => {
          if (!confirmBusy) setConfirmState(null);
        }}
      />
    </div>
  );
}
