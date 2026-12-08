// TODO: PENDING — final copy for the three core values.
export interface Value {
  title: string;
  description: string;
  icon: "seva" | "leadership" | "community";
}

export const values: Value[] = [
  {
    title: "Service",
    description:
      "Seva is at the heart of who we are. We show up for people in need — through food drives, shelter work, and hands-on community care.",
    icon: "seva",
  },
  {
    title: "Leadership",
    description:
      "We develop confident, capable young Sikhs who lead in school, work, and the community — and lift others as they grow.",
    icon: "leadership",
  },
  {
    title: "Community",
    description:
      "We build a supportive, nationwide family where every member belongs, learns, and grows together.",
    icon: "community",
  },
];
