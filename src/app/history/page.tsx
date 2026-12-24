import type { Metadata } from "next";
import { Figure } from "@/components/Figure";
import { SampleTag } from "@/components/SampleTag";
import { history } from "@/data/history";
import { mailto } from "@/data/site";

export const metadata: Metadata = {
  title: "Our history",
  description: "The story of Sikh Youth of America, year by year.",
};

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");

/** The ink column. It holds still on the left while its year scrolls past. */
const spine =
  "on-dark flex flex-col justify-between gap-10 bg-ink px-gutter py-[clamp(28px,3.4vw,56px)] md:sticky md:top-[92px] md:h-[calc(100svh-92px)] md:max-h-[1000px] md:min-h-[480px] min-[1640px]:pl-[calc((100vw-1640px)/2+72px)]";
const spread = "bg-ink md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]";
const text = "px-gutter min-[1640px]:pr-[calc((100vw-1640px)/2+72px)]";

// Add a year in src/data/history.ts and it gets its own spread here. An entry
// marked `sample` with no photo is the founding story, shown at the top.
export default function HistoryPage() {
  const founding = history.find((e) => e.sample && !e.photo);
  const dated = history.filter((e) => e !== founding);
  const years = [...new Set(dated.map((e) => e.year))];
  return (
    <>
      <section className={spread}>
        <div className={`${spine} md:justify-center`}>
          <div>
            <h1>
              Our <br className="max-md:hidden" />
              history
            </h1>
            <p className="lead mt-6 max-w-[22em]">
              Book releases, floats and a first magazine. SYA’s story, year by year.
            </p>
          </div>
          <nav aria-label="Years">
            <ul className="max-md:flex max-md:gap-x-8 md:border-b md:border-white/30">
              {years.map((y) => (
                <li key={y} className="md:border-t md:border-white/30">
                  <a
                    href={`#y${y}`}
                    className="h3 flex min-h-11 items-center hover:text-sand max-md:underline max-md:decoration-sand max-md:decoration-2 max-md:underline-offset-8 md:py-4"
                  >
                    {y}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {founding && (
          <div
            className={`flex flex-col justify-center gap-12 bg-sand py-[clamp(40px,5vw,84px)] text-ink md:min-h-[calc(100svh-92px)] ${text}`}
          >
            <p lang="pa" aria-hidden className="pa-1">
              ਸਿੱਖ ਯੂਥ <br />
              ਆਫ <br />
              ਅਮਰੀਕਾ
            </p>
            <div>
              <h2>
                {founding.title}
                <SampleTag show={founding.sample} />
              </h2>
              <p className="lead mt-4 max-w-[28em]">{founding.text}</p>
            </div>
          </div>
        )}
      </section>

      {years.map((year) => {
        const entries = dated.filter((e) => e.year === year);
        return (
          <section key={year} id={`y${year}`} className={`${spread} md:scroll-mt-[92px]`}>
            <div className={spine}>
              <h2 className="display text-sand!">{year}</h2>
              <ol className="border-b border-white/30 max-md:hidden">
                {entries.map((e) => (
                  <li key={e.title}>
                    <a
                      href={`#${slug(e.title)}`}
                      className="grid grid-cols-[minmax(0,1fr)] gap-x-5 border-t border-white/30 py-3.5 hover:text-sand lg:grid-cols-[6.5em_minmax(0,1fr)]"
                    >
                      <span className="text-sand">{e.date ?? year}</span>
                      <span>{e.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            <ol className="bg-white md:pt-[clamp(48px,6vw,104px)]">
              {entries.map((e) => (
                <li key={e.title} id={slug(e.title)} className="pb-[clamp(64px,8vw,136px)] md:scroll-mt-[92px]">
                  {e.photo && (
                    <Figure
                      photo={e.photo}
                      frame={e.tall ? "aspect-[4/5]" : "aspect-[4/3] md:aspect-[7/6]"}
                      sizes="(min-width: 768px) 80vw, 130vw"
                    />
                  )}
                  <div className={`pt-[clamp(24px,2.6vw,44px)] ${text}`}>
                    {e.date && <p className="lead text-copper">{e.date}</p>}
                    <h3 className="mt-1">
                      {e.title}
                      <SampleTag show={e.sample} />
                    </h3>
                    <p className="lead mt-4 max-w-[30em]">{e.text}</p>
                    {e.more && (
                      <div className="mt-[clamp(28px,3vw,52px)] grid grid-cols-2 gap-[clamp(12px,1.4vw,24px)]">
                        {e.more.map((m) => (
                          <Figure key={m.src} photo={m} frame="aspect-[4/3]" sizes="(min-width: 768px) 26vw, 46vw" />
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      <section className="bg-sand text-ink">
        <div className="wrap cols items-end gap-y-8 py-band">
          <h2 className="md:col-span-7">Were you there?</h2>
          <div className="md:col-span-4 md:col-start-9">
            <p className="lead mb-6">Send us photographs, papers or recordings, and help fill in the years.</p>
            <a href={mailto("SYA history")} className="btn btn-ink">
              Write to us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
