import type { Metadata } from "next";
import Link from "next/link";
import { Daswand } from "@/components/Daswand";
import { Events } from "@/components/Events";
import { Figure } from "@/components/Figure";
import { HistoryPhoto } from "@/components/HistoryPhoto";
import { Magazine } from "@/components/Magazine";
import { Mission } from "@/components/Mission";
import { Objectives } from "@/components/Objectives";
import { ProjectList } from "@/components/ProjectList";
import { SampleTag } from "@/components/SampleTag";
import { history } from "@/data/history";
import { archive, photos } from "@/data/photos";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: site.name },
  description: site.summary,
};

export default function HomePage() {
  return (
    <>
      {/* First screen: the call on ink, the next generation beside it */}
      <section className="on-dark bg-ink md:grid md:min-h-[max(600px,min(calc(100svh-92px),980px))] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,53fr)_minmax(0,47fr)]">
        <div className="flex flex-col justify-between gap-12 px-gutter pt-[clamp(28px,min(4.6vw,7.4svh),84px)] pb-[clamp(36px,3.6vw,60px)] min-[1640px]:pl-[calc((100vw-1640px)/2+72px)]">
          <div>
            <h1>
              Awaken and <br />
              mobilize <br />
              the sangat
            </h1>
            <p className="lead mt-[clamp(20px,2.2vw,36px)] max-w-[27em]">
              Sikh Youth of America brings young Sikhs together around the sovereignty Guru Sahib bestowed upon the
              Khalsa Panth.
            </p>
            <div className="mt-[clamp(28px,2.6vw,44px)] flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link href="/get-involved" className="btn btn-marigold">
                Volunteer with us
              </Link>
              <Link href="/projects" className="link">
                See the projects
              </Link>
            </div>
          </div>
          <p lang="pa" className="pa-3 text-sand max-md:hidden">
            {site.mottoGurmukhi}
          </p>
        </div>
        <Figure
          photo={photos.hero}
          eager
          frame="aspect-[10/11] md:aspect-auto md:h-full"
          position="object-[30%_30%]"
          sizes="(min-width: 1024px) 47vw, (min-width: 768px) 50vw, 100vw"
          className="md:h-full"
        />
      </section>

      <Mission />

      <Objectives />

      <ProjectList />

      <Magazine>
        <Link href="/projects#magazine" className="link mt-3 decoration-ink">
          About the magazine
        </Link>
      </Magazine>

      {/* Miri Piri */}
      <section className="py-band">
        <div className="wrap cols items-start gap-y-8">
          <Figure
            photo={archive.simpson}
            frame="aspect-[2472/1595]"
            sizes="(min-width: 768px) 66vw, 100vw"
            className="md:col-span-8"
          />
          <div className="md:col-span-4 md:pl-[1vw]">
            <h2>Miri Piri and Akal Takht Sahib</h2>
            <p className="lead mt-6">
              Two swords worn together teach that devotion and responsibility in the world belong to one life. Akal
              Takht Sahib, facing Sri Harmandir Sahib, is where that teaching took its seat.
            </p>
            <Link href="/miri-piri" className="link mt-4">
              Read more
            </Link>
          </div>
        </div>
      </section>

      {/* History: a strip that moves sideways */}
      <section className="bg-mist py-band">
        <div className="wrap mb-[clamp(32px,4vw,64px)] flex flex-wrap items-end justify-between gap-5">
          <h2>Our history</h2>
          <Link href="/history" className="link">
            Open the timeline
          </Link>
        </div>
        <ol className="timeline" tabIndex={0} aria-label="Timeline, scrolls sideways">
          {history.map((e) => (
            <li key={e.title} className="border-t border-ink pt-4">
              <p className="h2 text-ink">{e.year}</p>
              <p className="small min-h-6">{e.date}</p>
              <HistoryPhoto event={e} frame="mt-5 aspect-[4/3]" sizes="400px" />
              <h3 className="mt-5">
                {e.title}
                <SampleTag show={e.sample} />
              </h3>
              <p className="mt-2">{e.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Daswand href="/daswand" />

      {/* Volunteer */}
      <section className="bg-mist">
        <div className="wrap py-band">
          <Figure
            photo={photos.team}
            frame="aspect-[4/3] md:aspect-[2/1]"
            position="object-[50%_55%]"
            sizes="(min-width: 1640px) 1496px, 92vw"
          />
          <div className="cols mt-[clamp(32px,4.4vw,72px)] items-end gap-y-6">
            <h2 className="md:col-span-7">Stand with the youth who do the work</h2>
            <div className="md:col-span-5">
              <p className="lead">
                Set up exhibitions, table at gurdwaras, show documentaries. Open to volunteers aged 15 to 40.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Link href="/get-involved#signup" className="btn btn-ink">
                  Sign up to volunteer
                </Link>
                <Link href="/jobs" className="link">
                  Job opportunities
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Events />
    </>
  );
}
