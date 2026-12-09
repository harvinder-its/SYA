import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-rust-600">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-ink-500 sm:text-lg sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}
