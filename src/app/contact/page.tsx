import type { Metadata } from "next";
import { Figure } from "@/components/Figure";
import { photos } from "@/data/photos";
import { mailto, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Write to Sikh Youth of America at ${site.email}.`,
};

const enquiries = [
  {
    title: "Volunteering",
    text: "Help with exhibitions, book tables and documentaries. Tell us your name, age, city and state.",
    action: site.volunteerFormUrl ? "Open the sign-up form" : "Email about volunteering",
    href:
      site.volunteerFormUrl ??
      mailto("Volunteer sign-up", "Name:\nAge:\nCity and state:\nI would like to help with:\n"),
  },
  {
    title: "The archive",
    text: "Photographs, papers and recordings from the movement. Tell us what you hold and when it is from.",
    action: "Email about the archive",
    href: mailto("Contribution to the archive", "What I have:\nWhen it is from:\n"),
  },
  {
    title: "The magazine",
    text: "Questions about Deen Ke Het and Issue 01.",
    action: "Email about the magazine",
    href: mailto("Deen Ke Het magazine"),
  },
];

const column = "px-gutter md:pl-[clamp(36px,5.6vw,104px)] min-[1640px]:pr-[calc((100vw-1640px)/2+72px)]";

export default function ContactPage() {
  return (
    // One tall photo runs past both halves: the address on ink, the enquiries on white
    <section className="md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className={`on-dark bg-ink pt-[clamp(28px,5vw,88px)] pb-[clamp(44px,5.6vw,96px)] md:col-start-2 ${column}`}>
        <h1>Contact</h1>
        <p className="lead mt-5 max-w-[26em]">
          Write to us to volunteer, to add to the archive, or about the magazine.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="h2 fit-line mt-[clamp(28px,3.4vw,60px)] inline-block border-b-2 border-sand/50 pb-2 whitespace-nowrap text-sand hover:border-sand"
        >
          {site.email}
        </a>
        {site.instagram && (
          <p className="mt-5">
            <a href={site.instagram} className="link">
              Instagram
            </a>
          </p>
        )}
      </div>
      <Figure
        photo={photos.reader}
        eager
        frame="aspect-square md:aspect-auto md:h-full"
        position="object-[0%_60%]"
        sizes="(min-width: 768px) 60vw, 100vw"
        className="md:col-start-1 md:row-span-2 md:row-start-1"
      />
      <div className={`pt-[clamp(40px,4.4vw,76px)] pb-[clamp(56px,5.6vw,96px)] md:col-start-2 ${column}`}>
        <ul>
          {enquiries.map((e) => (
            <li
              key={e.title}
              className="grid gap-x-[clamp(20px,2.4vw,40px)] gap-y-3 border-t border-ink py-[clamp(24px,2.4vw,40px)] first:border-t-0 first:pt-0 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
            >
              <h2 className="h3">{e.title}</h2>
              <div>
                <p className="max-w-[30em]">{e.text}</p>
                <a href={e.href} className="link mt-2">
                  {e.action}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="border-t border-ink pt-[clamp(24px,2.4vw,40px)]">
          For a campus workshop, a speaker or anything else,{" "}
          <a
            href={mailto("Campus workshop or speaker")}
            className="underline decoration-sand decoration-2 underline-offset-4 hover:decoration-ink"
          >
            use the same address
          </a>
          .
        </p>
      </div>
    </section>
  );
}
