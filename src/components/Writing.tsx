import { essays } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Writing() {
  return (
    <section id="writing" className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
      <SectionHead num="02" title="Writing" />

      <ul className="list-none">
        {essays.map((e, i) => (
          <Reveal as="li" key={e.title}>
            <a
              href={e.href ?? "#"}
              className={`group grid grid-cols-[90px_1fr_auto] md:grid-cols-[120px_1fr_auto] items-baseline gap-4 md:gap-8 border-t border-paper/10 py-5 transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:pl-4 hover:text-accent ${i === essays.length - 1 ? "border-b" : ""}`}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {e.date}
              </span>
              <span className="text-[clamp(1.1rem,1.8vw,1.5rem)] font-light tracking-tight group-hover:italic">
                {e.title}
              </span>
              <span className="font-mono text-[11px] text-muted">{e.duration}</span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
