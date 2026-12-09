import { cn } from "@/lib/utils";

interface DotOrnamentProps {
  className?: string;
}

/**
 * The little dotted eyebrow rule — a row of small dots with a couple filled
 * in the accent color. Used above section headings and the hero label.
 */
export function DotOrnament({ className }: DotOrnamentProps) {
  const dots = [true, false, true, false, false, true];
  return (
    <span
      aria-hidden
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      {dots.map((filled, i) => (
        <span
          key={i}
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            filled ? "bg-rust-500" : "bg-cream-300",
          )}
        />
      ))}
    </span>
  );
}
