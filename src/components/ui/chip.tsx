/** Square mono tag for tech stacks. */
export function Chip({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-1 font-mono text-[11px] leading-none transition-colors ${
        active ? "border-accent bg-accent text-accent-ink" : "border-line-strong text-muted"
      }`}
    >
      {children}
    </span>
  );
}
