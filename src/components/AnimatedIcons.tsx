export function SpinIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" className={className} aria-hidden="true">
      <g className="mg-spin" style={{ transformOrigin: "128px 128px" }}>
        <circle cx="128" cy="128" r="88" fill="#086CE8" opacity="0.14" />
        <path
          d="M128 24v28M128 204v28M24 128h28M204 128h28M54.5 54.5l19.8 19.8M181.7 181.7l19.8 19.8M201.5 54.5l-19.8 19.8M74.3 181.7l-19.8 19.8"
          stroke="#086CE8"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="128" cy="128" r="52" fill="#EFF6FF" stroke="#0F172A" strokeWidth="16" />
      </g>
      <circle cx="128" cy="128" r="22" fill="#086CE8" />
      <circle cx="122" cy="122" r="7" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

export function PulseTargetIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" className={className} aria-hidden="true">
      <circle cx="128" cy="128" r="96" fill="#086CE8" opacity="0.13" />
      <circle
        cx="128"
        cy="128"
        r="92"
        stroke="#0B8FF3"
        strokeWidth="14"
        strokeDasharray="28 20"
        strokeLinecap="round"
        className="mg-pulse-ring"
        style={{ transformOrigin: "128px 128px" }}
      />
      <circle cx="128" cy="128" r="58" fill="#EFF6FF" stroke="#0F172A" strokeWidth="16" />
      <circle cx="128" cy="128" r="24" fill="#086CE8" />
      <path
        d="M156 100L214 42M214 42h-36M214 42v36"
        stroke="#086CE8"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BarsIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" className={className} aria-hidden="true">
      <rect x="28" y="36" width="200" height="184" rx="28" fill="#086CE8" opacity="0.1" />
      <rect x="44" y="132" width="38" height="80" rx="12" fill="#0F172A" className="mg-bar-1" />
      <rect x="109" y="88" width="38" height="124" rx="12" fill="#086CE8" className="mg-bar-2" />
      <rect x="174" y="48" width="38" height="164" rx="12" fill="#0B8FF3" className="mg-bar-3" />
      <path
        d="M30 216h196"
        stroke="#0F172A"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M48 104l54-38 42 22 60-46"
        stroke="#086CE8"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function RocketIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" className={className} aria-hidden="true">
      <g className="mg-rocket" style={{ transformOrigin: "128px 128px" }}>
        <circle cx="144" cy="112" r="76" fill="#086CE8" opacity="0.12" />
        <path
          d="M158 34c36 0 64 10 64 64-24 34-58 60-92 76L82 126c16-34 42-68 76-92Z"
          fill="#EFF6FF"
          stroke="#0F172A"
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <path
          d="M180 39c25 4 41 18 42 46l-40-40-2-6Z"
          fill="#086CE8"
        />
        <circle cx="154" cy="102" r="20" fill="#086CE8" opacity="0.2" stroke="#086CE8" strokeWidth="14" />
        <path
          d="M84 128l-36 10 26 26-18 36 36-18 26 26 10-36"
          fill="#0B8FF3"
          opacity="0.22"
          stroke="#086CE8"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function ShieldIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" className={`${className} mg-shield`} aria-hidden="true">
      <path
        d="M128 24l86 34v58c0 56-36 98-86 116-50-18-86-60-86-116V58l86-34Z"
        fill="#086CE8"
        opacity="0.14"
      />
      <path
        d="M128 32l78 30v54c0 51-32 89-78 106-46-17-78-55-78-106V62l78-30Z"
        fill="#EFF6FF"
        stroke="#0F172A"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <path
        d="M90 128l26 26 52-56"
        stroke="#086CE8"
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mg-check-draw"
      />
    </svg>
  );
}

export function LivePingDot({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex w-2.5 h-2.5 shrink-0 ${className}`} aria-hidden="true">
      <span className="absolute inset-0 rounded-full bg-brand-accent tc-ping-ring" />
      <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-brand-accent" />
    </span>
  );
}

export function CurvedAnnotationArrow({ className = "w-14 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 60"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M84 8C64 6 34 16 14 48M14 48l3-19M14 48l19-4"
        stroke="#086CE8"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
