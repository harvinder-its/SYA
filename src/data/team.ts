// TODO: PENDING — replace with real SYA leadership / team data.
// All names, roles, and bios below are placeholders so the About page
// renders with realistic structure. Swap this single file when the
// client sends the roster.

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Two-letter initials used for the avatar placeholder. */
  initials: string;
}

export const teamLeaders: TeamMember[] = [
  {
    name: "Aarav Kaur",
    role: "National President",
    bio: "Leads SYA's national vision and partner relationships across chapters.",
    initials: "AK",
  },
  {
    name: "Simran Gill",
    role: "VP, Programs",
    bio: "Designs the annual programming calendar from service days to the summit.",
    initials: "SG",
  },
  {
    name: "Harpreet Singh",
    role: "VP, Chapters",
    bio: "Helps student and professional chapters launch and grow in new cities.",
    initials: "HS",
  },
  {
    name: "Ishika Sandhu",
    role: "Director of Outreach",
    bio: "Runs campus and community engagement that brings new members in.",
    initials: "IS",
  },
];

export const teamBoard: TeamMember[] = [
  {
    name: "Dev Malhotra",
    role: "Treasurer",
    bio: "Keeps SYA's operations transparent and its grants on track.",
    initials: "DM",
  },
  {
    name: "Nisha Batra",
    role: "Secretary",
    bio: "Coordinates communication between the board and every chapter.",
    initials: "NB",
  },
  {
    name: "Jasdeep Nijjar",
    role: "Service Lead",
    bio: "Organizes the seva days and food drives that anchor our calendar.",
    initials: "JN",
  },
  {
    name: "Tara Arora",
    role: "Media & Design",
    bio: "Tells SYA's story across socials, events, and print.",
    initials: "TA",
  },
];

export const team = { leaders: teamLeaders, board: teamBoard };
