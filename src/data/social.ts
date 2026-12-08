// TODO: PENDING — replace placeholder URLs with the client's real social profiles.
export interface SocialLink {
  label: string;
  href: string;
  /** Icon key rendered by the SocialIcon component. */
  icon: "facebook" | "instagram" | "youtube";
}

export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: "https://facebook.com/", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
  { label: "YouTube", href: "https://youtube.com/", icon: "youtube" },
];
