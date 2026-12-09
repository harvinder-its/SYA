import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ValueIcon } from "@/components/ValueIcon";
import { values } from "@/data/values";
import { site } from "@/data/site";
import { communityPhotos } from "@/data/photos";
import { Phulkari } from "@/components/decor/Phulkari";
import { DotOrnament } from "@/components/decor/DotOrnament";
import { DaashvandCard } from "@/components/DaashvandCard";

export const metadata: Metadata = {
  title: site.shortName,
  description: site.tagline,
};

export default function Home() {
  return (
    <>
      {/* HERO — warm parchment, English main title with a Gurmukhi accent,
          subtle phulkari corner texture (khalsa-jif style) */}
      <section className="parchment relative overflow-hidden text-ink-900">
        {/* Soft warm wash behind the masthead */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-18%] h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(180,90,42,0.10),transparent_65%)]"
        />

        {/* Phulkari lattice, quiet corner texture top-right */}
        <Phulkari corner="tr" className="top-0 right-0 h-72 w-72 text-rust-500/[0.5]" />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-20 pt-16 sm:pt-24">
          {/* Gurmukhi accent above the English title */}
          <div className="flex items-center gap-3">
            <DotOrnament />
            <p className="font-gurmukhi text-sm font-semibold text-rust-600">
              ਸਿੱਖ ਯੂਥ ਆਫ਼ ਅਮਰੀਕਾ
            </p>
          </div>

          {/* English main title */}
          <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            Sikh Youth of America
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
            {site.tagline}
          </p>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button variant="accent" size="lg" href="/get-involved">
              Get Involved
            </Button>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-800 transition-colors hover:text-rust-600"
            >
              Learn more
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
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
            <p className="mt-5 text-base leading-7 text-ink-500 sm:text-lg sm:leading-8">
              {site.aboutSummary}
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-rust-600 hover:text-rust-700"
            >
              Read more about SYA
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-ink-950 p-8 text-white sm:p-10">
            {/* Phulkari corner on the dark card, echoing the hero */}
            <Phulkari corner="br" className="right-0 bottom-0 h-40 w-40 text-rust-400/20" />
            <div
              aria-hidden
              className="pointer-events-none absolute right-[-10%] top-[-30%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(201,122,74,0.35),transparent_65%)]"
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <DotOrnament className="scale-90" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rust-400">
                  Our mission
                </p>
              </div>
              <p className="font-serif mt-6 text-xl leading-8 tracking-tight text-cream-100 sm:text-2xl sm:leading-9">
                {site.mission}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* VALUES — editorial numbered cards, khalsa-jif style */}
      <Section className="bg-cream-50">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <DotOrnament />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-rust-600">
                What guides us
              </p>
            </div>
            <h2 className="mt-5 font-display text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
              What we actually run on
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-500">
              Three things we keep coming back to, in every project and every
              gathering.
            </p>
          </div>

          <div className="divide-y divide-cream-200 border-y border-cream-200">
            {values.map((v, i) => (
              <article
                key={v.title}
                className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 py-7 sm:grid-cols-[auto_auto_1fr] sm:items-baseline sm:gap-x-8"
              >
                <span className="font-serif text-2xl italic text-rust-500 sm:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ValueIcon icon={v.icon} className="mt-1 hidden h-5 w-5 text-ink-400 sm:block" />
                <div className="col-span-2 sm:col-auto">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink-900 transition-colors group-hover:text-rust-600">
                    {v.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[15px] leading-7 text-ink-500">
                    {v.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* COMMUNITY — real photos when available, otherwise a warm follow-us card */}
      <Section variant="tight" className="bg-white">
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
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-cream-200"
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
                    <figcaption className="px-4 py-3 text-sm font-medium text-ink-500">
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
              className="group flex flex-col items-start justify-between gap-6 rounded-3xl border border-cream-200 bg-white p-8 transition-all hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:p-10"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-rust-600">
                  Follow along
                </p>
                <p className="mt-3 font-display text-xl font-medium tracking-tight text-ink-900 sm:text-2xl">
                  See what we're up to on Facebook
                </p>
                <p className="mt-2 max-w-md text-sm leading-6 text-ink-500">
                  Photos, event announcements, and the day-to-day of SYA life all
                  live on our page. New community photos will appear here on the site too.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-ink-800">
                Visit our page
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </a>
          )}
        </div>
      </Section>

      {/* CTA BAND — ink card with phulkari corners (the signature move) */}
      <Section>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink-950 px-8 py-16 text-white sm:px-16 sm:py-20">
          <Phulkari className="inset-0 h-full w-full text-rust-400/[0.13]" />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-40%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,122,74,0.25),transparent_60%)]"
          />
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
              Come do something with us
            </h2>
            <p className="mt-4 text-base leading-7 text-cream-200">
              There's always a spot in the group. Show up to a seva day, help
              plan the next gathering, or just ask us what's coming up; we'll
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

      {/* DAASHVAND */}
      <DaashvandCard />
    </>
  );
}
