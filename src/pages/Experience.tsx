import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  engagements,
  pageMeta,
  type Discipline,
  type Engagement,
  type EngagementProject,
} from "../data/content";
import { PageHeader } from "../components/molecules/PageHeader";
import { NextLink } from "../components/molecules/NextLink";
import { BackLink } from "../components/molecules/BackLink";
import { CardButton } from "../components/molecules/CardButton";
import { Tag } from "../components/atoms/Tag";
import { Eyebrow } from "../components/atoms/Eyebrow";
import { KindBadge } from "../components/atoms/KindBadge";
import { pad2, pluralize } from "../utils/format";

export function Experience() {
  const meta = pageMeta["/experience"];
  const [params, setParams] = useSearchParams();

  const engagementId = params.get("engagement");
  const projectId = params.get("project");
  const activeEngagement = engagementId
    ? engagements.find((e) => e.id === engagementId) ?? null
    : null;
  const activeProject =
    activeEngagement && projectId
      ? (activeEngagement.projects ?? []).find((p) => p.id === projectId) ?? null
      : null;

  const setEngagement = (id: string | null) => {
    const next = new URLSearchParams(params);
    if (id) next.set("engagement", id);
    else next.delete("engagement");
    next.delete("project");
    next.delete("d");
    setParams(next, { replace: false });
  };

  const setProject = (id: string | null) => {
    const next = new URLSearchParams(params);
    if (id) next.set("project", id);
    else next.delete("project");
    next.delete("d");
    setParams(next, { replace: false });
  };

  const setDiscipline = (d: Discipline | null) => {
    const next = new URLSearchParams(params);
    if (d) next.set("d", d);
    else next.delete("d");
    setParams(next, { replace: true });
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8">
      <PageHeader
        index={meta.index}
        title={meta.title}
        eyebrow="Full-time and internship roles."
      />

      <div className="border-t border-line py-12 md:py-16">
        {activeEngagement ? (
          <EngagementDetail
            engagement={activeEngagement}
            activeProject={activeProject}
            activeDiscipline={(params.get("d") as Discipline | null) ?? null}
            onBack={() => setEngagement(null)}
            onSelectProject={setProject}
            onClearProject={() => setProject(null)}
            onSelectDiscipline={setDiscipline}
          />
        ) : (
          <EngagementGrid engagements={engagements} onSelect={setEngagement} />
        )}
      </div>

      <NextLink to="/projects" label="Projects" n="03" />
    </div>
  );
}

