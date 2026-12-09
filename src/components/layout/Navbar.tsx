"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { navLinks } from "@/data/nav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Over the warm parchment hero (top of home, menu closed) the bar is
  // transparent and links read ink. Once scrolled — or when the mobile menu
  // is open — the bar turns solid cream and everything settles into dark-on-cream.
  const overHero = !scrolled && !open && pathname === "/";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300",
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-cream-200/80 bg-cream-50/90 shadow-[0_4px_24px_-12px_rgba(20,27,40,0.18)] backdrop-blur-xl",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 lg:h-[72px]"
      >
        <Link
          href="/"
          aria-label="Sikh Youth of America, home"
          className="rounded-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {/* Both the warm hero and the scrolled cream bar are light surfaces,
              so the navy "light" logo reads in both. */}
          <Logo variant="light" size={overHero ? 56 : 48} />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors duration-200",
                  overHero
                    ? active
                      ? "text-ink-900"
                      : "text-ink-600/80 hover:text-ink-900"
                    : active
                      ? "bg-cream-100 text-rust-600"
                      : "text-ink-700 hover:bg-cream-100 hover:text-ink-900",
                )}
              >
                {link.label}
                {/* Active marker */}
                {active && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full",
                      overHero ? "bg-rust-500" : "bg-ink-900",
                    )}
                  />
                )}
              </Link>
            );
          })}
          <div className="ml-3">
            <Button variant="accent" size="sm" href="/get-involved">
              Join
            </Button>
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden",
            overHero ? "text-ink-900 hover:bg-cream-100" : "text-ink-800 hover:bg-cream-100",
          )}
        >
          <span className="relative flex h-4 w-5 flex-col justify-between">
            <span
              className={cn(
                "h-0.5 w-full rounded bg-current transition-all duration-300",
                open && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-full rounded bg-current transition-all duration-300",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-full rounded bg-current transition-all duration-300",
                open && "-translate-y-[7px] -rotate-45",
              )}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t bg-cream-50 transition-all duration-300 md:hidden",
          open ? "max-h-96 border-cream-200" : "max-h-0 border-transparent",
        )}
      >
        <div className="space-y-1 px-6 py-4">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                  active
                    ? "bg-cream-100 text-rust-600"
                    : "text-ink-700 hover:bg-cream-100 hover:text-ink-900",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Button variant="accent" size="md" href="/get-involved" className="w-full">
              Join
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
