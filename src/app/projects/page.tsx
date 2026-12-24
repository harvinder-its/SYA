import type { Metadata } from "next";
import Image from "next/image";
import { Figure } from "@/components/Figure";
import { Magazine } from "@/components/Magazine";
import { SampleTag } from "@/components/SampleTag";
import { archiveWork, projects, type Project } from "@/data/about";
import { archive, photos } from "@/data/photos";
import { mailto } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "The magazine, the archive, exhibitions, campus programming and more from Sikh Youth of America.",
};

const get = (slug: string) => projects.find((p) => p.slug === slug)!;

function Text({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <p className={className}>
      {p.text}
      <SampleTag show={p.sampleText} />
    </p>
  );
}

export default function ProjectsPage() {
  const film = get("documentary");
  // West on the left, east on the right, as on a map.
  const coasts = [
    { p: get("yuba-city"), place: "Yuba City", position: "object-[50%_70%]" },
    { p: get("nyc-parade"), place: "New York", position: "object-[20%_50%]" },
  ];
  const college = get("college");
  return (
    <>
      <section className="wrap pt-[clamp(20px,2vw,36px)] pb-[clamp(48px,4.6vw,80px)]">
        <div className="grid items-center gap-x-[clamp(20px,2.4vw,40px)] gap-y-4 md:grid-cols-12">
          <h1 className="md:col-span-4">Projects</h1>
          <p className="lead text-balance md:col-span-8">
            A magazine, an archive, a film, exhibitions and campus programming, from New York to Yuba City.
          </p>
        </div>
        <Image
          src={photos.womenReading.src}
          alt={photos.womenReading.alt}
          width={1800}
          height={890}
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="mt-[clamp(24px,2.2vw,40px)] h-auto w-full max-md:aspect-[4/3] max-md:object-cover max-md:object-right"
        />
      </section>

      <Magazine id="magazine">
        {/* TODO: PENDING. Swap for the link to read or order once SYA sends it. */}
        <a href={mailto("Deen Ke Het magazine")} className="btn btn-ink mt-6">
          Ask about the magazine
        </a>
      </Magazine>

      {/* A drawer of folders, one for each kind of work */}
      <section id="archive" className="wrap py-band">
        <div className="cols items-end gap-y-6">
          <h2 className="md:col-span-7">The Archive Project</h2>
          <p className="lead md:col-span-5">
            What the movement recorded, wrote and photographed, gathered in one place and opened to the public.
          </p>
        </div>
        <div className="mt-[clamp(36px,5vw,84px)]">
          <ol>
            {archiveWork.map((w, i) => (
              <li key={w} className={`folder folder-${i + 1}`}>
                <p className="h3">{w}</p>
              </li>
            ))}
          </ol>
          <div className="on-dark flex flex-wrap items-center justify-between gap-x-12 gap-y-6 bg-ink px-[clamp(20px,3vw,48px)] py-[clamp(32px,4vw,64px)]">
            <p className="h3 max-w-[24em]">Do you hold photographs, papers or recordings from the movement?</p>
            <a href={mailto("Contribution to the archive")} className="btn btn-marigold">
              Contribute to the archive
            </a>
          </div>
        </div>
      </section>

      {/* The film as a poster */}
      <section id="documentary" className="on-dark bg-night">
        <div className="relative h-[clamp(340px,54vw,980px)]">
          <Image
            src="/photos/akal-takht-square-ink.jpg"
            alt={archive.square.alt}
            fill
            sizes="(min-width: 768px) 100vw, 120vw"
            className="object-cover object-[58%_46%]"
          />
        </div>
        <div>
          <div className="wrap cols items-end gap-y-5 pt-[clamp(28px,3vw,52px)] pb-[clamp(48px,5.6vw,96px)]">
            <div className="md:col-span-8">
              <p className="lead mb-2 text-sand">{film.kind}</p>
              <h2>Battle of Amritsar</h2>
            </div>
            <div className="md:col-span-4">
              <Text p={film} className="lead [&>span]:text-sand" />
              <p className="small mt-4">{archive.square.credit}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Two coasts side by side */}
      <section className="py-band">
        <h2 className="wrap">On both coasts</h2>
        <div className="mt-[clamp(28px,3.4vw,56px)] grid gap-x-[clamp(12px,1.4vw,24px)] gap-y-14 md:grid-cols-2">
          {coasts.map(({ p, place, position }, i) => (
            <article key={p.slug} id={p.slug}>
              <Figure
                photo={p.photo}
                frame="aspect-[4/3] md:aspect-[1/1]"
                position={position}
                sizes="(min-width: 768px) 68vw, 100vw"
              />
              <div
                className={`px-gutter pt-6 ${i === 0 ? "min-[1640px]:pl-[calc((100vw-1640px)/2+72px)]" : "md:pl-0"}`}
              >
                <p aria-hidden className="h2 text-ink">
                  {place}
                </p>
                <h3 className="mt-4">{p.title}</h3>
                <Text p={p} className="mt-2 max-w-[32em]" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The quieter work: rooms, offices and data */}
      <section className="bg-mist">
        <div className="wrap cols gap-y-14 py-band">
          <article id="college" className="md:col-span-7">
            <Figure
              photo={college.photo}
              frame="aspect-[4/3] mb-6"
              position="object-[50%_70%]"
              sizes="(min-width: 768px) 54vw, 92vw"
            />
            <h2>{college.title}</h2>
            <Text p={college} className="lead mt-4 max-w-[30em]" />
          </article>
          <div className="flex flex-col justify-between gap-14 md:col-span-4 md:col-start-9">
            {[get("diaspora-mapping"), get("lobbying")].map((p) => (
              <article key={p.slug} id={p.slug} className="border-t-2 border-ink pt-6">
                <p className="text-copper">{p.kind}</p>
                <h2 className="mt-1">{p.title}</h2>
                <Text p={p} className="lead mt-5" />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
