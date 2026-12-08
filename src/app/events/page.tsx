import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming Sikh Youth of America events, gatherings, and service days.",
};

// Placeholder route — the full Events page is built in a later step.
export default function EventsPlaceholder() {
  return (
    <ComingSoon
      title="Events"
      message="Our full events calendar — upcoming gatherings, service days, and past highlights — lands here next. You can preview a few upcoming events on the home page."
      actionLabel="Back to events preview"
      actionHref="/"
    />
  );
}
