import { projects } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
      <SectionHead num="01" title="Selected work" />

      <ol className="list-none">
        {projects.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            className={`group grid cursor-pointer grid-cols-[60px_1fr_24px] md:grid-cols-[90px_1fr_40px] items-start gap-5 md:gap-10 border-t border-paper/10 py-8 transition-[padding] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:md:pl-5 ${i === projects.length - 1 ? "border-b" : ""}`}
          >
            <span className="pt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {p.year}
            </span>
            <div>
              <h3 className="mb-3 text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-[1.05] tracking-tight transition-colors duration-300 group-hover:italic group-hover:text-accent">
                {p.title}
              </h3>
              <p className="mb-4 max-w-[60ch] text-paper/70">{p.description}</p>
              <ul className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-paper/20 px-3 py-1.5 text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <span className="pt-1 text-2xl text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent">
              ↗
            </span>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
