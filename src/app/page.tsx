import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { EventCard } from "@/components/EventCard";
import { ValueIcon } from "@/components/ValueIcon";
import { upcomingEvents } from "@/data/events";
import { values } from "@/data/values";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: site.shortName,
  description: site.tagline,
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Subtle backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(30,58,138,0.10),transparent_60%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[linear-gradient(to_bottom,#F8FAFC,transparent)]"
        />
        {/* Faint geometric accent echoing the logo */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-8 h-40 w-40 -translate-x-1/2 rotate-45 rounded-3xl border border-navy-100/70 sm:h-56 sm:w-56"
        />

        <Section variant="tight" className="relative z-10 pb-16 pt-16 sm:pb-20 sm:pt-24">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Logo size={72} />
            <h1 className="mt-8 text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl sm:leading-[1.05]">
              {site.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              {site.tagline}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" size="lg" href="/about">
                Learn More
              </Button>
              <Button variant="accent" size="lg" href="/get-involved">
                Get Involved
              </Button>
            </div>
          </div>
        </Section>
      </section>

      {/* ABOUT SUMMARY */}
      <Section variant="tight">
        <div className="grid gap-10 border-t border-slate-200 pt-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="Turning values into action, nationwide"
            />
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {site.aboutSummary}
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
            >
              Read more
              <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="rounded-2xl bg-slate-50 p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-600">
              Our mission
            </p>
            <p className="mt-4 text-lg font-medium leading-8 tracking-tight text-slate-900">
              {site.mission}
            </p>
          </div>
        </div>
      </Section>

      {/* VALUES */}
      <Section>
        <SectionHeading
          eyebrow="What guides us"
          title="Three values, one community"
          description="Everything we build is grounded in a shared commitment to service, leadership, and belonging."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {values.map((v) => (
            <Card key={v.title} className="flex flex-col">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                <ValueIcon icon={v.icon} />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {v.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* UPCOMING EVENTS */}
      <Section variant="tight" className="bg-slate-50">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Mark your calendar"
            title="Upcoming events"
            description="A few of the gatherings and service days on the horizon."
          />
          <Button variant="secondary" size="md" href="/events" className="shrink-0">
            All events
          </Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {upcomingEvents.slice(0, 3).map((e) => (
            <EventCard key={e.title} event={e} />
          ))}
        </div>
      </Section>

      {/* CTA BAND */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-8 py-14 text-center sm:px-16 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_20rem_at_50%_0%,rgba(249,115,22,0.18),transparent_60%)]"
          />
          <div className="relative z-10">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Join the movement
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-navy-200">
              Become part of a nationwide community of young Sikhs making a real
              difference. Find your chapter, volunteer, and grow with us.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button variant="accent" size="lg" href="/get-involved">
                Volunteer with us
              </Button>
              <Button
                variant="ghost"
                size="lg"
                href="/contact"
                className="text-white hover:bg-white/10"
              >
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
