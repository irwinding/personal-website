import { education, pageMeta, site, skills } from "../data/content";
import { PageHeader } from "../components/molecules/PageHeader";
import { NextLink } from "../components/molecules/NextLink";
import { Eyebrow } from "../components/atoms/Eyebrow";

const FACTS: [string, string][] = [
  ["Name", site.name],
  ["Role", "Software Engineer"],
  ["Org", "CSIT"],
  ["Based", site.location],
  ["Status", "Open to a chat"],
];

export function About() {
  const meta = pageMeta["/about"];

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8">
      <PageHeader index={meta.index} title={meta.title} />

      <section className="grid grid-cols-1 gap-12 py-16 md:grid-cols-[1.4fr_1fr] md:gap-20 md:py-24">
        <div className="space-y-6">
          <p className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold uppercase leading-tight tracking-tight">
            {site.homeIntro}
          </p>
          <p className="max-w-[60ch] text-ink/80 leading-relaxed">
            {site.aboutOffhours}
          </p>
        </div>

        <aside className="space-y-2 border-t border-line pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
          {FACTS.map(([k, v]) => (
            <div
              key={k}
              className="grid grid-cols-[110px_1fr] items-baseline gap-4 border-b border-line py-3 font-mono text-sm"
            >
              <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </aside>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <SectionLabel n="01" title="Education" />
        <ul className="mt-10 space-y-8">
          {education.map((e) => (
            <li
              key={e.school}
              className="grid grid-cols-1 gap-3 border-t border-line pt-8 md:grid-cols-[1fr_auto] md:items-baseline md:gap-10"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold uppercase tracking-tight md:text-3xl">
                  {e.school}
                </h3>
                <p className="mt-2 font-mono text-sm text-muted">
                  {e.degree}
                  <span className="mx-2 text-line">·</span>
                  <span className="text-accent">{e.detail}</span>
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {e.period}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <SectionLabel n="02" title="Skills" />
        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {Object.entries(skills).map(([heading, items]) => (
            <div key={heading} className="border-t border-line pt-6">
              <Eyebrow>{heading}</Eyebrow>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-ink/90 transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <NextLink to="/contact" label="Get in touch" n="04" size="lg" />
    </div>
  );
}

function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">{n}</span>
      <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
        {title}
      </h2>
    </div>
  );
}
