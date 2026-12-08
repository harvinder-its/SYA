import type { Value } from "@/data/values";

const paths: Record<Value["icon"], string> = {
  seva: "M12 20s-6.5-4.2-6.5-9A3.5 3.5 0 0 1 12 8a3.5 3.5 0 0 1 6.5 3c0 4.8-6.5 9-6.5 9Z",
  leadership:
    "M4 20V10l8-5 8 5v10M4 20h16M9 20v-5h6v5",
  community:
    "M9 11a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM3.5 19c.6-3 3-4.5 5.5-4.5M20.5 19c-.6-3-3-4.5-5.5-4.5M15 8.5a2.5 2.5 0 1 1-3-4 2.5 2.5 0 0 1 3 4Z",
};

export function ValueIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: Value["icon"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d={paths[icon]} />
    </svg>
  );
}
