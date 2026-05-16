import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col items-start justify-center px-5 md:px-8">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span className="text-accent">ERR · 404</span>
      </span>
      <h1 className="mt-6 font-display text-[clamp(3rem,12vw,9rem)] font-bold uppercase leading-[0.9] tracking-tightest">
        Off-route<span className="text-accent">.</span>
      </h1>
      <p className="mt-6 max-w-[40ch] font-mono text-sm text-muted">
        That path isn't part of this site. Try one of the navigation links — or head back to the start.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-3 border border-ink bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-canvas transition-colors duration-200 hover:border-accent hover:bg-accent"
      >
        Return home <span>→</span>
      </Link>
    </div>
  );
}
