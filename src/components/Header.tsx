"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/data/nav";
import { site } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // These pages open on ink, so the header joins them.
  const onInk = ["/", "/history", "/miri-piri", "/contact"].includes(pathname);
  const close = () => setOpen(false);
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <header
      className={`sticky top-0 z-30 ${onInk ? "on-dark bg-ink" : "bg-white text-ink"}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="wrap flex items-center justify-between gap-6 py-1.5">
        <Link href="/" onClick={close} aria-label={`${site.name}, home`} className="block">
          <Image
            src={onInk ? "/logo-flag.png" : "/logo-flag-sand.png"}
            alt=""
            width={onInk ? 640 : 1284}
            height={onInk ? 557 : 1110}
            sizes="100px"
            loading="eager"
            className="h-[70px] w-auto nav:h-[80px]"
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-[clamp(18px,2.2vw,36px)] nav:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={current(l.href)}
              className="inline-flex min-h-11 items-center font-medium decoration-2 underline-offset-8 hover:underline hover:decoration-sand aria-[current=page]:underline"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/daswand"
            aria-current={current("/daswand")}
            className={`btn min-h-[48px] px-6 ${onInk ? "bg-white text-ink hover:bg-sand" : "btn-ink"}`}
          >
            Daswand
          </Link>
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="btn btn-line min-h-[46px] px-5 nav:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Menu"
        hidden={!open}
        className="absolute inset-x-0 top-full bg-inherit h-[calc(100dvh-82px)] overflow-y-auto px-gutter pt-4 pb-10 nav:hidden [&[hidden]]:hidden"
      >
        <ul className="border-b border-current/25">
          {navLinks.map((l) => (
            <li key={l.href} className="border-t border-current/25">
              <Link
                href={l.href}
                onClick={close}
                aria-current={current(l.href)}
                className="flex min-h-[66px] items-center h3 aria-[current=page]:underline aria-[current=page]:decoration-sand aria-[current=page]:underline-offset-8"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/daswand" onClick={close} className={`btn mt-8 w-full ${onInk ? "btn-marigold" : "btn-ink"}`}>
          Daswand
        </Link>
      </nav>
    </header>
  );
}
