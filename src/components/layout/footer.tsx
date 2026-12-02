import { person } from "@/content/profile";

export function Footer() {
  return (
    <footer className="pb-safe border-t border-line px-4 pt-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 pb-4 font-mono text-[11px] text-dim sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {person.name}</p>
        <p>Designed and built by me · Chicago → San Francisco</p>
      </div>
    </footer>
  );
}
