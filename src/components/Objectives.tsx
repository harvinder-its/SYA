import Image from "next/image";
import Link from "next/link";
import { objectives } from "@/data/about";
import { photos } from "@/data/photos";

/** Photo on the left half, the three objectives between rules on the right. */
export function Objectives() {
  return (
    <section className="wrap pt-band">
      <div className="photo-panel bg-mist">
        <div className="relative min-h-[clamp(240px,76vw,560px)] md:min-h-full">
          <Image
            src={photos.panels.src}
            alt={photos.panels.alt}
            fill
            sizes="(min-width: 768px) 80vw, 107vw"
            className="object-cover object-[40%_50%]"
          />
        </div>
        <div className="px-gutter py-[clamp(40px,5.4vw,92px)]">
          <h2>What we work toward</h2>
          <ul className="mt-9 mb-5">
            {objectives.map((o) => (
              <li key={o.title} className="border-t-2 border-ink py-6">
                <h3>{o.title}</h3>
                <p className="mt-2.5 max-w-[62ch]">{o.summary}</p>
              </li>
            ))}
          </ul>
          <Link href="/about#objectives" className="link text-ink decoration-ink">
            Read the full objectives
          </Link>
        </div>
      </div>
    </section>
  );
}
