import { about } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function About() {
  return (
    <section id="about" className="bg-ink-2 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead num="03" title="Notes on me" />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div className="space-y-8">
            <Reveal
              as="p"
              className="max-w-[28ch] font-serif text-[clamp(1.4rem,2.2vw,1.9rem)] font-light italic leading-[1.3] tracking-tight text-paper"
            >
              {about.lede}
            </Reveal>
            <Reveal as="p" className="max-w-[60ch] leading-relaxed text-paper/70">
              {about.body}
            </Reveal>
          </div>

          <Reveal className="flex flex-col gap-5 border-t border-paper/20 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <dl className="flex flex-col gap-5">
              {about.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[110px_1fr] items-baseline gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {f.label}
                  </dt>
                  <dd className={f.italic ? "italic text-accent" : "text-paper"}>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
