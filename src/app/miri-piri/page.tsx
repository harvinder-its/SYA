import type { Metadata } from "next";
import { Figure } from "@/components/Figure";
import { miriPiri } from "@/data/miriPiri";
import { archive } from "@/data/photos";

export const metadata: Metadata = {
  title: "Miri Piri and Akal Takht Sahib",
  description: miriPiri.intro,
};

export default function MiriPiriPage() {
  const { akalTakht, halves } = miriPiri;
  return (
    <>
      {/* The two swords open the page, side by side, on ink like the header */}
      <section className="on-dark bg-ink">
        <div className="wrap pt-[clamp(28px,3.4vw,60px)] pb-band">
          <div className="cols items-end gap-y-5">
            <h1 className="md:col-span-7">Miri Piri and Akal Takht Sahib</h1>
            <p className="lead md:col-span-5">{miriPiri.intro}</p>
          </div>
          {miriPiri.isDraft && (
            <p className="small mt-6 inline-block border border-dashed border-sand px-2.5 py-1 text-sand">
              Draft wording, awaiting SYA’s approval
            </p>
          )}
          <div className="mt-[clamp(32px,4vw,68px)] grid md:grid-cols-2">
            {halves.map((h, i) => (
              <div
                key={h.title}
                className={
                  i === 0
                    ? "pb-10 md:pr-[4vw] md:pb-0"
                    : "border-sand max-md:border-t max-md:pt-8 md:border-l md:pl-[4vw]"
                }
              >
                <p lang="pa" className="pa-display text-sand">
                  {h.gurmukhi}
                </p>
                <h2>{h.title}</h2>
                <p className="lead mt-3 max-w-[26em]">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap cols items-start gap-y-10 py-band">
        <Figure
          photo={archive.beato}
          frame="aspect-[5/6]"
          position="object-top"
          sizes="(min-width: 768px) 46vw, 92vw"
          className="md:col-span-6"
        />
        <div className="self-center md:col-span-5 md:col-start-8">
          <h2>
            <span lang="pa" className="pa-2 block text-copper">
              {akalTakht.gurmukhi}
            </span>
            <span className="h3 mt-2 block">{akalTakht.title}</span>
          </h2>
          <div className="lead mt-8 space-y-5">
            {akalTakht.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* The two seats, facing one another */}
      <section className="bg-mist">
        <div className="wrap grid gap-[clamp(28px,2.4vw,40px)] py-band md:grid-cols-[1.32fr_1fr]">
          <Figure
            photo={archive.bartlett}
            frame="aspect-[4/3] md:aspect-auto md:h-[clamp(300px,38vw,620px)]"
            position="object-[50%_60%]"
            sizes="(min-width: 768px) 54vw, 92vw"
          />
          <Figure
            photo={archive.simpson}
            frame="aspect-[4/3] md:aspect-auto md:h-[clamp(300px,38vw,620px)]"
            position="object-[38%_50%]"
            sizes="(min-width: 768px) 60vw, 107vw"
          />
        </div>
      </section>
    </>
  );
}
