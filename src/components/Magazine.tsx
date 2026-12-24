import type { ReactNode } from "react";
import { photos } from "@/data/photos";
import { Figure } from "./Figure";

const pages = [photos.magazineCover, photos.magazineSpread, photos.magazinePage, photos.magazineBack];

/** Deen Ke Het. One design on Home and Projects; only the action differs. */
export function Magazine({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="bg-sand text-ink">
      <div className="wrap py-band">
        <div className="cols items-end gap-y-8">
          <h2 className="md:col-span-7">
            <span lang="pa" className="pa-1 block">
              ਦੀਨ ਕੇ ਹੇਤ
            </span>
            <span className="h3 mt-2 block">Deen Ke Het, the magazine</span>
          </h2>
          <div className="md:col-span-5">
            <p className="lead">Issue 01, 15 June 2024. Forty years of the Battle of Amritsar.</p>
            {children}
          </div>
        </div>
        <ul className="mt-[clamp(36px,5vw,80px)] grid grid-cols-2 gap-[clamp(12px,1.6vw,28px)] md:grid-cols-4">
          {pages.map((m) => (
            <li key={m.src}>
              <Figure photo={m} frame="aspect-[2/3]" sizes="(min-width: 768px) 25vw, 50vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