function EngagementGrid({
  engagements,
  onSelect,
}: {
  engagements: Engagement[];
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {engagements.map((e, i) => {
        const projectCount = e.projects?.length ?? 0;
        const highlightCount =
          (e.projects ?? []).reduce((n, p) => n + p.bullets.length, 0) +
          (e.groups ?? []).reduce((n, g) => n + g.bullets.length, 0);
        const meta =
          projectCount > 0
            ? `${pluralize(projectCount, "project")} · ${pluralize(highlightCount, "highlight")} →`
            : `${pluralize(highlightCount, "highlight")} →`;
        return (
          <CardButton key={e.id} onClick={() => onSelect(e.id)}>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span>
                  <span className="text-accent">/</span> Role {pad2(i + 1)}
                </span>
                <div className="flex items-center gap-2">
                  <span>{e.period}</span>
                  <KindBadge kind={e.kind} />
                </div>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold uppercase leading-tight tracking-tight group-hover:text-accent md:text-2xl">
                {e.title}
                <span className="text-accent"> / </span>
                {e.company}
              </h3>
              {e.summary ? (
                <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-ink/80">{e.summary}</p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {e.domains.map((d) => <Tag key={d}>{d}</Tag>)}
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-accent">
                {meta}
              </span>
            </div>
          </CardButton>
        );
      })}
    </div>
  );
}

function EngagementDetail({
  engagement: e,
  activeProject,
  activeDiscipline,
  onBack,
  onSelectProject,
  onClearProject,
  onSelectDiscipline,
}: {
  engagement: Engagement;
  activeProject: EngagementProject | null;
  activeDiscipline: Discipline | null;
  onBack: () => void;
  onSelectProject: (id: string) => void;
  onClearProject: () => void;
  onSelectDiscipline: (d: Discipline) => void;
}) {
  const projects = e.projects ?? [];
  const groups = e.groups ?? [];
  const hasProjects = projects.length > 0;

  return (
    <div>
      <BackLink onClick={onBack} label="Back to roles" />

      <header className="mt-5 flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between md:gap-10">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <KindBadge kind={e.kind} />
            {e.domains.map((d) => (
              <span key={d} className="text-accent">· {d}</span>
            ))}
          </div>

          <h2 className="mt-3 font-display text-[clamp(1.4rem,3vw,2rem)] font-semibold uppercase leading-tight tracking-tight">
            {e.title}
            <span className="text-accent"> / </span>
            {e.company}
          </h2>
          {e.summary ? (
            <p className="mt-2 max-w-[60ch] font-mono text-sm text-muted">{e.summary}</p>
          ) : null}
        </div>

        <div className="font-mono text-xs uppercase tracking-[0.16em] text-muted md:text-right">
          <div>{e.period}</div>
          {e.location ? <div className="mt-1 text-line">{e.location}</div> : null}
        </div>
      </header>

      <div className="mt-10">
        {hasProjects ? (
          activeProject ? (
            <ProjectDetail
              engagementTitle={`${e.title} @ ${e.company}`}
              project={activeProject}
              activeDiscipline={activeDiscipline}
              onBack={onClearProject}
              onSelectDiscipline={onSelectDiscipline}
            />
          ) : (
            <ProjectGrid projects={projects} onSelect={onSelectProject} />
          )
        ) : (
          <div className="space-y-10">
            {groups.map((group, gi) => (
              <section
                key={group.heading}
                className="grid grid-cols-1 gap-6 border-t border-line pt-8 md:grid-cols-[200px_1fr] md:gap-12"
              >
                <div className="md:sticky md:top-32 md:self-start">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {pad2(gi + 1)}
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold uppercase tracking-tight md:text-lg">
                    {group.heading}
                  </h3>
                </div>

                <ul className="space-y-4">
                  {group.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="grid grid-cols-[auto_1fr] gap-4 border-b border-line pb-4 last:border-b-0"
                    >
                      <span className="pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        {pad2(i + 1)}
                      </span>
                      <p className="text-sm leading-relaxed text-ink/85 md:text-base">{bullet}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectGrid({
  projects,
  onSelect,
}: {
  projects: EngagementProject[];
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 border-t border-line pt-8 md:grid-cols-2">
      {projects.map((p, i) => {
        const disciplines = Array.from(new Set(p.bullets.map((b) => b.discipline)));
        return (
          <CardButton key={p.id} onClick={() => onSelect(p.id)}>
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span>
                  <span className="text-accent">/</span> Project {pad2(i + 1)}
                </span>
                <span className="text-line group-hover:text-accent/60">
                  {pluralize(p.bullets.length, "highlight")}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold uppercase leading-tight tracking-tight group-hover:text-accent md:text-2xl">
                {p.name}
              </h3>
              <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-ink/80">{p.blurb}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {disciplines.map((d) => <Tag key={d}>{d}</Tag>)}
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-accent">
                View →
              </span>
            </div>
          </CardButton>
        );
      })}
    </div>
  );
}

function ProjectDetail({
  engagementTitle,
  project,
  activeDiscipline,
  onBack,
  onSelectDiscipline,
}: {
  engagementTitle: string;
  project: EngagementProject;
  activeDiscipline: Discipline | null;
  onBack: () => void;
  onSelectDiscipline: (d: Discipline) => void;
}) {
  const disciplines = useMemo(
    () => Array.from(new Set(project.bullets.map((b) => b.discipline))),
    [project],
  );
  const current: Discipline =
    activeDiscipline && disciplines.includes(activeDiscipline)
      ? activeDiscipline
      : disciplines[0];

  const visibleBullets = project.bullets.filter((b) => b.discipline === current);

  return (
    <div className="border-t border-line pt-8">
      <BackLink onClick={onBack} label="Back to projects" />

      <div className="mt-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {engagementTitle}
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold uppercase leading-tight tracking-tight md:text-3xl">
          {project.name}
        </h3>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink/80 md:text-base">
          {project.blurb}
        </p>
      </div>

      {project.stack && project.stack.length > 0 ? (
        <section className="mt-8 border-t border-line pt-6">
          <Eyebrow>Tech stack</Eyebrow>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <li
                key={s}
                className="border border-line px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/80"
              >
                {s}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div
        role="tablist"
        aria-label={`${project.name} disciplines`}
        className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-4"
      >
        {disciplines.map((d) => {
          const active = d === current;
          const count = project.bullets.filter((b) => b.discipline === d).length;
          return (
            <button
              key={d}
              role="tab"
              aria-selected={active}
              onClick={() => onSelectDiscipline(d)}
              className={`group inline-flex items-baseline gap-2 font-display text-base font-semibold uppercase tracking-tight transition-colors duration-200 md:text-lg ${
                active ? "text-ink" : "text-line hover:text-ink/70"
              }`}
            >
              {d}
              <span
                className={`font-mono text-[10px] tracking-[0.14em] ${
                  active ? "text-accent" : "text-line"
                }`}
              >
                {pad2(count)}
              </span>
              {active ? (
                <span className="ml-2 inline-block h-px w-6 translate-y-[-4px] bg-accent" aria-hidden />
              ) : null}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 space-y-6">
        {visibleBullets.map((b, i) => (
          <li
            key={i}
            className="grid grid-cols-[auto_1fr] gap-4 border-b border-line pb-6 last:border-b-0"
          >
            <span className="pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              {pad2(i + 1)}
            </span>
            <div>
              <h4 className="font-display text-base font-semibold uppercase tracking-tight md:text-lg">
                {b.heading}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink/85 md:text-base">{b.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
