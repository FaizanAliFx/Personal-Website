import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  RotateCcw,
  Video,
} from "lucide-react";
import { useCms } from "@/src/lib/cmsStore";
import { Link } from "@/src/lib/router";

const WEEKDAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

const TIME_ZONES = [
  { value: "Asia/Karachi", label: "Asia/Karachi (PKT)" },
  { value: "Asia/Dubai", label: "Asia/Dubai (GST)" },
  { value: "Europe/London", label: "Europe/London (UK)" },
  { value: "America/New_York", label: "America/New_York (ET)" },
  { value: "America/Los_Angeles", label: "America/Los_Angeles (PT)" },
  { value: "America/Toronto", label: "America/Toronto (ET)" },
  { value: "Australia/Sydney", label: "Australia/Sydney (AET)" },
];

// Base consultation hours in PKT (UTC+5), Monday–Friday only
const BASE_PKT_HOURS = [9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20];

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function getNextWeekday(from: Date): Date {
  const next = startOfDay(from);
  const dow = next.getDay();
  if (dow === 6) next.setDate(next.getDate() + 2);
  else if (dow === 0) next.setDate(next.getDate() + 1);
  return next;
}

function toDateKey(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatSlotInZone(date: Date, pktHour: number, timeZone: string): string {
  // PKT is always UTC+5 (no DST)
  const utcMs = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), pktHour - 5, 0, 0);
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(utcMs));
}

