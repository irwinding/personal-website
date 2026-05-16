import { site, socials } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-5 py-24 pb-36 md:px-8 md:py-32 md:pb-44">
      <SectionHead num="04" title="Get in touch" />

      <div className="flex flex-col gap-8">
        <Reveal
          as="p"
          className="max-w-[26ch] font-serif italic text-[clamp(1.4rem,2.4vw,2rem)] text-paper/75"
        >
          For correspondence, collaborations, or quiet questions —
        </Reveal>

        <Reveal>
          <a
            href={`mailto:${site.email}`}
            className="group relative inline-block w-max text-[clamp(2.4rem,7vw,5.5rem)] font-light leading-none tracking-tightest transition-colors duration-300 hover:text-accent"
          >
            {site.email}
            <span className="pointer-events-none absolute inset-x-0 bottom-[0.08em] block h-0.5 origin-left scale-x-[0.3] bg-accent transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-x-100" />
          </a>
        </Reveal>

        <Reveal>
          <ul className="mt-6 flex flex-wrap gap-8 font-mono text-[11px] uppercase tracking-[0.12em]">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="inline-flex items-center gap-1.5 border-b border-paper/25 pb-1 transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  {s.label} <span>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
