import { site } from "../../data/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-2 px-5 py-6 font-mono text-[10px] uppercase tracking-[0.16em] text-muted md:grid-cols-3 md:px-8">
        <span>© {year} {site.name}</span>
        <span className="md:text-center">v2.0 · Built with care</span>
        <a
          href={`mailto:${site.email}`}
          className="md:text-right hover:text-accent transition-colors"
        >
          {site.email}
        </a>
      </div>
    </footer>
  );
}
