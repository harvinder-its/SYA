import { cn } from "@/lib/utils";

interface GurdwaraProps {
  className?: string;
}

/**
 * A washed, flat gurdwara silhouette — domes, chhatri turrets, and the
 * nishan mast — as a single-color SVG. Deliberately a clean silhouette
 * (not a photoreal AI scene) so it reads as a calm horizon band.
 * Set the fill color on the parent via `text-*` and it uses `currentColor`.
 */
export function Gurdwara({ className }: GurdwaraProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 260"
      preserveAspectRatio="xMidYMax meet"
      className={cn("pointer-events-none h-full w-full", className)}
      fill="currentColor"
    >
      {/* Ground line */}
      <rect x="0" y="252" width="1200" height="8" />

      {/* Left small gurdwara */}
      <g opacity="0.9">
        <path d="M120 252 L120 190 L138 176 L156 190 L156 252 Z" />
        <path d="M138 176 L138 158 L142 158 L142 146 L138 138 L134 146 L134 158 L138 158 Z" />
        <circle cx="138" cy="150" r="4" />
      </g>

      {/* Center grand gurdwara */}
      <g opacity="1">
        <rect x="560" y="150" width="120" height="102" />
        <path d="M600 150 L576 150 C576 116 588 96 600 84 C612 96 624 116 624 150 Z" />
        <path d="M600 84 L592 84 L594 66 L600 56 L606 66 L608 84 Z" />
        <line x1="600" y1="56" x2="600" y2="38" stroke="currentColor" strokeWidth="2.5" />
        <path d="M600 38 L600 44 L612 41 L600 38 Z" />
        <path d="M560 150 C560 132 568 122 576 114 L576 150 Z" opacity="0.85" />
        <path d="M680 150 C680 132 672 122 664 114 L664 150 Z" opacity="0.85" />
        <rect x="548" y="238" width="144" height="8" opacity="0.85" />
        <rect x="540" y="246" width="160" height="6" opacity="0.7" />
      </g>

      {/* Right gurdwara with tall dome */}
      <g opacity="0.9">
        <rect x="900" y="180" width="84" height="72" />
        <path d="M942 180 L922 180 C922 148 930 130 942 118 C954 130 962 148 962 180 Z" />
        <path d="M942 118 L936 118 L938 104 L942 96 L946 104 L948 118 Z" />
        <line x1="942" y1="96" x2="942" y2="82" stroke="currentColor" strokeWidth="2" />
      </g>

      {/* Nishan mast */}
      <g opacity="0.95">
        <line x1="760" y1="252" x2="760" y2="86" stroke="currentColor" strokeWidth="3" />
        <path d="M760 86 L760 96 L792 91 L760 86 Z" />
      </g>

      {/* Small chhatri accents */}
      <g opacity="0.8">
        <path d="M360 252 L360 214 L374 202 L388 214 L388 252 Z" />
        <path d="M374 202 L374 188 L378 188 L378 178 L374 170 L370 178 L370 188 L374 188 Z" />
        <path d="M820 252 L820 220 L832 210 L844 220 L844 252 Z" opacity="0.9" />
      </g>
    </svg>
  );
}
