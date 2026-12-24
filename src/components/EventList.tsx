import { events } from "@/data/events";
import { SampleTag } from "./SampleTag";

export function EventList() {
  return (
    <ul className="border-b border-ink">
      {events.map((e) => (
        <li key={e.title} className="cols items-baseline gap-y-1 border-t border-ink py-6">
          <p className="h3 text-copper md:col-span-3">{e.when}</p>
          <h3 className="md:col-span-5">
            {e.title}
            <SampleTag show={e.sample} />
          </h3>
          <p className="md:col-span-4">
            {e.place}. {e.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
