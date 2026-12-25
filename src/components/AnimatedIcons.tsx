export function SpinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <g className="mg-spin">
        <path
          d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"
          stroke="#086CE8"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="4.8" stroke="#0F172A" strokeWidth="1.75" fill="#EFF6FF" />
      </g>
      <circle cx="12" cy="12" r="1.8" fill="#086CE8" />
    </svg>
  );
}

export function PulseTargetIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke="#00A3FF"
        strokeWidth="1.5"
        strokeDasharray="3 2"
        className="mg-pulse-ring"
      />
      <circle cx="12" cy="12" r="5.2" stroke="#0F172A" strokeWidth="1.75" fill="#EFF6FF" />
      <circle cx="12" cy="12" r="2" fill="#086CE8" />
    </svg>
  );
}

export function BarsIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="12" width="3.2" height="8" rx="1" fill="#0F172A" className="mg-bar-1" />
      <rect x="10.4" y="8" width="3.2" height="12" rx="1" fill="#086CE8" className="mg-bar-2" />
      <rect x="16.8" y="4" width="3.2" height="16" rx="1" fill="#00A3FF" className="mg-bar-3" />
      <path d="M3 21h18" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function RocketIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <g className="mg-rocket">
        <path
          d="M14.5 3.5c3.2 0 6 .8 6 6-2.2 3-5.2 5.4-8.2 6.8l-4.6-4.6c1.4-3 3.8-6 6.8-8.2Z"
          fill="#EFF6FF"
          stroke="#0F172A"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="14.8" cy="9.2" r="1.4" fill="#086CE8" />
        <path
          d="M7.5 12.2l-3 .8 2.2 2.2-1.4 3 3-1.4 2.2 2.2.8-3"
          stroke="#086CE8"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function ShieldIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} mg-shield`} aria-hidden="true">
      <path
        d="M12 3l7.5 3v5.2c0 4.9-3.2 8.6-7.5 9.8-4.3-1.2-7.5-4.9-7.5-9.8V6L12 3Z"
        fill="#EFF6FF"
        stroke="#0F172A"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 12.2l2.2 2.2 4.4-4.8"
        stroke="#086CE8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mg-check-draw"
      />
    </svg>
  );
}
