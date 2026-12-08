import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  /** "tight" reduces vertical padding. Default is the standard band height. */
  variant?: "default" | "tight" | "none";
}

const padding: Record<NonNullable<SectionProps["variant"]>, string> = {
  default: "py-20 sm:py-24",
  tight: "py-14 sm:py-16",
  none: "",
};

export function Section({ children, className, variant = "default" }: SectionProps) {
  return (
    <section className={cn("px-6", padding[variant], className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
