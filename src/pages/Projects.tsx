import { useSearchParams } from "react-router-dom";
import { pageMeta, projects, type Project } from "../data/content";
import { PageHeader } from "../components/molecules/PageHeader";
import { NextLink } from "../components/molecules/NextLink";
import { BackLink } from "../components/molecules/BackLink";
import { CardButton } from "../components/molecules/CardButton";
import { Eyebrow } from "../components/atoms/Eyebrow";
import { Tag } from "../components/atoms/Tag";
import { StatusBadge } from "../components/atoms/StatusBadge";
import { pad2 } from "../utils/format";

export function Projects() {
  const meta = pageMeta["/projects"];
  const [params, setParams] = useSearchParams();
  const activeId = params.get("project");

  const setActiveId = (id: string | null) => {
    const next = new URLSearchParams(params);
    if (id) next.set("project", id);
    else next.delete("project");
    setParams(next, { replace: false });
  };

  const active = activeId ? projects.find((p) => p.id === activeId) ?? null : null;

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8">
      <PageHeader
        index={meta.index}
        title={meta.title}
        eyebrow="Side projects and small open-source work."
      />

      <div className="border-t border-line py-12 md:py-16">
        {active ? (
          <ProjectDetail project={active} onBack={() => setActiveId(null)} />
        ) : (
          <ProjectGrid projects={projects} onSelect={setActiveId} />
        )}
      </div>

      <NextLink to="/about" label="About me" n="04" />
    </div>
  );
}

function ProjectGrid({
  projects,
  onSelect,
}: {
  projects: Project[];
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {projects.map((p, i) => (
        <CardButton key={p.id} onClick={() => onSelect(p.id)}>
          <div>
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span>
                <span className="text-accent">/</span> Project {pad2(i + 1)}
              </span>
              <div className="flex items-center gap-2">
                {p.period ? <span>{p.period}</span> : null}
                <StatusBadge status={p.status} />
              </div>
            </div>

            <h3 className="mt-4 font-display text-xl font-semibold uppercase leading-tight tracking-tight group-hover:text-accent md:text-2xl">
              {p.title}
            </h3>
            <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-ink/80">{p.blurb}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-accent">
              View →
            </span>
          </div>
        </CardButton>
      ))}
    </div>
  );
}

function ProjectDetail({
  project: p,
  onBack,
}: {
  project: Project;
  onBack: () => void;
}) {
  return (
    <div>
      <BackLink onClick={onBack} label="Back to projects" />

      <div className="mt-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {p.period ? <span>{p.period}</span> : null}
          <StatusBadge status={p.status} />
        </div>
        <h3 className="font-display text-2xl font-semibold uppercase leading-tight tracking-tight md:text-3xl">
          {p.title}
        </h3>
        <p className="max-w-[60ch] text-sm leading-relaxed text-ink/80 md:text-base">{p.blurb}</p>

        <ul className="mt-1 flex flex-wrap gap-1.5">
          {p.tags.map((t) => <Tag key={t} as="li">{t}</Tag>)}
        </ul>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[200px_1fr] md:gap-12">
        <aside className="border-t border-line pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <Eyebrow>Links</Eyebrow>
          <ul className="mt-3 space-y-2">
            {(p.links ?? []).map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {l.label} <span>↗</span>
                </a>
              </li>
            ))}
            {(p.links ?? []).length === 0 && (
              <li className="font-mono text-xs text-muted">No public links yet.</li>
            )}
          </ul>
        </aside>

        <div className="space-y-5 border-t border-line pt-5 md:border-t-0 md:pt-0">
          {p.details.map((para, i) => (
            <p key={i} className="text-sm leading-relaxed text-ink/85 md:text-base">
              {para}
            </p>
          ))}

          {p.highlights && p.highlights.length > 0 ? (
            <div className="border-t border-line pt-5">
              <Eyebrow>Highlights</Eyebrow>
              <ul className="mt-3 space-y-3">
                {p.highlights.map((h, i) => (
                  <li key={i} className="grid grid-cols-[auto_1fr] gap-4">
                    <span className="pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      {pad2(i + 1)}
                    </span>
                    <p className="text-sm leading-relaxed text-ink/85">{h}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
