import { type ReactNode } from "react";

interface BrandLineProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
}

export function BrandLine({
  className = "",
  orientation = "horizontal",
}: BrandLineProps) {
  return (
    <div
      className={`${orientation === "horizontal" ? "feater-line-h w-full" : "feater-line-v h-full"} ${className}`}
      aria-hidden
    />
  );
}

interface SectionNumberProps {
  number: string;
  className?: string;
}

export function SectionNumber({ number, className = "" }: SectionNumberProps) {
  return (
    <span
      className={`font-mono text-5xl font-light leading-none tracking-tighter text-feater-red/30 sm:text-6xl lg:text-7xl ${className}`}
      aria-hidden
    >
      {number}
    </span>
  );
}

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="h-px w-8 bg-feater-red/60" aria-hidden />
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-feater-red">
        {children}
      </p>
    </div>
  );
}
