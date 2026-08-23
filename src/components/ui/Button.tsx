import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "accent" | "outline" | "outlineLight";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-paper hover:bg-primary-light",
  accent: "bg-accent text-paper hover:bg-accent-light",
  outline: "border border-ink/20 text-ink hover:border-ink/40 hover:bg-ink/5",
  outlineLight: "border border-paper/40 text-paper hover:bg-paper/10",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 whitespace-nowrap";

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
