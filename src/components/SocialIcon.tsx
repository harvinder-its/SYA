import type { SocialLink } from "@/data/social";
import { cn } from "@/lib/utils";

const paths: Record<SocialLink["icon"], string> = {
  facebook:
    "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9v-2.89h2.54V9.86c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z",
  instagram:
    "M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.42.56.22.97.48 1.4.9.43.43.68.84.9 1.4.17.43.37 1.06.42 2.23.06 1.27.07 1.64.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.42 2.23-.22.56-.48.97-.9 1.4-.43.43-.84.68-1.4.9-.43.17-1.06.37-2.23.42-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.42a3.7 3.7 0 0 1-1.4-.9 3.7 3.7 0 0 1-.9-1.4c-.17-.43-.37-1.06-.42-2.23C2.2 15.58 2.2 15.21 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.42-2.23.22-.56.48-.97.9-1.4.43-.43.84-.68 1.4-.9.43-.17 1.06-.37 2.23-.42C8.42 2.2 8.79 2.2 12 2.2Zm0 3.5A6.3 6.3 0 1 0 12 18.3 6.3 6.3 0 0 0 12 5.7Zm0 10.4a4.1 4.1 0 1 1 0-8.2 4.1 4.1 0 0 1 0 8.2Zm6.52-10.9a1.47 1.47 0 1 1-2.94 0 1.47 1.47 0 0 1 2.94 0Z",
  youtube:
    "M21.6 7.2c-.2-.75-.83-1.35-1.6-1.56C18.34 5.2 12 5.2 12 5.2s-6.34 0-8 .44A2.16 2.16 0 0 0 2.4 7.2C2 8.95 2 12 2 12s0 3.05.4 4.8c.2.75.83 1.35 1.6 1.56 1.66.44 8 .44 8 .44s6.34 0 8-.44a2.16 2.16 0 0 0 1.6-1.56C24 15.05 24 12 24 12s0-3.05-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z",
};

interface SocialIconProps {
  link: SocialLink;
  /** Size classes, e.g. "h-5 w-5". */
  className?: string;
  /** Text color for the glyph. */
  colorClass?: string;
  hoverColorClass?: string;
}

export function SocialIcon({
  link,
  className = "h-5 w-5",
  colorClass = "text-slate-500",
  hoverColorClass = "hover:text-navy-700",
}: SocialIconProps) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      className={cn(
        "inline-flex transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600",
        colorClass,
        hoverColorClass,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d={paths[link.icon]} />
      </svg>
    </a>
  );
}
