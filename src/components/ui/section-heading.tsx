import { Reveal } from "./reveal";

/** Ruled report header: number and kicker on the rule, title below, optional note on the right. */
export function SectionHeading({
  index,
  kicker,
  title,
  aside,
  children,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="flex items-center justify-between gap-4 border-t border-ink pt-3">
        <p className="label !text-ink">
          <span className="text-accent-text">{index}</span> / {kicker}
        </p>
        {aside && <div className="label hidden sm:block">{aside}</div>}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-12">
        <h2 className="text-[2.4rem] leading-[0.95] font-semibold tracking-[-0.035em] text-ink sm:text-6xl md:col-span-8">
          {title}
        </h2>
        {children && (
          <div className="text-base leading-relaxed text-muted md:col-span-4 md:self-end md:text-[15px]">{children}</div>
        )}
      </div>
    </Reveal>
  );
}
