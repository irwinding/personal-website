import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  marker?: ReactNode;
  className?: string;
};

export function Eyebrow({ children, marker = "/", className = "" }: Props) {
  return (
    <span
      className={`font-mono text-[10px] uppercase tracking-[0.18em] text-muted ${className}`}
    >
      {marker ? <span className="mr-2 text-accent">{marker}</span> : null}
      {children}
    </span>
  );
}
