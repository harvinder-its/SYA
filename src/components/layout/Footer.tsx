import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SocialIcon } from "@/components/SocialIcon";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { socialLinks } from "@/data/social";
import { navLinks } from "@/data/nav";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Blurb + logo */}
          <div>
            <div className="flex items-center gap-2.5">
              <Logo variant="dark" size={44} />
              <span className="text-[15px] font-semibold tracking-tight text-white">
                {site.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              {site.aboutSummary}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="md:justify-self-center">
            <h3 className="text-sm font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500"
                >
                  Home
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social + contact */}
          <div className="md:justify-self-end">
            <h3 className="text-sm font-semibold text-white">Connect</h3>
            <div className="mt-4 flex items-center gap-4">
              {socialLinks.map((link) => (
                <SocialIcon
                  key={link.label}
                  link={link}
                  className="h-5 w-5"
                  colorClass="text-slate-400"
                  hoverColorClass="hover:text-white"
                />
              ))}
            </div>
            <div className="mt-5 space-y-1.5 text-sm text-slate-400">
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </p>
              <p>{site.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p>
            Design &amp; Developed by{" "}
            <a
              href="http://thehawktech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500"
            >
              The Hawk Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
