import type { EventItem } from "@/data/events";
import { Card } from "@/components/ui/Card";
import { monthDay, yearOf } from "@/lib/date";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <Card interactive className="flex h-full flex-col">
      <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-navy-50 text-navy-700">
        <span className="text-lg font-semibold leading-none">
          {monthDay(event.date)}
        </span>
        <span className="mt-0.5 text-xs font-medium text-navy-500">
          {yearOf(event.date)}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900">
        {event.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-saffron-600">
        {event.location}
      </p>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
        {event.description}
      </p>

      {event.link && (
        <a
          href={event.link}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-navy-900"
        >
          Details
          <span aria-hidden>→</span>
        </a>
      )}
    </Card>
  );
}
