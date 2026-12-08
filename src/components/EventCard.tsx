import type { EventItem } from "@/data/events";
import { Card } from "@/components/ui/Card";
import { monthDay, yearOf } from "@/lib/date";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <Card
      interactive
      className="group flex h-full flex-col border-slate-200/80 shadow-sm shadow-slate-900/5"
    >
      <div className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-royal-600 text-white shadow-md shadow-navy-700/25">
        <span className="text-lg font-bold leading-none">{monthDay(event.date)}</span>
        <span className="mt-0.5 text-xs font-medium text-royal-200">{yearOf(event.date)}</span>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-slate-900">
        {event.title}
      </h3>
      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-saffron-600">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-3.5 w-3.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 21s-7-5.1-7-11a7 7 0 1 1 14 0c0 5.9-7 11-7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        {event.location}
      </p>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{event.description}</p>

      {event.link && (
        <a
          href={event.link}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-royal-600 hover:text-royal-700"
        >
          Details
          <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
            →
          </span>
        </a>
      )}
    </Card>
  );
}
