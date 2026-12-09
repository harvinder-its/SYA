import { useId } from "react";
import { cn } from "@/lib/utils";

interface PhulkariProps {
  className?: string;
  /** Corner the motif is pinned to — the texture fades out from that corner. */
  corner?: "tr" | "tl" | "br" | "bl";
}

const masks: Record<NonNullable<PhulkariProps["corner"]>, string> = {
  tr: "radial-gradient(circle at 100% 0%, black 0%, transparent 62%)",
  tl: "radial-gradient(circle at 0% 0%, black 0%, transparent 62%)",
  br: "radial-gradient(circle at 100% 100%, black 0%, transparent 62%)",
  bl: "radial-gradient(circle at 0% 100%, black 0%, transparent 62%)",
};

/**
 * A subtle phulkari-style diamond lattice, pinned to one corner and faded
 * toward the center via a CSS mask. Recreated with a tiling SVG pattern
 * (45° grid + tiny dots) so the site owns the asset — it is not the other
 * foundation's artwork. Kept very light so it reads as quiet texture,
 * not a busy grid.
 */
export function Phulkari({ className, corner = "tr" }: PhulkariProps) {
  const id = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{
        maskImage: masks[corner],
        WebkitMaskImage: masks[corner],
      }}
    >
      <svg className="h-full w-full" role="presentation">
        <defs>
          <pattern
            id={id}
            width="52"
            height="52"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            {/* Fine lattice lines */}
            <path
              d="M 0 0 H 52 M 0 0 V 52"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            {/* A tiny dot at each cell center */}
            <circle cx="26" cy="26" r="1.4" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
