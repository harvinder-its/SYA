import Image from "next/image";

type LogoVariant = "light" | "dark";

interface LogoProps {
  /** Width in pixels; the logo is square with a transparent background. */
  size?: number;
  /**
   * "light" — navy/saffron version for white or light surfaces (default).
   * "dark" — light-blue version designed for dark surfaces (e.g. the footer).
   */
  variant?: LogoVariant;
  className?: string;
}

/**
 * Renders the organization logo from /public.
 *
 * The client's logos (transparent PNG, 1563×1563) live in /public:
 *   /logo-light.png          — navy + Gurmukhi subtitle  (light surfaces) ← default
 *   /logo-dark.png           — light blue + English subtitle (dark surfaces)
 *   /logo-light-en.png       — alt: navy + English subtitle
 *   /logo-dark-gurmukhi.png  — alt: light blue + Gurmukhi subtitle
 *
 * If a revised master file arrives, drop it into /public and change `srcs`
 * below — this component is the only touchpoint.
 */
const srcs: Record<LogoVariant, string> = {
  light: "/logo-light.png",
  dark: "/logo-dark.png",
};

export function Logo({ size = 40, variant = "light", className }: LogoProps) {
  return (
    <Image
      src={srcs[variant]}
      alt="Sikh Youth of America"
      width={size}
      height={size}
      priority
      className={className}
    />
  );
}
