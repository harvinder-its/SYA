import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "secondary" | "ghost";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // Solid deep-blue primary.
  primary:
    "bg-navy-700 text-white hover:bg-navy-800 active:bg-navy-900",
  // Saffron accent for key CTAs (Join / Volunteer).
  accent:
    "bg-saffron-500 text-white hover:bg-saffron-600 active:bg-saffron-700",
  // Quiet outlined button.
  secondary:
    "border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50",
  ghost:
    "text-navy-700 hover:bg-navy-50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  /** If provided, renders as a Next.js Link. */
  href?: string;
  /** If provided and no href, renders as a native <a>. */
  externalHref?: string;
  children: ReactNode;
  [key: string]: unknown;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  href,
  externalHref,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (externalHref) {
    return (
      <a href={externalHref} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
