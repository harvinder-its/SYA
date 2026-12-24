import type { Metadata } from "next";
import Link from "next/link";
import { Events } from "@/components/Events";
import { Figure } from "@/components/Figure";
import { photos } from "@/data/photos";
import { mailto, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Volunteer with Sikh Youth of America: exhibitions, book tables, documentary screenings and campus workshops.",
};

const tasks = [
  "Set up exhibitions at parades and nagar kirtans",
  "Run book tables at gurdwaras",
  "Show documentaries at gurdwaras",
  "Bring workshops and speakers to campus",
];

export default function GetInvolvedPage() {
  const form = site.volunteerFormUrl;
  return (
    <>
      <section className="grid md:grid-cols-2">
        <div className="flex flex-col justify-center gap-[clamp(20px,2.2vw,36px)] px-gutter pt-[clamp(32px,4.4vw,76px)] pb-[clamp(36px,5vw,80px)] min-[1640px]:pl-[calc((100vw-1640px)/2+72px)]">
          <h1>Get involved</h1>
          <div>
            <p className="lead max-w-[28em]">
              Help set up exhibitions, table at gurdwaras, and show documentaries. Volunteers are aged 15 to 40.
            </p>
            <a href="#signup" className="btn btn-ink mt-7">
              Sign up to volunteer
            </a>
          </div>
        </div>
        <Figure
          photo={photos.tent}
          eager
          frame="aspect-[4/3] md:aspect-[8/7]"
          position="object-[45%_72%]"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </section>

      <section className="wrap cols items-end gap-y-10 py-band">
        <div className="md:col-span-8">
          <h2>What volunteers do</h2>
          <ul className="mt-8 border-b border-ink">
            {tasks.map((t) => (
              <li key={t} className="h3 border-t border-ink py-[clamp(18px,2vw,32px)] text-ink">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <Figure
          photo={photos.bookTable}
          frame="aspect-[4/3] md:aspect-[3/4]"
          sizes="(min-width: 768px) 45vw, 92vw"
          className="md:col-span-4"
        />
      </section>

      <section id="signup" className="bg-sand text-ink">
        <div className="wrap cols gap-y-10 py-band">
          <div className="md:col-span-6">
            <h2>Volunteer sign-up</h2>
            {form ? (
              <>
                <p className="lead mt-6">Fill in the form here, or open it in its own tab.</p>
                <a href={form} target="_blank" rel="noopener" className="link decoration-ink">
                  Open the form in a new tab
                </a>
              </>
            ) : (
              <p className="lead mt-6">Send us an email and we will write back.</p>
            )}
          </div>
          {form ? (
            <iframe
              src={`${form.split("?")[0]}?embedded=true`}
              title="Volunteer sign-up form"
              loading="lazy"
              className="h-[900px] w-full bg-white md:col-span-6"
            />
          ) : (
            <div className="md:col-span-5 md:col-start-8">
              <h3>In your email, tell us</h3>
              <ul className="mt-5 mb-8 border-b border-ink">
                {["Your name and age", "Your city and state", "What you would like to help with"].map((l) => (
                  <li key={l} className="border-t border-ink py-3.5">
                    {l}
                  </li>
                ))}
              </ul>
              <a
                href={mailto("Volunteer sign-up", "Name:\nAge:\nCity and state:\nI would like to help with:\n")}
                className="btn btn-ink"
              >
                Email to volunteer
              </a>
            </div>
          )}
        </div>
      </section>

      <Events id="events" />

      <section className="bg-mist">
        <Link
          href="/jobs"
          className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-[clamp(48px,5.4vw,92px)] text-ink"
        >
          <span className="h2">Looking for a role?</span>
          <span className="link decoration-ink">See job opportunities</span>
        </Link>
      </section>
    </>
  );
}
