import { Reveal } from "./reveal";

/** Numbered kicker, serif title and optional intro used at the top of every section. */
export function SectionHeading({
  index,
  kicker,
  title,
  children,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-dim">
        <span className="text-ember">{index}</span>
        <span className="h-px w-8 bg-line-strong" />
        {kicker}
      </p>
      <h2 className="max-w-3xl font-serif text-[2.6rem] leading-[1.02] tracking-tight text-ink sm:text-6xl">
        {title}
      </h2>
      {children && <div className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{children}</div>}
    </Reveal>
  );
}
