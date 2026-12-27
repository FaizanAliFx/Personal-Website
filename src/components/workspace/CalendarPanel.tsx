import { type FormEvent, useCallback, useEffect, useState } from "react";
import {
  CalendarPlus,
  Clock,
  ExternalLink,
  MapPin,
  Pencil,
  RefreshCw,
  Trash2,
  Video,
  X,
} from "lucide-react";
import { ConfirmDialog } from "@/src/components/ConfirmDialog";
import {
  WorkspaceApiError,
  createCalendarEvent,
  deleteCalendarEvent,
  listCalendarEvents,
  listCalendars,
  updateCalendarEvent,
  type CalendarEvent,
  type CalendarInfo,
  type EventPayload,
} from "@/src/lib/workspaceApi";

interface CalendarPanelProps {
  token: string;
  prefillTitle?: string;
  prefillDay?: string;
  prefillTime?: string;
  onUnauthorized: () => void;
}

function toLocalDateInput(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function computePrefillDate(dayLabel?: string): string {
  const now = new Date();
  const target = new Date(now);
  target.setDate(now.getDate() + 1);
  if (!dayLabel) return toLocalDateInput(target);
  const lower = dayLabel.toLowerCase();
  if (lower === "tomorrow") return toLocalDateInput(target);
  const days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const idx = days.indexOf(lower.slice(0, 3));
  if (idx !== -1) {
    let diff = idx - now.getDay();
    if (diff <= 0) diff += 7;
    const d = new Date(now);
    d.setDate(now.getDate() + diff);
    return toLocalDateInput(d);
  }
  return toLocalDateInput(target);
}

function computePrefillTime(timeLabel?: string): string {
  if (!timeLabel) return "15:00";
  const m = timeLabel.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return "15:00";
  let h = Number(m[1]);
  const min = m[2];
  const mer = m[3].toUpperCase();
  if (mer === "PM" && h < 12) h += 12;
  if (mer === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}

function addMinutes(timeHHMM: string, mins: number): string {
  const [h, m] = timeHHMM.split(":").map(Number);
  const total = (h * 60 + m + mins) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function formatEventTime(ev: CalendarEvent): string {
  const startRaw = ev.start?.dateTime || ev.start?.date;
  if (!startRaw) return "No date";
  if (ev.start?.date && !ev.start?.dateTime) {
    return `${ev.start.date} (All day)`;
  }
  const start = new Date(startRaw);
  const end = ev.end?.dateTime ? new Date(ev.end.dateTime) : null;
  const datePart = start.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const startTime = start.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  const endTime = end
    ? end.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
    : "";
  return endTime ? `${datePart} · ${startTime} – ${endTime}` : `${datePart} · ${startTime}`;
}

export function CalendarPanel({
  token,
  prefillTitle,
  prefillDay,
  prefillTime,
  onUnauthorized,
}: CalendarPanelProps) {
  const [calendars, setCalendars] = useState<CalendarInfo[]>([]);
  const [selectedCalId, setSelectedCalId] = useState("primary");
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Event form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [summary, setSummary] = useState(
    prefillTitle || (prefillDay ? "30-Min Strategy Session — Faizan Ali" : "")
  );
  const [date, setDate] = useState(() => computePrefillDate(prefillDay));
  const [startTime, setStartTime] = useState(() => computePrefillTime(prefillTime));
  const [endTime, setEndTime] = useState(() => addMinutes(computePrefillTime(prefillTime), 30));
  const [location, setLocation] = useState(prefillDay ? "Google Meet" : "");
  const [description, setDescription] = useState(
    prefillDay ? "1-on-1 paid media & creative strategy consultation." : ""
  );
  const [attendees, setAttendees] = useState("");

  // Confirm dialogs
  const [pendingSave, setPendingSave] = useState<EventPayload | null>(null);
  const [pendingDelete, setPendingDelete] = useState<CalendarEvent | null>(null);
  const [busy, setBusy] = useState(false);

  const loadCalendars = useCallback(async () => {
    try {
      const list = await listCalendars(token);
      setCalendars(list);
      const primary = list.find((c) => c.primary);
      if (primary) setSelectedCalId(primary.id);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
      }
    }
  }, [token, onUnauthorized]);

  const loadEvents = useCallback(
    async (calId = selectedCalId) => {
      setLoading(true);
      setError(null);
      try {
        const list = await listCalendarEvents(token, calId, 25);
        setEvents(list);
      } catch (err) {
        if (err instanceof WorkspaceApiError && err.status === 401) {
          onUnauthorized();
          return;
        }
        setError(err instanceof Error ? err.message : "Could not load calendar events.");
      } finally {
        setLoading(false);
      }
    },
    [token, selectedCalId, onUnauthorized]
  );

  useEffect(() => {
    void loadCalendars();
  }, [loadCalendars]);

  useEffect(() => {
    void loadEvents(selectedCalId);
  }, [selectedCalId, loadEvents]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!summary.trim() || !date || !startTime || !endTime) return;
    const startIso = new Date(`${date}T${startTime}:00`).toISOString();
    const endIso = new Date(`${date}T${endTime}:00`).toISOString();
    if (new Date(endIso) <= new Date(startIso)) {
      setError("End time must be after start time.");
      return;
    }
    const attendeeEmails = attendees
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.includes("@"));
    setPendingSave({
      summary: summary.trim(),
      description: description.trim() || undefined,
      location: location.trim() || undefined,
      startDateTime: startIso,
      endDateTime: endIso,
      attendeeEmails: attendeeEmails.length > 0 ? attendeeEmails : undefined,
    });
  };

  const confirmSave = async () => {
    if (!pendingSave) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (editingId) {
        await updateCalendarEvent(token, selectedCalId, editingId, pendingSave);
        setNotice(`Updated event "${pendingSave.summary}".`);
      } else {
        await createCalendarEvent(token, selectedCalId, pendingSave);
        setNotice(`Added "${pendingSave.summary}" to your Google Calendar.`);
      }
      setEditingId(null);
      setSummary("");
      setLocation("");
      setDescription("");
      setAttendees("");
      setPendingSave(null);
      await loadEvents(selectedCalId);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not save event.");
    } finally {
      setBusy(false);
    }
  };

  const startEdit = (ev: CalendarEvent) => {
    setEditingId(ev.id);
    setSummary(ev.summary || "");
    setLocation(ev.location || "");
    setDescription(ev.description || "");
    setAttendees((ev.attendees ?? []).map((a) => a.email).join(", "));
    if (ev.start?.dateTime) {
      const s = new Date(ev.start.dateTime);
      setDate(toLocalDateInput(s));
      setStartTime(
        `${String(s.getHours()).padStart(2, "0")}:${String(s.getMinutes()).padStart(2, "0")}`
      );
    }
    if (ev.end?.dateTime) {
      const en = new Date(ev.end.dateTime);
      setEndTime(
        `${String(en.getHours()).padStart(2, "0")}:${String(en.getMinutes()).padStart(2, "0")}`
      );
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await deleteCalendarEvent(token, selectedCalId, pendingDelete.id);
      setNotice(`Deleted "${pendingDelete.summary || "event"}" from Google Calendar.`);
      setPendingDelete(null);
      await loadEvents(selectedCalId);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not delete event.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Create / Edit form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 glass-card rounded-2xl p-5 space-y-3.5"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold uppercase text-sm tracking-wider text-brand-ink flex items-center gap-2">
            <CalendarPlus className="w-4 h-4 text-brand-accent" />
            {editingId ? "Edit Event" : "Schedule Event"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setSummary("");
                setLocation("");
                setDescription("");
                setAttendees("");
              }}
              className="text-xs font-semibold text-brand-muted hover:text-brand-ink inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              Cancel
            </button>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
            Event Title
          </label>
          <input
            required
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="e.g. 30-Min Strategy Session"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-3 sm:col-span-1 space-y-1">
            <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
              Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs text-brand-ink outline-none focus:border-brand-accent"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
              Start
            </label>
            <input
              type="time"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs text-brand-ink outline-none focus:border-brand-accent"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
              End
            </label>
            <input
              type="time"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs text-brand-ink outline-none focus:border-brand-accent"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
            Location / Meet Link
          </label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Google Meet or address"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
            Attendees (Optional, comma-separated emails)
          </label>
          <input
            value={attendees}
            onChange={(e) => setAttendees(e.target.value)}
            placeholder="client@brand.com"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted">
            Notes
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Agenda or campaign goals..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider"
        >
          {editingId ? "Save Changes →" : "Add to Google Calendar →"}
        </button>
      </form>

      {/* Upcoming events */}
      <div className="lg:col-span-7 space-y-4">
        <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-1 min-w-[180px]">
            <label className="text-[11px] font-display font-semibold uppercase tracking-wider text-brand-muted shrink-0">
              Calendar
            </label>
            <select
              value={selectedCalId}
              onChange={(e) => setSelectedCalId(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
            >
              {calendars.length === 0 ? (
                <option value="primary">Primary Calendar</option>
              ) : (
                calendars.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.summary}
                    {c.primary ? " (Primary)" : ""}
                  </option>
                ))
              )}
            </select>
          </div>
          <button
            type="button"
            onClick={() => void loadEvents(selectedCalId)}
            aria-label="Refresh calendar events"
            className="p-2 rounded-xl border border-slate-200 bg-white hover:border-brand-accent"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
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
              onClick={() => void loadEvents(selectedCalId)}
              className="font-semibold underline shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        <div className="space-y-3">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-card rounded-2xl p-5 h-24 animate-pulse bg-slate-100/70" />
            ))
          ) : events.length === 0 ? (
            <div className="glass-card rounded-2xl p-10 text-center space-y-1.5">
              <p className="font-display font-semibold text-base text-brand-ink">
                No upcoming events
              </p>
              <p className="text-sm text-brand-muted">
                Schedule a strategy call or meeting using the form on the left.
              </p>
            </div>
          ) : (
            events.map((ev) => (
              <div
                key={ev.id}
                className="glass-card rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <h3 className="font-display font-bold text-base text-brand-ink truncate">
                    {ev.summary || "(Untitled Event)"}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-brand-muted tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-accent" />
                      {formatEventTime(ev)}
                    </span>
                    {ev.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                        {ev.location}
                      </span>
                    )}
                    {ev.hangoutLink && (
                      <a
                        href={ev.hangoutLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-brand-accent hover:underline font-medium"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Join Meet
                      </a>
                    )}
                  </div>
                  {ev.description && (
                    <p className="text-xs text-brand-body line-clamp-2 pt-0.5">{ev.description}</p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {ev.htmlLink && (
                    <a
                      href={ev.htmlLink}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open in Google Calendar"
                      className="p-1.5 rounded-lg border border-slate-200 hover:border-brand-accent text-brand-body"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => startEdit(ev)}
                    aria-label="Edit event"
                    className="p-1.5 rounded-lg border border-slate-200 hover:border-brand-accent text-brand-body"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(ev)}
                    aria-label="Delete event"
                    className="p-1.5 rounded-lg border border-slate-200 hover:border-red-300 hover:bg-red-50 text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingSave)}
        title={editingId ? "Update calendar event?" : "Create calendar event?"}
        description={
          editingId
            ? `Update "${pendingSave?.summary ?? ""}" on your Google Calendar for ${date} (${startTime} – ${endTime})?`
            : `Add "${pendingSave?.summary ?? ""}" to your Google Calendar on ${date} (${startTime} – ${endTime})?`
        }
        confirmLabel={editingId ? "Save Update" : "Create Event"}
        busy={busy}
        onConfirm={() => void confirmSave()}
        onCancel={() => setPendingSave(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete calendar event?"
        description={`Delete "${pendingDelete?.summary || "Untitled Event"}" from your Google Calendar? This action cannot be undone.`}
        confirmLabel="Delete Event"
        tone="danger"
        busy={busy}
        onConfirm={() => void confirmDelete()}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
