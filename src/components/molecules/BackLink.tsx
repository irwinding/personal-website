type Props = { onClick: () => void; label: string };

export function BackLink({ onClick, label }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:text-accent"
    >
      <span className="transition-transform group-hover:-translate-x-1">←</span>
      {label}
    </button>
  );
}
