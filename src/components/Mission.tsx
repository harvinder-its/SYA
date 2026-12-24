import Image from "next/image";
import { mission } from "@/data/about";
import { archive } from "@/data/photos";

/**
 * The Akal Takht of 1858 rises through ਪਾਤਸ਼ਾਹੀ (sovereignty), the word at the
 * centre of SYA's mission, with the full statement beside it.
 */
export function Mission() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-sand text-ink md:block md:min-h-[70vw]">
      <div className="wrap pt-[clamp(60px,7vw,120px)]">
        <h2>Our mission</h2>
      </div>
      <p
        aria-hidden
        lang="pa"
        className="pa-mega order-2 text-center whitespace-nowrap text-white select-none max-md:mt-8 md:text-right"
      >
        ਪਾਤਸ਼ਾਹੀ
      </p>
      <div className="wrap cols relative z-10 max-md:mt-6 md:pb-[clamp(60px,7vw,120px)]">
        <div className="md:col-span-6 md:col-start-7">
          <p lang="pa" className="pa-3">
            {mission.gurmukhi}
          </p>
          <p className="lead mt-[clamp(20px,2.4vw,40px)] max-w-[32em]">{mission.english}</p>
          <p className="small mt-[clamp(24px,3vw,52px)]">{archive.beato.credit}</p>
        </div>
      </div>
      <Image
        src="/photos/akal-takht-cutout.webp"
        alt={archive.beato.alt}
        width={1900}
        height={2269}
        sizes="(min-width: 768px) 48vw, 100vw"
        className="relative order-3 -mt-[25vw] h-auto w-full md:absolute md:bottom-0 md:left-0 md:mt-0 md:w-[47vw]"
      />
    </section>
  );
}
