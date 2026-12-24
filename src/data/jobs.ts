export interface Job {
  title: string;
  location: string;
  /** e.g. "Part-time", "Internship" */
  type: string;
  description: string;
  /** Stand-in entry. Shows a "Sample" tag until SYA confirms it. */
  sample?: boolean;
}

// TODO: PENDING. Both roles are stand-ins. Replace them, or empty the list to
// show "No open roles right now".
export const jobs: Job[] = [
  {
    title: "Archive assistant",
    location: "Remote",
    type: "Part-time",
    description: "Scan documents, label recordings and prepare subtitles for the Archive Project.",
    sample: true,
  },
  {
    title: "Campus coordinator",
    location: "East Coast",
    type: "Part-time",
    description: "Work with Sikh Student Associations to plan workshops, discussions and speaker sessions.",
    sample: true,
  },
];
