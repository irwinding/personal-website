type Props = { num: string; title: string };

export function SectionHead({ num, title }: Props) {
  return (
    <div className="mb-16 grid grid-cols-[auto_auto_1fr] items-center gap-5">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{num}</span>
      <h2 className="font-serif italic text-[clamp(1.6rem,3vw,2.2rem)] font-light tracking-tight">
        {title}
      </h2>
      <span className="h-px bg-paper/20" />
    </div>
  );
}
