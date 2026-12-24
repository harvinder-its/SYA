import { EventList } from "./EventList";

/** The events list with its heading, the same on Home and Get involved. */
export function Events({ id }: { id?: string }) {
  return (
    <section id={id} className="wrap py-band">
      <h2 className="mb-[clamp(28px,3.4vw,56px)]">Where to find us</h2>
      <EventList />
    </section>
  );
}
