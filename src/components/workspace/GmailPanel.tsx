import { type FormEvent, useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Mail,
  RefreshCw,
  Reply,
  Search,
  Send,
  Trash2,
  X,
} from "lucide-react";
import {
  WorkspaceApiError,
  getGmailMessage,
  listGmailMessages,
  markGmailRead,
  sendGmailMessage,
  trashGmailMessage,
  type GmailSummary,
} from "@/src/lib/workspaceApi";
import { ConfirmDialog } from "@/src/components/ConfirmDialog";

interface GmailPanelProps {
  token: string;
  onUnauthorized: () => void;
}

const LABEL_FILTERS = [
  { id: "INBOX", label: "Inbox" },
  { id: "SENT", label: "Sent" },
  { id: "STARRED", label: "Starred" },
  { id: "ALL", label: "All Mail" },
];

export function GmailPanel({ token, onUnauthorized }: GmailPanelProps) {
  const [labelFilter, setLabelFilter] = useState("INBOX");
  const [searchQuery, setSearchQuery] = useState("");
  const [messages, setMessages] = useState<GmailSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [selected, setSelected] = useState<GmailSummary | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Compose / reply modal state
  const [composeOpen, setComposeOpen] = useState(false);
  const [toEmail, setToEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [replyThreadId, setReplyThreadId] = useState<string | undefined>(undefined);

  // Confirm modal state
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    tone: "primary" | "danger";
    action: () => Promise<void>;
  } | null>(null);
  const [confirmBusy, setConfirmBusy] = useState(false);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await listGmailMessages(token, {
        query: searchQuery,
        labelId: labelFilter,
        maxResults: 15,
      });
      setMessages(list);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not load Gmail messages.");
    } finally {
      setLoading(false);
    }
  }, [token, searchQuery, labelFilter, onUnauthorized]);

  useEffect(() => {
    void fetchMessages();
  }, [fetchMessages]);

  const handleOpenMessage = async (msg: GmailSummary) => {
    setDetailLoading(true);
    setError(null);
    try {
      const full = await getGmailMessage(token, msg.id);
      setSelected(full);
      if (full.unread) {
        await markGmailRead(token, msg.id);
        setMessages((prev) =>
          prev.map((item) => (item.id === msg.id ? { ...item, unread: false } : item))
        );
        setSelected({ ...full, unread: false });
      }
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : "Could not open message.");
    } finally {
      setDetailLoading(false);
    }
  };

  const openCompose = (replyTo?: GmailSummary) => {
    if (replyTo) {
      const match = replyTo.from.match(/<([^>]+)>/);
      setToEmail(match ? match[1] : replyTo.from);
      setSubject(replyTo.subject.startsWith("Re:") ? replyTo.subject : `Re: ${replyTo.subject}`);
      setBody("");
      setReplyThreadId(replyTo.threadId);
    } else {
      setToEmail("");
      setSubject("");
      setBody("");
      setReplyThreadId(undefined);
    }
    setComposeOpen(true);
    setNotice(null);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    void fetchMessages();
  };

  const handleSendSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!toEmail.trim() || !subject.trim() || !body.trim()) return;
    setConfirmState({
      open: true,
      title: "Send this email via Gmail?",
      description: `Send "${subject.trim()}" to ${toEmail.trim()} from your connected Gmail account.`,
      confirmLabel: "Send Email",
      tone: "primary",
      action: async () => {
        await sendGmailMessage(token, {
          to: toEmail,
          subject,
          body,
          threadId: replyThreadId,
        });
        setComposeOpen(false);
        setNotice(`Email sent to ${toEmail.trim()}.`);
        void fetchMessages();
      },
    });
  };

  const handleTrashRequest = (msg: GmailSummary) => {
    setConfirmState({
      open: true,
      title: "Move email to Trash?",
      description: `Move "${msg.subject}" from ${msg.from} to Gmail Trash.`,
      confirmLabel: "Move to Trash",
      tone: "danger",
      action: async () => {
        await trashGmailMessage(token, msg.id);
        if (selected?.id === msg.id) setSelected(null);
        setMessages((prev) => prev.filter((item) => item.id !== msg.id));
        setNotice("Message moved to Trash.");
      },
    });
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
      setError(err instanceof Error ? err.message : "Gmail action failed.");
      setConfirmState(null);
    } finally {
      setConfirmBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="glass-card rounded-3xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {LABEL_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setLabelFilter(f.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-display font-semibold uppercase tracking-wider transition-all ${
                labelFilter === f.id
                  ? "bg-brand-accent text-white shadow-sm"
                  : "bg-slate-100 text-brand-body hover:text-brand-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 flex-1">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mail..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
            </div>
            <button
              type="button"
              onClick={() => void fetchMessages()}
              disabled={loading}
              aria-label="Refresh Gmail"
              className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-brand-accent text-brand-ink disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </form>

          <button
            type="button"
            onClick={() => openCompose()}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full btn-personal-primary font-display text-xs font-semibold uppercase tracking-wider shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            Compose
          </button>
        </div>
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-medium text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {notice}
        </div>
      )}

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700 flex items-center justify-between gap-3">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void fetchMessages()}
            className="px-3 py-1 rounded-full bg-white border border-red-200 font-display font-semibold hover:bg-red-100 shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {/* Split view: list + reading pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 glass-card rounded-3xl overflow-hidden">
          {loading ? (
            <div className="p-4 space-y-2.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-16 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="p-10 text-center space-y-1.5">
              <Mail className="w-6 h-6 text-brand-muted mx-auto" />
              <p className="font-display font-semibold text-sm text-brand-ink">
                No emails found
              </p>
              <p className="text-xs text-brand-muted">
                Try another filter or search keyword to view messages from your Gmail account.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200/80 max-h-[560px] overflow-y-auto">
              {messages.map((msg) => {
                const isSelected = selected?.id === msg.id;
                return (
                  <li key={msg.id}>
                    <button
                      type="button"
                      onClick={() => void handleOpenMessage(msg)}
                      className={`w-full text-left p-4 transition-colors hover:bg-blue-50/40 ${
                        isSelected ? "bg-blue-50/80" : "bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`text-xs truncate ${
                            msg.unread
                              ? "font-display font-bold text-brand-ink"
                              : "font-medium text-brand-body"
                          }`}
                        >
                          {msg.from}
                        </span>
                        {msg.unread && (
                          <span className="w-2 h-2 rounded-full bg-brand-accent shrink-0 mt-1" />
                        )}
                      </div>
                      <p
                        className={`text-sm truncate mt-0.5 ${
                          msg.unread
                            ? "font-display font-semibold text-brand-ink"
                            : "text-brand-ink/85"
                        }`}
                      >
                        {msg.subject}
                      </p>
                      <p className="text-xs text-brand-muted truncate mt-0.5">{msg.snippet}</p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="lg:col-span-7 glass-card rounded-3xl p-5 sm:p-6 min-h-[320px]">
          {detailLoading ? (
            <div className="space-y-3 py-4">
              <div className="h-6 w-2/3 rounded-lg bg-slate-100 animate-pulse" />
              <div className="h-4 w-1/3 rounded-lg bg-slate-100 animate-pulse" />
              <div className="h-40 rounded-2xl bg-slate-100 animate-pulse" />
            </div>
          ) : !selected ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center gap-2">
              <Mail className="w-8 h-8 text-brand-accent/60" />
              <p className="font-display font-semibold text-sm text-brand-ink">
                Select an email to read
              </p>
              <p className="text-xs text-brand-muted max-w-xs">
                Click any message on the left to view full text, reply, or move it to Trash.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="pb-4 border-b border-slate-200 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <h3 className="font-display font-bold text-lg text-brand-ink leading-snug">
                    {selected.subject}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openCompose(selected)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-accent text-white hover:bg-blue-700 text-xs font-display font-semibold"
                    >
                      <Reply className="w-3.5 h-3.5" />
                      Reply
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTrashRequest(selected)}
                      aria-label="Move to Trash"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-display font-semibold text-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Trash
                    </button>
                  </div>
                </div>
                <div className="text-xs text-brand-muted space-y-0.5">
                  <p>
                    <strong className="text-brand-ink">From:</strong> {selected.from}
                  </p>
                  {selected.to && (
                    <p>
                      <strong className="text-brand-ink">To:</strong> {selected.to}
                    </p>
                  )}
                  {selected.date && (
                    <p>
                      <strong className="text-brand-ink">Date:</strong> {selected.date}
                    </p>
                  )}
                </div>
              </div>

              <div className="text-sm text-brand-body whitespace-pre-wrap leading-relaxed break-words max-h-[380px] overflow-y-auto">
                {selected.bodyText || "(Empty message body)"}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compose Modal */}
      {composeOpen && (
        <div
          className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setComposeOpen(false)}
        >
          <form
            onSubmit={handleSendSubmit}
            onClick={(e) => e.stopPropagation()}
            className="tc-modal-open w-full max-w-lg bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-lg text-brand-ink">
                {replyThreadId ? "Reply via Gmail" : "New Gmail Message"}
              </h3>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                aria-label="Close composer"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
              To
              <input
                required
                type="email"
                value={toEmail}
                onChange={(e) => setToEmail(e.target.value)}
                placeholder="client@brand.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
            </label>

            <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
              Subject
              <input
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Campaign Strategy Update"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
            </label>

            <label className="block space-y-1 text-xs font-display font-semibold text-brand-ink">
              Message
              <textarea
                required
                rows={5}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your email message..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-ink outline-none focus:border-brand-accent"
              />
            </label>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                className="px-4 py-2.5 rounded-full border border-slate-200 text-xs font-display font-semibold uppercase tracking-wider text-brand-body"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full btn-personal-primary text-xs font-display font-semibold uppercase tracking-wider"
              >
                <Send className="w-3.5 h-3.5" />
                Review &amp; Send
              </button>
            </div>
          </form>
        </div>
      )}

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
