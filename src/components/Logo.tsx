import { cn } from "@/lib/utils";

type LogoVariant = "light" | "dark";

interface LogoProps {
  /** Width in pixels; the logo is square with a transparent background. */
  size?: number;
  /**
   * "light" — navy/saffron version for white or light surfaces (default).
   * "dark" — light-blue version designed for dark surfaces (e.g. the hero).
   */
  variant?: LogoVariant;
  className?: string;
}

/**
 * Renders the organization logo from /public as a raw, transparent PNG.
 *
 * We intentionally use a plain `<img>` (not next/image) so the exact file on
 * disk is shown with zero re-encoding — these are fixed-size transparent
 * logos and the image-optimizer's cache has been producing stale renders.
 *
 * The client's logos (transparent PNG) live in /public:
 *   /logo-light.png          — navy + sand flag + saffron (light surfaces) ← default
 *   /logo-dark.png           — light blue + navy flag + saffron (dark surfaces)
 *
 * If a revised master file arrives, drop it into /public and update `srcs`.
 */
// Bump when you drop a new logo file into /public so browsers fetch the
// fresh version instead of a cached one.
const LOGO_V = "4";

const srcs: Record<LogoVariant, string> = {
  light: `/logo-light.png?v=${LOGO_V}`,
  dark: `/logo-dark.png?v=${LOGO_V}`,
};

export function Logo({ size = 40, variant = "light", className }: LogoProps) {
  return (
    <img
      src={srcs[variant]}
      alt="Sikh Youth of America"
      width={size}
      height={size}
      loading="eager"
      className={cn("select-none", className)}
      style={{ width: size, height: size }}
    />
  );
}
