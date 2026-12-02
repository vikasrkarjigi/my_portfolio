import { person } from "@/content/profile";

export function Footer() {
  return (
    <footer className="pb-safe border-t border-ink">
      <div className="mx-auto grid max-w-7xl gap-2 px-4 pt-6 pb-4 font-mono text-[11px] text-dim sm:grid-cols-3 sm:px-6">
        <p>
          © {new Date().getFullYear()} {person.name}
        </p>
        <p className="sm:text-center">Set in Archivo and IBM Plex Mono</p>
        <p className="sm:text-right">Designed and built by me · End of report</p>
      </div>
    </footer>
  );
}
