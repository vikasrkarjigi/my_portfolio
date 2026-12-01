/** Small mono pill for tech stacks and tags. */
export function Chip({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none transition-colors ${
        active ? "border-ember/40 bg-ember-soft text-ember" : "border-line text-muted"
      }`}
    >
      {children}
    </span>
  );
}
