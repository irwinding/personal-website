import { site } from "../data/content";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between px-5 pt-36 pb-16 md:px-8 md:pt-40 md:pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_10%,rgba(217,79,30,0.18),transparent_70%),radial-gradient(ellipse_50%_50%_at_10%_90%,rgba(217,79,30,0.08),transparent_70%)]"
      />

      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>
          <span className="text-accent">✦</span>&nbsp;&nbsp;Index — No. 001
        </span>
        <span>
          Est. MMXXVI&nbsp;&nbsp;<span className="text-accent">✦</span>
        </span>
      </div>

      <h1 className="relative z-10 mt-8 max-w-[14ch] font-serif text-[clamp(3.4rem,11vw,11rem)] font-light leading-[0.92] tracking-tightest">
        {site.tagline.lines.map((line, i) => (
          <Reveal
            as="span"
            key={i}
            delay={i * 120}
            className={`block ${line.italic ? "italic pl-[1.2em] md:pl-[2.2em] font-extralight" : ""}`}
          >
            {line.accentWord ? (
              <>
                {line.text.split(line.accentWord)[0]}
                <em className="not-italic text-accent">{line.accentWord}</em>
                {line.text.split(line.accentWord)[1]}
              </>
            ) : (
              line.text
            )}
          </Reveal>
        ))}
      </h1>

      <div className="relative z-10 mt-auto grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-6 md:gap-12 border-t border-paper/10 pt-12">
        <Reveal as="p" className="max-w-[52ch] text-[1.05rem] leading-relaxed text-paper/75">
          I'm <strong className="font-normal text-paper">{site.name}</strong> — {site.intro}
        </Reveal>
        <Reveal>
          <a
            href="#work"
            className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-paper px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5 hover:bg-paper hover:text-ink"
          >
            <span>Begin reading</span>
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
