import { RulerBar } from "../atoms/RulerBar";

type Props = { index: string; title: string; eyebrow?: string };

export function PageHeader({ index, title, eyebrow }: Props) {
  return (
    <header className="border-b border-line pb-8 pt-8 md:pt-10">
      <div className="flex items-center justify-between gap-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">{index}</span>
          <span className="mx-3 text-line">—</span>
          {title.toUpperCase()}
        </span>
        <RulerBar className="hidden md:flex w-32" />
      </div>

      <h1 className="mt-5 font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold uppercase leading-[1.05] tracking-tight">
        {title}<span className="text-accent">.</span>
      </h1>

      {eyebrow ? (
        <p className="mt-3 max-w-[60ch] font-mono text-sm text-muted">{eyebrow}</p>
      ) : null}
    </header>
  );
}