export function MeetingScheduler() {
  const { profile } = useCms();

  const today = useMemo(() => startOfDay(new Date()), []);
  const initialSelected = useMemo(() => getNextWeekday(today), [today]);

  const [viewMonth, setViewMonth] = useState(
    () => new Date(initialSelected.getFullYear(), initialSelected.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState<Date>(initialSelected);
  const [timeZone, setTimeZone] = useState<string>("Asia/Karachi");
  const [selectedSlotHour, setSelectedSlotHour] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const monthTitle = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
      }).format(viewMonth),
    [viewMonth]
  );

  const fullSelectedLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(selectedDate),
    [selectedDate]
  );

  const shortSelectedLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }).format(selectedDate),
    [selectedDate]
  );

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(year, month, d));
    }
    return cells;
  }, [viewMonth]);

  const canGoPrevMonth =
    viewMonth.getFullYear() > today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() &&
      viewMonth.getMonth() > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const selectedTimeLabel = useMemo(() => {
    if (selectedSlotHour === null) return null;
    return formatSlotInZone(selectedDate, selectedSlotHour, timeZone);
  }, [selectedDate, selectedSlotHour, timeZone]);

  const timeSlots = useMemo(
    () =>
      BASE_PKT_HOURS.map((hour) => ({
        hour,
        label: formatSlotInZone(selectedDate, hour, timeZone),
      })),
    [selectedDate, timeZone]
  );

  const monthKey = `${viewMonth.getFullYear()}-${viewMonth.getMonth()}`;
  const selectedKey = toDateKey(selectedDate);

  const whatsappMessage = selectedTimeLabel
    ? `Hi ${profile.name}, I would like to book a 30-minute Growth Strategy Call on ${fullSelectedLabel} at ${selectedTimeLabel} (${timeZone}).`
    : "";

  return (
    <div className="max-w-[1080px] mx-auto rounded-[28px] sm:rounded-[34px] bg-[#EEF5FF]/85 p-2.5 sm:p-4 shadow-[0_20px_50px_-24px_rgba(8,108,232,0.22)]">
      <div className="bg-white rounded-[22px] sm:rounded-[26px] shadow-[0_12px_36px_-18px_rgba(15,23,42,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN — Call Details & Timezone */}
        <div className="lg:col-span-4 p-5 sm:p-7 flex flex-col justify-between gap-5 lg:border-r lg:border-slate-100">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-brand-accent">
                {profile.name} Paid Ads
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-[28px] text-brand-ink leading-[1.12] tracking-tight">
                30-Minute Growth Strategy Call
              </h2>
            </div>

            <div className="space-y-2.5 text-[13px] sm:text-sm text-brand-body font-medium">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand-accent shrink-0 mg-icon-bob" />
                <span>30 min</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Video
                  className="w-4 h-4 text-brand-accent shrink-0 mg-icon-bob"
                  style={{ animationDelay: "0.4s" }}
                />
                <span>Google Meet or WhatsApp Call</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Calendar
                  className="w-4 h-4 text-brand-accent shrink-0 mg-icon-bob"
                  style={{ animationDelay: "0.8s" }}
                />
                <span key={selectedKey} className="tc-fade-up text-brand-ink font-semibold">
                  {fullSelectedLabel}
                </span>
              </div>
            </div>

            <p className="text-[13px] text-brand-muted leading-relaxed">
              We&apos;ll audit your funnel, ad performance, and store conversion flow—and map out
              clear steps to scale profitably.
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <div>
              <label
                htmlFor="meeting-timezone"
                className="flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted mb-1.5"
              >
                <Globe className="w-3.5 h-3.5 text-brand-accent" />
                Time Zone
              </label>
              <div className="relative">
                <select
                  id="meeting-timezone"
                  value={timeZone}
                  onChange={(e) => {
                    setTimeZone(e.target.value);
                    setConfirmed(false);
                  }}
                  className="w-full appearance-none rounded-xl bg-white border border-slate-200 hover:border-brand-accent/60 focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/15 px-3.5 py-2.5 pr-9 text-[13px] font-medium text-brand-ink transition-all cursor-pointer"
                >
                  {TIME_ZONES.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-brand-muted pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <p className="text-[11px] sm:text-xs text-brand-muted">
              Calendar host:{" "}
              <span className="font-semibold text-brand-ink break-all">{profile.email}</span>
            </p>
          </div>
        </div>

        {/* MIDDLE COLUMN — Interactive Mon–Fri Calendar */}
        <div className="lg:col-span-5 p-5 sm:p-7 border-t lg:border-t-0 lg:border-r border-slate-100 flex flex-col justify-between">
          <div>
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-5">
              <h3
                key={monthKey}
                className="font-display font-bold text-base sm:text-lg text-brand-ink tc-fade-up"
              >
                {monthTitle}
              </h3>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  disabled={!canGoPrevMonth}
                  aria-label="Previous month"
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                    canGoPrevMonth
                      ? "bg-[#F4F8FF] text-brand-ink hover:bg-brand-accent hover:text-white hover:scale-105 active:scale-95"
                      : "bg-slate-50 text-slate-300 cursor-not-allowed"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  className="w-8 h-8 rounded-full bg-[#F4F8FF] text-brand-ink hover:bg-brand-accent hover:text-white hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {WEEKDAYS.map((day, idx) => {
                const isWeekend = idx === 0 || idx === 6;
                return (
                  <div
                    key={day}
                    className={`text-center font-display text-[11px] font-bold tracking-wider py-1 ${
                      isWeekend ? "text-slate-300" : "text-brand-muted"
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            {/* Date Grid */}
            <div key={monthKey} className="grid grid-cols-7 gap-1 sm:gap-1.5 tc-fade-up">
              {calendarCells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} className="h-10 sm:h-11" />;
                }

                const dow = cell.getDay();
                const isWeekend = dow === 0 || dow === 6;
                const isPast = cell.getTime() < today.getTime();
                const disabled = isWeekend || isPast;
                const selected = isSameDay(cell, selectedDate);
                const isToday = isSameDay(cell, today);

                return (
                  <button
                    key={toDateKey(cell)}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      setSelectedDate(cell);
                      setSelectedSlotHour(null);
                      setConfirmed(false);
                    }}
                    className={`relative h-10 sm:h-11 w-full rounded-xl sm:rounded-2xl font-display text-[13px] sm:text-sm transition-all duration-200 flex items-center justify-center ${
                      selected
                        ? "bg-brand-accent text-white font-bold shadow-[0_10px_22px_-6px_rgba(8,108,232,0.55)] scale-[1.06] z-10"
                        : disabled
                        ? "text-slate-300 font-medium cursor-not-allowed"
                        : "text-brand-ink font-semibold hover:bg-[#EDF4FF] hover:text-brand-accent hover:scale-105 active:scale-95"
                    }`}
                  >
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-xl sm:rounded-2xl border border-brand-accent/70 tc-ping-ring pointer-events-none"
                      />
                    )}
                    <span className="relative">{cell.getDate()}</span>
                    {isToday && !selected && (
                      <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-brand-accent" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-brand-muted">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-70 tc-ping-ring" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent" />
            </span>
            <span>Available Monday–Friday. Select a date to pick your 30-minute slot.</span>
          </div>
        </div>

        {/* RIGHT COLUMN — Time Slots & Confirm */}
        <div className="lg:col-span-3 p-5 sm:p-6 border-t lg:border-t-0 border-slate-100 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h3
              key={selectedKey}
              className="font-display font-bold text-base text-brand-ink tc-fade-up"
            >
              {shortSelectedLabel}
            </h3>

            {confirmed && selectedTimeLabel ? (
              <div className="tc-fade-up rounded-2xl bg-[#F2F7FF] p-4 space-y-3 text-center">
                <div className="w-11 h-11 rounded-full bg-brand-accent text-white flex items-center justify-center mx-auto shadow-[0_10px_20px_-6px_rgba(8,108,232,0.5)]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-0.5">
                  <p className="font-display font-bold text-sm text-brand-ink">
                    Slot Reserved!
                  </p>
                  <p className="text-xs text-brand-body">
                    {shortSelectedLabel} · {selectedTimeLabel}
                  </p>
                </div>
                <div className="flex flex-col gap-2 pt-1">
                  <a
                    href={`${profile.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-3 rounded-xl bg-brand-accent text-white font-display text-xs font-bold uppercase tracking-wider hover:bg-[#0656BD] transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-1.5 shadow-[0_8px_18px_-8px_rgba(8,108,232,0.5)]"
                  >
                    Confirm on WhatsApp ↗
                  </a>
                  <Link
                    href={`/workspace?tab=calendar&day=${encodeURIComponent(
                      shortSelectedLabel
                    )}&time=${encodeURIComponent(selectedTimeLabel)}`}
                    className="w-full py-2 px-3 rounded-xl bg-white text-brand-accent font-display text-xs font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-1"
                  >
                    Add to Calendar →
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmed(false);
                      setSelectedSlotHour(null);
                    }}
                    className="inline-flex items-center justify-center gap-1 text-[11px] font-display font-semibold text-brand-muted hover:text-brand-ink pt-0.5"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Change time
                  </button>
                </div>
              </div>
            ) : (
              <div
                key={`${selectedKey}-${timeZone}`}
                className="booking-scroll max-h-[280px] lg:max-h-[305px] overflow-y-auto pr-2 space-y-2 tc-fade-up"
              >
                {timeSlots.map((slot) => {
                  const isActive = selectedSlotHour === slot.hour;
                  return (
                    <button
                      key={slot.hour}
                      type="button"
                      onClick={() => {
                        setSelectedSlotHour(slot.hour);
                        setConfirmed(false);
                      }}
                      className={`w-full py-2.5 px-3 rounded-xl font-display text-[13px] font-bold transition-all duration-200 flex items-center justify-center gap-1.5 active:scale-95 ${
                        isActive
                          ? "bg-brand-accent text-white shadow-[0_10px_20px_-8px_rgba(8,108,232,0.58)] scale-[1.02]"
                          : "bg-[#EEF5FF] text-brand-accent hover:bg-[#DCEBFF] hover:translate-x-0.5"
                      }`}
                    >
                      {isActive && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      <span>{slot.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {!confirmed && (
            <button
              type="button"
              disabled={selectedSlotHour === null}
              onClick={() => setConfirmed(true)}
              className={`w-full py-3 px-3 rounded-xl font-display text-xs font-extrabold uppercase tracking-wider transition-all duration-250 flex items-center justify-center gap-1.5 ${
                selectedSlotHour === null
                  ? "bg-slate-200/80 text-slate-400 cursor-not-allowed"
                  : "bg-brand-accent text-white hover:bg-[#0656BD] hover:-translate-y-0.5 active:scale-95 shadow-[0_12px_24px_-8px_rgba(8,108,232,0.55)]"
              }`}
            >
              {selectedSlotHour === null ? (
                "Select a Time Slot"
              ) : (
                <>
                  <span>Confirm {selectedTimeLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
