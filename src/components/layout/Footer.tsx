import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SocialIcon } from "@/components/SocialIcon";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { Phulkari } from "@/components/decor/Phulkari";
import { socialLinks } from "@/data/social";
import { navLinks } from "@/data/nav";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-cream-200">
      {/* Signature phulkari corner, echoing the hero */}
      <Phulkari className="inset-0 h-full w-full text-rust-400/[0.12]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Blurb + logo */}
          <div>
            <div className="flex items-center gap-2.5">
              <Logo variant="dark" size={44} />
              <span className="text-[15px] font-semibold tracking-tight text-cream-50">
                {site.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink-300">
              {site.aboutSummary}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="md:justify-self-center">
            <h3 className="text-sm font-semibold text-cream-50">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-ink-300 transition-colors hover:text-cream-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-500"
                >
                  Home
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-300 transition-colors hover:text-cream-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social + contact */}
          <div className="md:justify-self-end">
            <h3 className="text-sm font-semibold text-cream-50">Connect</h3>
            <div className="mt-4 flex items-center gap-4">
              {socialLinks.map((link) => (
                <SocialIcon
                  key={link.label}
                  link={link}
                  className="h-5 w-5"
                  colorClass="text-ink-300"
                  hoverColorClass="hover:text-cream-50"
                />
              ))}
            </div>
            <div className="mt-5 space-y-1.5 text-sm text-ink-300">
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-cream-50"
                >
                  {site.email}
                </a>
              </p>
              <p>{site.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p>
            Design &amp; Developed by{" "}
            <a
              href="http://thehawktech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-200 transition-colors hover:text-cream-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-500"
            >
              The Hawk Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
