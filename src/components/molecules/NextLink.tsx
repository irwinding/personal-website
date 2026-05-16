import { Link } from "react-router-dom";

type Props = {
  to: string;
  label: string;
  n: string;
  size?: "md" | "lg";
};

const SIZE = {
  md: { label: "text-xl md:text-2xl", arrow: "text-xl" },
  lg: { label: "text-3xl md:text-4xl", arrow: "text-2xl" },
};

export function NextLink({ to, label, n, size = "md" }: Props) {
  const s = SIZE[size];
  return (
    <div className="border-t border-line py-10">
      <Link
        to={to}
        className="group flex items-center justify-between gap-6 transition-colors duration-200 hover:text-accent"
      >
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted group-hover:text-accent">
            Next — {n}
          </span>
          <span className={`font-display font-semibold uppercase tracking-tight ${s.label}`}>
            {label}
          </span>
        </div>
        <span className={`font-mono transition-transform duration-200 group-hover:translate-x-2 ${s.arrow}`}>
          →
        </span>
      </Link>
    </div>
  );
}
