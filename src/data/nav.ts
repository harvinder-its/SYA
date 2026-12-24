export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "History", href: "/history" },
  { label: "Miri Piri", href: "/miri-piri" },
  { label: "Get involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = [
  [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "History", href: "/history" },
    { label: "Miri Piri and Akal Takht Sahib", href: "/miri-piri" },
  ],
  [
    { label: "Volunteer", href: "/get-involved" },
    { label: "Events", href: "/get-involved#events" },
    { label: "Job opportunities", href: "/jobs" },
    { label: "Daswand", href: "/daswand" },
    { label: "Contact", href: "/contact" },
  ],
] as const;
