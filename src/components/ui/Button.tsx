import Link from "next/link";
import { type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  onClick?: () => void;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-feater-red text-feater-white hover:bg-feater-bordeaux border border-feater-red hover:border-feater-bordeaux shadow-[0_0_24px_rgba(128,0,8,0.25)]",
  secondary:
    "bg-transparent text-feater-white border border-white/20 hover:border-white/40 hover:bg-white/5",
  ghost: "bg-transparent text-feater-gray hover:text-feater-white",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-300";

  const combined = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={combined} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combined} onClick={onClick}>
      {children}
    </Link>
  );
}
