import { Link } from "react-router-dom";
import { highlights, pageMeta, site } from "../data/content";
import { RulerBar } from "../components/atoms/RulerBar";
import { Eyebrow } from "../components/atoms/Eyebrow";
import { pad2 } from "../utils/format";

const QUICK_JUMP = [
  { to: "/experience", n: "02", label: "Experience" },
  { to: "/projects",   n: "03", label: "Projects" },
  { to: "/about",      n: "04", label: "About" },
  { to: "/contact",    n: "05", label: "Contact" },
];

export function Home() {
  const meta = pageMeta["/"];

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8">
      <div className="flex items-center justify-between border-b border-line py-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">{meta.index}</span>
          <span className="mx-3 text-line">—</span>
          {meta.title.toUpperCase()}
        </span>
        <RulerBar className="hidden md:flex w-44" />
      </div>

      <section className="grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h1 className="font-display text-[clamp(2.8rem,9vw,6.5rem)] font-semibold uppercase leading-[0.95] tracking-tight">
            <span className="block">Irwin Ding<span className="text-accent">.</span></span>
          </h1>

          <p className="mt-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            <span className="block h-px w-6 bg-accent" />
            {site.roleLine}
          </p>

          <p className="mt-8 max-w-[55ch] text-base leading-relaxed text-ink/85 md:text-lg">
            {site.homeIntro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/experience"
              className="group inline-flex items-center gap-3 border border-ink bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-canvas transition-colors duration-200 hover:bg-accent hover:border-accent"
            >
              View experience
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 border border-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              See projects
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        <aside className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <Eyebrow>Selected metrics</Eyebrow>
          <dl className="mt-5 space-y-6">
            {highlights.map((h, i) => (
              <div key={h.title} className="border-l-2 border-accent pl-4">
                <dt className="font-display text-3xl font-semibold leading-none tracking-tight md:text-4xl">
                  {h.title}
                </dt>
                <dd className="mt-2 max-w-[34ch] font-mono text-xs leading-relaxed text-muted">
                  <span className="text-ink/50">{pad2(i + 1)} · </span>
                  {h.body}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="border-t border-line">
        <ul className="grid grid-cols-1 divide-y divide-line md:grid-cols-4 md:divide-x md:divide-y-0">
          {QUICK_JUMP.map((it) => (
            <li key={it.to}>
              <Link
                to={it.to}
                className="group flex items-center justify-between px-2 py-6 transition-colors duration-200 md:px-5 hover:text-accent"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted group-hover:text-accent">
                    {it.n}
                  </span>
                  <span className="font-display text-lg font-semibold uppercase tracking-tight md:text-xl">
                    {it.label}
                  </span>
                </span>
                <span className="font-mono text-base transition-transform duration-200 group-hover:translate-x-2">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
