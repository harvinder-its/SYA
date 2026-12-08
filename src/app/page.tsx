import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ValueIcon } from "@/components/ValueIcon";
import { values } from "@/data/values";
import { site } from "@/data/site";
import { communityPhotos } from "@/data/photos";

export const metadata: Metadata = {
  title: site.shortName,
  description: site.tagline,
};

export default function Home() {
  return (
    <>
      {/* HERO — clean deep blue, no card behind the logo, no fabricated stats */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        {/* Single, calm gradient — no grid, no multi-glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0c1530_0%,#1e3a8a_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-15%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35),transparent_65%)]"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 pb-28 pt-20 text-center sm:pb-32 sm:pt-28">
          <Logo variant="dark" size={140} />

          <h1 className="mt-10 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            {site.name}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
            {site.tagline}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button variant="accent" size="lg" href="/get-involved">
              Get Involved
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="/about"
              className="border-white/25 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* ABOUT SUMMARY */}
      <Section variant="tight">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="Where the young ones of the community meet"
            />
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {site.aboutSummary}
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:text-navy-900"
            >
              Read more about SYA
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute right-[-10%] top-[-30%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.4),transparent_65%)]"
            />
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-400">
                Our mission
              </p>
              <p className="mt-5 font-display text-xl font-semibold leading-8 tracking-tight text-white sm:text-2xl sm:leading-9">
                {site.mission}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* VALUES */}
      <Section>
        <SectionHeading
          eyebrow="What guides us"
          title="What we actually run on"
          description="Three things we keep coming back to, in every project and every gathering."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {values.map((v) => (
            <Card key={v.title} interactive className="flex flex-col">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-600 to-royal-600 text-white shadow-md shadow-navy-600/20">
                <ValueIcon icon={v.icon} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-slate-900">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{v.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* COMMUNITY — real photos when available, otherwise a warm follow-us card */}
      <Section variant="tight" className="bg-slate-50">
        <SectionHeading
          align="left"
          eyebrow="Our people"
          title="The community in motion"
          description="Real moments from seva days, gatherings, and everything in between."
        />
        <div className="mt-10">
          {communityPhotos.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {communityPhotos.map((p, i) => (
                <figure
                  key={i}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  {p.caption && (
                    <figcaption className="px-4 py-3 text-sm font-medium text-slate-600">
                      {p.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 transition-all hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:p-10"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
                  Follow along
                </p>
                <p className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  See what we're up to on Facebook
                </p>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                  Photos, event announcements, and the day-to-day of SYA life all
                  live on our page. New community photos will appear here on the site too.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-700 px-5 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-navy-800">
                Visit our page
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </a>
          )}
        </div>
      </Section>

      {/* CTA BAND */}
      <Section>
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-8 py-16 sm:px-16 sm:py-20">
          <div
            aria-hidden
            className="animate-glow pointer-events-none absolute left-1/2 top-[-40%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.5),transparent_60%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.2),transparent_60%)]"
          />
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Come do something with us
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              There's always a spot in the group. Show up to a seva day, help
              plan the next gathering, or just ask us what's coming up — we'll
              point you to the people already doing it.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button variant="accent" size="lg" href="/get-involved">
                Volunteer with us
              </Button>
              <Button
                variant="secondary"
                size="lg"
                externalHref={site.socials.facebook}
                className="border-white/25 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
              >
                Visit our page
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
