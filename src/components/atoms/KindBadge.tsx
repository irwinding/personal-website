import type { Kind } from "../../data/content";

const KIND_LABEL: Record<Kind, string> = {
  "full-time": "Full-time",
  internship: "Internship",
};

export function KindBadge({ kind }: { kind: Kind }) {
  const variant =
    kind === "full-time" ? "border-ink text-ink" : "border-line text-muted";
  return (
    <span className={`border px-2 py-0.5 ${variant}`}>{KIND_LABEL[kind]}</span>
  );
}
