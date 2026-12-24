import type { Metadata } from "next";
import Link from "next/link";
import { Figure } from "@/components/Figure";
import { Mission } from "@/components/Mission";
import { Objectives } from "@/components/Objectives";
import { objectives } from "@/data/about";
import { photos } from "@/data/photos";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "The mission and objectives of Sikh Youth of America, in English and Punjabi.",
};

const inline = "underline decoration-sand decoration-[0.07em] underline-offset-[0.14em] hover:decoration-ink";

export default function AboutPage() {
  const [education, awareness, community] = objectives;
  return (
    <>
      {/* The sangat first, then the name on an ink slab that steps into the photo */}
      <section className="pb-band">
        <Figure
          photo={photos.inHall}
          eager
          frame="aspect-[4/3] md:aspect-[2.1/1]"
          position="object-[50%_78%]"
          sizes="100vw"
        />
        <div className="wrap">
          <div className="on-dark relative -mt-[clamp(40px,7vw,120px)] bg-ink px-[clamp(20px,4.2vw,72px)] py-[clamp(36px,4.6vw,76px)] max-md:-mx-gutter md:w-[72%]">
            <h1>
              <span lang="pa" className="pa-2 block text-sand">
                {site.nameGurmukhi}
              </span>
              <span className="mt-2 block">About us</span>
            </h1>
            <p className="lead mt-[clamp(20px,2.2vw,36px)] max-w-[34em]">{site.summary}</p>
          </div>
        </div>
      </section>

      <Mission />

      <Objectives />

      {/* The full list, set like a broadsheet: the short list across the top, the long ones side by side */}
      <section id="objectives" className="wrap py-band">
        <h2>The objectives in full</h2>
        <article className="mt-7 border-t-2 border-ink pt-7 pb-[clamp(36px,4vw,64px)] lg:grid lg:grid-cols-4 lg:gap-x-[clamp(28px,3vw,52px)]">
          <h3>{education.title}</h3>
          <ul className="max-lg:mt-7 lg:col-span-3 lg:grid lg:grid-cols-3 lg:gap-x-[clamp(28px,3vw,52px)]">
            {education.points.map((p) => (
              <li key={p} className="border-t border-rule py-4 lg:border-t-0 lg:border-l lg:py-0 lg:pl-5">
                {p}
              </li>
            ))}
          </ul>
        </article>
        <div className="border-t-2 border-ink md:grid md:grid-cols-2">
          {[awareness, community].map((o) => (
            <article
              key={o.title}
              className="border-ink pt-7 max-md:not-first:mt-12 max-md:not-first:border-t-2 md:first:pr-[clamp(24px,3.4vw,60px)] md:last:border-l md:last:pl-[clamp(24px,3.4vw,60px)]"
            >
              <h3>{o.title}</h3>
              <ul className="mt-7">
                {o.points.map((p) => (
                  <li key={p} className="border-t border-rule py-4">
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap cols items-center gap-y-10 py-band">
          <p className="h2 text-ink md:col-span-7">
            The objectives become{" "}
            <Link href="/projects" className={inline}>
              projects
            </Link>
            . The projects need{" "}
            <Link href="/get-involved" className={inline}>
              volunteers
            </Link>
            .
          </p>
          <Figure
            photo={photos.fifthAvenue}
            frame="aspect-[4/3]"
            sizes="(min-width: 768px) 38vw, 92vw"
            className="md:col-span-5"
          />
        </div>
      </section>
    </>
  );
}
