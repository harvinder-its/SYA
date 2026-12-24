import Image from "next/image";
import Link from "next/link";
import { footerLinks } from "@/data/nav";
import { mailto, site } from "@/data/site";

const item = "inline-flex min-h-11 items-center underline-offset-[6px] hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-ink">
      <div className="wrap pt-band pb-8">
        <p lang="pa" className="pa-2 text-sand">
          {site.mottoGurmukhi}
        </p>
        <div className="cols mt-[clamp(48px,6vw,96px)] gap-y-10">
          <Image
            src="/logo-flag.png"
            alt={site.name}
            width={640}
            height={555}
            sizes="170px"
            className="h-auto w-[150px] md:col-span-4 lg:col-span-3"
          />
          <div className="grid grid-cols-2 gap-5 md:col-span-8 lg:col-span-6">
            {footerLinks.map((group) => (
              <ul key={group[0].href}>
                {group.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={item}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div className="flex flex-col items-start md:col-span-8 md:col-start-5 lg:col-span-3 lg:col-start-10">
            <a href={mailto("Hello from the website")} className={item}>
              {site.email}
            </a>
            {site.instagram && (
              <a href={site.instagram} className={item}>
                Instagram
              </a>
            )}
          </div>
        </div>
        <div className="small mt-16 flex flex-wrap items-center justify-between gap-x-8 border-t border-white/25 pt-4">
          <p>© 2026 {site.name}</p>
          <p>
            Design &amp; Developed by{" "}
            <a
              href="http://thehawktech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              The Hawk Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
