export function PressureMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M5 32V8h15c7 0 11 4 11 10s-4 10-11 10h-7v4H5Z" fill="currentColor" />
      <path d="M13 14v8h7c2.5 0 4-1.3 4-4s-1.5-4-4-4h-7Z" fill="var(--bg)" />
      <path d="M28 29h5v5h-5z" fill="var(--amber)" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand${compact ? " brand-compact" : ""}`}>
      <PressureMark size={compact ? 29 : 35} />
      <span>pressure</span>
    </span>
  );
}
