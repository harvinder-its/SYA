// TODO: PENDING — replace with real SYA event data.
// Placeholders below so the Events page and home preview render with realistic copy.

export interface EventItem {
  /** ISO date, e.g. "2026-04-18" */
  date: string;
  title: string;
  location: string;
  description: string;
  /** Optional external details page. */
  link?: string;
  /** Marks this event as a past highlight rather than upcoming. */
  past?: boolean;
}

export const upcomingEvents: EventItem[] = [
  {
    date: "2027-01-23",
    title: "Winter Seva Drive",
    location: "New Jersey, USA",
    description:
      "A hands-on service day where volunteers cook, pack, and deliver warm meals to families in need across the tri-state area.",
  },
  {
    date: "2027-03-07",
    title: "National Youth Summit",
    location: "Chicago, USA",
    description:
      "Our flagship annual gathering with leadership workshops, dharma panels, and networking for Sikh students across the country.",
  },
  {
    date: "2027-04-11",
    title: "Campus Outreach Day",
    location: "Palo Alto, USA",
    description:
      "Students and young professionals connect over faith, culture, and community at our spring outreach meet-up.",
  },
];

// Keep minimal on purpose — only shown on the Events page.
export const pastHighlights: EventItem[] = [
  {
    date: "2026-11-15",
    title: "Holiday Seva & Food Drive",
    location: "Pittsburgh, USA",
    description:
      "Members distributed thousands of groceries to local shelters ahead of the winter holidays.",
    past: true,
  },
  {
    date: "2026-09-20",
    title: "Youth Leadership Bootcamp",
    location: "New Jersey, USA",
    description:
      "A weekend intensive where a new generation of student leaders built real, campus-based service projects.",
    past: true,
  },
];
