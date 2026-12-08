import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sikh Youth of America.",
};

// Placeholder route — the full Contact page (with the contact form) is built
// in a later step.
export default function ContactPlaceholder() {
  return (
    <ComingSoon
      title="Contact"
      message={`The contact form lands here next. In the meantime, email ${site.email} or reach us through our socials in the footer.`}
      actionLabel="Email us"
      actionHref={`mailto:${site.email}`}
    />
  );
}
