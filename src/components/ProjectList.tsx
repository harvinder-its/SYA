import Link from "next/link";
import { projects } from "@/data/about";

/** Every project as a ruled list: name, short description, kind. */
export function ProjectList() {
  return (
    <section className="wrap py-band">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <h2>Projects</h2>
        <Link href="/projects" className="link text-ink decoration-ink">
          All projects
        </Link>
      </div>
      <ul className="border-b-2 border-ink">
        {projects.map((p) => (
          <li
            key={p.slug}
            className="grid grid-cols-[1fr_auto] items-baseline gap-x-8 border-t-2 border-ink py-[clamp(14px,1.3vw,18px)] md:grid-cols-[1fr_1fr_auto] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(7rem,0.2fr)]"
          >
            <h3>
              <Link href={`/projects#${p.slug}`} className="decoration-2 underline-offset-[6px] hover:underline">
                {p.title}
              </Link>
            </h3>
            {/* Stand-in descriptions stay off Home until SYA sends the real ones */}
            <p className="max-md:hidden">{p.sampleText ? "" : p.text}</p>
            <p className="text-right font-semibold text-copper">{p.kind}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
