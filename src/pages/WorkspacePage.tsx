import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { Calendar, FileSpreadsheet, HardDrive, LogOut, Mail, Video } from "lucide-react";
import { clearAccessToken, googleSignIn, initAuth, logout } from "@/src/lib/googleAuth";
import { useSearchParams } from "@/src/lib/router";
import { GoogleSignInButton } from "@/src/components/GoogleSignInButton";
import { DrivePanel } from "@/src/components/workspace/DrivePanel";
import { SheetsPanel } from "@/src/components/workspace/SheetsPanel";
import { CalendarPanel } from "@/src/components/workspace/CalendarPanel";
import { MeetPanel } from "@/src/components/workspace/MeetPanel";
import { GmailPanel } from "@/src/components/workspace/GmailPanel";

type WorkspaceTab = "drive" | "sheets" | "calendar" | "meet" | "gmail";

export function WorkspacePage() {
  const params = useSearchParams();
  const initialTabParam = params.get("tab");
  const initialTab: WorkspaceTab =
    initialTabParam === "sheets" ||
    initialTabParam === "calendar" ||
    initialTabParam === "meet" ||
    initialTabParam === "gmail"
      ? initialTabParam
      : "drive";
  const prefillDay = params.get("day") || undefined;
  const prefillTime = params.get("time") || undefined;
  const prefillTitle = params.get("title") || undefined;

  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(initialTab);
  const [selectedSheetId, setSelectedSheetId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err) {
      console.error("Google sign-in error:", err);
      setAuthNotice("Sign-in was cancelled or blocked. Please allow pop-ups and try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleUnauthorized = () => {
    clearAccessToken();
    setToken(null);
    setNeedsAuth(true);
    setAuthNotice("Your Google session expired. Please sign in again to continue.");
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setNeedsAuth(true);
    setAuthNotice(null);
  };

  if (isCheckingAuth) {
    return (
      <main className="bg-intrax-grid min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-16">
        <div className="glass-card rounded-3xl p-8 text-center space-y-3 max-w-sm w-full">
          <div className="w-8 h-8 rounded-full border-2 border-brand-accent border-t-transparent animate-spin mx-auto" />
          <p className="text-sm text-brand-body">Checking Google connection...</p>
        </div>
      </main>
    );
  }

  if (needsAuth || !token) {
    return (
      <main className="bg-intrax-grid min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-4xl glass-card rounded-3xl p-6 sm:p-10 space-y-6 text-center shadow-xl">
          <div className="space-y-2.5">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Google Workspace Hub
            </p>
            <h1 className="font-display font-black uppercase text-2xl sm:text-4xl text-brand-ink leading-tight">
              Connect <span className="text-blue-gradient">Drive, Sheets, Calendar, Meet &amp; Gmail</span>
            </h1>
            <p className="text-sm sm:text-base text-brand-body max-w-xl mx-auto leading-relaxed">
              Sign in with your Google account to manage campaign files, update live spreadsheets,
              schedule calls, host Google Meet rooms, and handle client emails in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-left">
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-4 space-y-1.5">
              <HardDrive className="w-5 h-5 text-brand-accent" />
              <div className="font-display font-semibold text-sm text-brand-ink">Drive</div>
              <p className="text-xs text-brand-muted leading-snug">
                Search, upload, and organize campaign files.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-4 space-y-1.5">
              <FileSpreadsheet className="w-5 h-5 text-brand-accent" />
              <div className="font-display font-semibold text-sm text-brand-ink">Sheets</div>
              <p className="text-xs text-brand-muted leading-snug">
                Read tabs, append rows, and edit live cells.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-4 space-y-1.5">
              <Calendar className="w-5 h-5 text-brand-accent" />
              <div className="font-display font-semibold text-sm text-brand-ink">Calendar</div>
              <p className="text-xs text-brand-muted leading-snug">
                View, schedule, edit, or delete strategy calls.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-4 space-y-1.5">
              <Video className="w-5 h-5 text-brand-accent" />
              <div className="font-display font-semibold text-sm text-brand-ink">Meet</div>
              <p className="text-xs text-brand-muted leading-snug">
                Create rooms, settings, and past call records.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-4 space-y-1.5">
              <Mail className="w-5 h-5 text-brand-accent" />
              <div className="font-display font-semibold text-sm text-brand-ink">Gmail</div>
              <p className="text-xs text-brand-muted leading-snug">
                Read, search, compose, reply, and manage mail.
              </p>
            </div>
          </div>

          {authNotice && (
            <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800">
              {authNotice}
            </div>
          )}

          <div className="flex flex-col items-center gap-3 pt-1">
            <GoogleSignInButton onClick={() => void handleLogin()} disabled={isLoggingIn} />
            <p className="text-xs text-brand-muted">
              Every file upload, spreadsheet edit, calendar change, meeting action, and email asks
              for confirmation first.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-intrax-grid py-8 sm:py-12 min-h-[calc(100vh-140px)]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Google Workspace Hub
            </p>
            <h1 className="font-display font-black uppercase text-2xl sm:text-4xl text-brand-ink mt-1">
              Workspace <span className="text-blue-gradient">Command Hub</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 glass-card rounded-2xl px-3.5 py-2 self-start sm:self-auto">
            {user?.photoURL && (
              <img
                src={user.photoURL}
                alt={user.displayName || "Google user"}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover"
              />
            )}
            <div className="min-w-0">
              <div className="text-xs font-display font-semibold text-brand-ink truncate max-w-[160px]">
                {user?.displayName || "Connected Account"}
              </div>
              <div className="text-[11px] text-brand-muted truncate max-w-[160px]">
                {user?.email || ""}
              </div>
            </div>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="ml-1 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:border-red-300 hover:text-red-600 text-xs font-display font-semibold text-brand-body shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Service tabs */}
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200">
          {(
            [
              { id: "drive", label: "Google Drive", Icon: HardDrive },
              { id: "sheets", label: "Google Sheets", Icon: FileSpreadsheet },
              { id: "calendar", label: "Google Calendar", Icon: Calendar },
              { id: "meet", label: "Google Meet", Icon: Video },
              { id: "gmail", label: "Gmail", Icon: Mail },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
                activeTab === id
                  ? "bg-white text-brand-accent shadow-sm"
                  : "text-brand-body hover:text-brand-ink"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {activeTab === "drive" && (
          <DrivePanel
            token={token}
            onUnauthorized={handleUnauthorized}
            onOpenSheet={(sheetId) => {
              setSelectedSheetId(sheetId);
              setActiveTab("sheets");
            }}
          />
        )}

        {activeTab === "sheets" && (
          <SheetsPanel
            token={token}
            initialSpreadsheetId={selectedSheetId}
            onUnauthorized={handleUnauthorized}
          />
        )}

        {activeTab === "calendar" && (
          <CalendarPanel
            token={token}
            prefillTitle={prefillTitle}
            prefillDay={prefillDay}
            prefillTime={prefillTime}
            onUnauthorized={handleUnauthorized}
          />
        )}

        {activeTab === "meet" && (
          <MeetPanel token={token} onUnauthorized={handleUnauthorized} />
        )}

        {activeTab === "gmail" && (
          <GmailPanel token={token} onUnauthorized={handleUnauthorized} />
        )}
      </div>
    </main>
  );
}
