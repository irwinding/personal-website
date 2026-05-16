import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: "li" | "span";
  className?: string;
};

export function Tag({ children, as: As = "span", className = "" }: Props) {
  return (
    <As
      className={`border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted ${className}`}
    >
      {children}
    </As>
  );
}
