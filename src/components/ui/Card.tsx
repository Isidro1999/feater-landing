import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm ${
        hover
          ? "transition-all duration-300 hover:border-feater-red/30 hover:bg-white/[0.05]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
