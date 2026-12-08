// The three things we actually run on. Written in plain voice, not corporate.
export interface Value {
  title: string;
  description: string;
  icon: "seva" | "leadership" | "community";
}

export const values: Value[] = [
  {
    title: "Seva",
    description:
      "Service first, always. Whether it's a food drive on a Saturday or sitting with an elder who's had a rough week, we show up with our hands, not just our hearts.",
    icon: "seva",
  },
  {
    title: "Leadership",
    description:
      "We're building the next generation of Sikh leaders — the kind who don't wait to be asked. They plan, they lead, and they take the team with them.",
    icon: "leadership",
  },
  {
    title: "Community",
    description:
      "You're not the only Sikh on your campus or in your town. We make that clear. Big or small, every member has a seat at the table and a family that shows up.",
    icon: "community",
  },
];
