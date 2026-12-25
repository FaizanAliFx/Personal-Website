export function MediaGuard({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onDragStart={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      className="media-guard absolute inset-0 z-10 select-none overflow-hidden flex items-center justify-center"
    >
      <span
        className={`font-display font-bold uppercase tracking-[0.22em] text-slate-900/[0.13] -rotate-12 whitespace-nowrap pointer-events-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.45)] ${
          compact ? "text-[11px] sm:text-xs" : "text-sm sm:text-lg"
        }`}
      >
        FAIZAN ALI • @FAIZANALIFX
      </span>
      <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-slate-950/55 backdrop-blur-sm text-white/90 text-[9px] font-display font-semibold tracking-wider uppercase pointer-events-none">
        © Faizan Ali
      </span>
    </div>
  );
}
