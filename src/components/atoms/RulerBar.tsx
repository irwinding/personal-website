type Props = { className?: string };

export function RulerBar({ className = "" }: Props) {
  const ticks = Array.from({ length: 40 });
  return (
    <div
      aria-hidden
      className={`flex h-3 items-end gap-[6px] overflow-hidden text-ink/40 ${className}`}
    >
      {ticks.map((_, i) => (
        <span
          key={i}
          className="block w-px bg-current"
          style={{ height: i % 5 === 0 ? "12px" : "6px" }}
        />
      ))}
    </div>
  );
}
