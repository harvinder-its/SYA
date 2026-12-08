import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sikh Youth of America.",
};

// Placeholder route — the full Contact page (with the contact form) is built
// in the next step.
export default function ContactPlaceholder() {
  return (
    <Section variant="tight" className="pb-24 pt-20">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-600">
          Coming soon
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Contact
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The contact form lands here next. In the meantime, reach us at
          <a
            href="mailto:hello@sikhyouthofamerica.org"
            className="font-semibold text-navy-700 hover:text-navy-900"
          >
            {" "}
            hello@sikhyouthofamerica.org
          </a>{" "}
          or through our socials in the footer.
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
