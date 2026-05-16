import type { Project } from "../../data/content";

const STATUS: Record<NonNullable<Project["status"]>, { label: string; cls: string }> = {
  live:     { label: "Live",     cls: "border-accent text-accent" },
  wip:      { label: "WIP",      cls: "border-ink text-ink" },
  archived: { label: "Archived", cls: "border-line text-muted" },
};

export function StatusBadge({ status }: { status?: Project["status"] }) {
  if (!status) return null;
  const { label, cls } = STATUS[status];
  return <span className={`border px-2 py-0.5 ${cls}`}>{label}</span>;
}
