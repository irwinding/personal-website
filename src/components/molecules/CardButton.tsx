import type { ReactNode } from "react";

type Props = {
  onClick: () => void;
  children: ReactNode;
  className?: string;
};

export function CardButton({ onClick, children, className = "" }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex h-full flex-col justify-between gap-6 border border-line bg-canvas p-6 text-left transition-colors duration-200 hover:border-accent md:p-8 ${className}`}
    >
      {children}
    </button>
  );
}
