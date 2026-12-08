import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Sikh Youth of America, our mission, values, and team.",
};

// Placeholder route — the full About & Team page is built in a later step.
export default function AboutPlaceholder() {
  return (
    <ComingSoon
      title="About & Team"
      message="Our mission, values, and leadership will live here. This page is on the way — in the meantime, explore what's live or get in touch."
      actionLabel="Get in touch"
      actionHref="/contact"
    />
  );
}
