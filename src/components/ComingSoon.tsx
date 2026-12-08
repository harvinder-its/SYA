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
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[26rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),transparent_65%)]"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-royal-600">
          <span className="h-1.5 w-1.5 rounded-full bg-saffron-500" />
          Coming soon
        </span>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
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
            className="inline-flex items-center justify-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900"
          >
            <span aria-hidden>←</span> Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
