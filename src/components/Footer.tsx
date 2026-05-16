import { site } from "../data/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="grid grid-cols-1 gap-1 border-t border-paper/10 px-5 py-6 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted md:grid-cols-3 md:px-8 md:text-left">
      <span>© {year} {site.name}</span>
      <span className="font-serif text-xs normal-case italic tracking-normal md:text-center">
        Set in Fraunces &amp; JetBrains Mono
      </span>
      <span className="md:text-right">Hand-built · No tracking</span>
    </footer>
  );
}
