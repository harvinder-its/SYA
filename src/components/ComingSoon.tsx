import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface ComingSoonProps {
  title: string;
  message: string;
  /** Optional primary action, e.g. a mailto or route. */
  actionLabel?: string;
  actionHref?: string;
}

export function ComingSoon({ title, message, actionLabel, actionHref }: ComingSoonProps) {
  return (
    <section className="parchment relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[26rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(180,90,42,0.08),transparent_65%)]"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-cream-200 bg-cream-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-rust-600">
          <span className="h-1.5 w-1.5 rounded-full bg-rust-500" />
          Coming soon
        </span>
        <h1 className="mt-6 font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-ink-500 sm:text-lg sm:leading-8">
          {message}
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          {actionLabel && actionHref && (
            <Button variant="primary" size="lg" href={actionHref}>
              {actionLabel}
            </Button>
          )}
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1 text-sm font-semibold text-ink-500 hover:text-ink-900"
          >
            <span aria-hidden>←</span> Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
