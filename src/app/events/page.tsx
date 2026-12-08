import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming Sikh Youth of America events, gatherings, and service days.",
};

// Placeholder route — the full Events page is built in the next step.
export default function EventsPlaceholder() {
  return (
    <Section variant="tight" className="pb-24 pt-20">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-600">
          Coming soon
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Events
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Our full events calendar — upcoming gatherings, service days, and past
          highlights — is on the way. You can preview a few events on the home
          page.
        </p>
        <Link
          href="/"
          className="mt-8 text-sm font-semibold text-navy-700 hover:text-navy-900"
        >
          ← Back to home
        </Link>
      </div>
    </Section>
  );
}
