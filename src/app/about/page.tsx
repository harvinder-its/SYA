import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Sikh Youth of America, our mission, values, and team.",
};

// Placeholder route — the full About & Team page is built in the next step.
export default function AboutPlaceholder() {
  return (
    <Section variant="tight" className="pb-24 pt-20">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-600">
          Coming soon
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          About &amp; Team
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The About &amp; Team page — mission, values, and leadership — is on the
          way. In the meantime, explore what&apos;s live or get in touch.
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
