export interface SyaEvent {
  when: string;
  title: string;
  place: string;
  text: string;
  /** Stand-in entry. Shows a "Sample" tag until SYA confirms it. */
  sample?: boolean;
}

// TODO: PENDING. Every entry here is a stand-in. Replace with confirmed events.
export const events: SyaEvent[] = [
  {
    when: "April",
    title: "Sikh Day Parade",
    place: "New York",
    text: "Float, exhibition and book table.",
    sample: true,
  },
  {
    when: "June",
    title: "Shaheedi smagam",
    place: "Gurdwara to be confirmed",
    text: "An evening in memory of the shaheeds of June 1984.",
    sample: true,
  },
  {
    when: "September",
    title: "Campus workshop and Q&A",
    place: "East Coast college to be confirmed",
    text: "A speaker session with a Sikh Student Association.",
    sample: true,
  },
  {
    when: "November",
    title: "Nagar kirtan",
    place: "Yuba City, California",
    text: "Float, exhibition tent and book table.",
    sample: true,
  },
];
