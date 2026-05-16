import { pageMeta, site } from "../data/content";
import { PageHeader } from "../components/molecules/PageHeader";

type Channel = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

export function Contact() {
  const meta = pageMeta["/contact"];

  const channels: Channel[] = [
    { label: "GitHub",   value: site.github.label,   href: site.github.href,   external: true },
    { label: "LinkedIn", value: site.linkedin.label, href: site.linkedin.href, external: true },
    { label: "Location", value: site.location },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8">
      <PageHeader
        index={meta.index}
        title={meta.title}
        eyebrow="For roles, collaborations, or a quiet conversation."
      />

      <section className="py-16 md:py-24">
        <a
          href={`mailto:${site.email}`}
          className="group block border-b border-line py-8 transition-colors duration-200 hover:text-accent"
        >
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted group-hover:text-accent">
            <span className="text-accent">/</span> Primary
          </span>
          <span className="mt-3 block break-all font-display text-[clamp(2rem,7vw,5.5rem)] font-bold uppercase leading-[0.95] tracking-tightest">
            {site.email}
          </span>
        </a>

        <dl className="grid grid-cols-1 md:grid-cols-3">
          {channels.map((c) => (
            <div
              key={c.label}
              className="border-b border-line py-6 md:border-b-0 md:border-r md:border-line md:py-8 md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {c.label}
              </dt>
              <dd className="mt-3">
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel="noreferrer"
                    className="break-all font-mono text-sm transition-colors duration-200 hover:text-accent"
                  >
                    {c.value}
                    {c.external ? <span className="ml-1">↗</span> : null}
                  </a>
                ) : (
                  <span className="font-mono text-sm">{c.value}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
