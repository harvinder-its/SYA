import type { Metadata } from "next";
import { Daswand } from "@/components/Daswand";
import { Figure } from "@/components/Figure";
import { photos } from "@/data/photos";
import { GiveForm } from "./GiveForm";

export const metadata: Metadata = {
  title: "Daswand",
  description: "Give your daswand to support the magazine, the archive, the exhibitions and the youth who run them.",
};

const uses = [
  "The magazine and Panthic literature",
  "The archive and documentaries",
  "Parade and nagar kirtan exhibitions",
  "Campus programming and volunteer training",
];

export default function DaswandPage() {
  return (
    <>
      <Daswand as="h1" href="#give" />

      <section id="give" className="on-dark bg-ink">
        <div className="wrap cols gap-y-10 py-band">
          <div className="md:col-span-5">
            <h2>Give now</h2>
            {/* TODO: PENDING. Payment provider and tax status, both from SYA. */}
            <p className="lead mt-6 max-w-[26em]">
              Online payment is not open yet. The button starts an email to us, and we will take it from there.
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <GiveForm />
          </div>
        </div>
      </section>

      {/* Upright rules again, one for each use */}
      <section className="wrap py-band">
        <h2>Where it goes</h2>
        <ul className="mt-[clamp(32px,4vw,64px)] grid gap-y-10 min-[360px]:grid-cols-2 lg:grid-cols-4">
          {uses.map((u) => (
            <li
              key={u}
              className="h3 flex min-h-[clamp(150px,17vw,280px)] items-end border-l border-ink pr-5 pl-[clamp(14px,1.5vw,26px)] text-ink"
            >
              {u}
            </li>
          ))}
        </ul>
        <Figure
          photo={photos.together}
          frame="mt-[clamp(40px,5vw,84px)] aspect-[4/3] md:aspect-[2.2/1]"
          position="object-[50%_62%]"
          sizes="(min-width: 1640px) 1496px, 92vw"
        />
      </section>
    </>
  );
}
