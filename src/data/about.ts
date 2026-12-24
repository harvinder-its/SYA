import { archive, photos, type Photo } from "./photos";

// Mission, objectives and projects from SYA's document "Mission Statement SYA
// 4/29/25". Wording is SYA's, edited only for grammar and length. Names of
// people in charge, governance and funding notes are internal and left out.

export const mission = {
  gurmukhi:
    "ਗੁਰੂ ਸਾਹਿਬ ਵੱਲੋਂ ਖ਼ਾਲਸਾ ਪੰਥ ਨੂੰ ਬਖਸ਼ੀ ਪਾਤਸ਼ਾਹੀ ਅਤੇ ਉਸਦੇ ਦੁਨਿਆਵੀ ਪ੍ਰਗਟਾਵੇ ਖਾਲਸਾ ਰਾਜ ਦੇ ਮੌਜੂਦਾ ਰੂਪ ਖਾਲਿਸਤਾਨ ਬਾਰੇ ਸੰਗਤਾਂ ਨੂੰ ਜਾਗਰਤ ਤੇ ਲਾਮਬੰਦ ਕਰਨਾ।",
  // TODO: PENDING. The document offers two English wordings; this is the second.
  english:
    "To awaken and mobilize the Sikh Sangat about the sovereign authority bestowed upon the Khalsa Panth by Guru Sahib, and its worldly manifestation as Khalsa Raj, which today takes the form of Khalistan.",
};

export interface Objective {
  title: string;
  summary: string;
  points: string[];
  photo: Photo;
}

export const objectives: Objective[] = [
  {
    title: "Education",
    summary:
      "To educate the Sikh community about the sovereignty bestowed upon the Khalsa Panth and its expression as Khalsa Raj, fostering a deep understanding of its spiritual and temporal significance.",
    points: [
      "Gyan Kharhag, reading groups, seminars and curation.",
      "Dissemination of Panthic literature.",
      "Workshops on narrative building.",
    ],
    photo: photos.women,
  },
  {
    title: "Awareness",
    summary: "To spread awareness from the Gurmat principle of Raj within the Sikh community.",
    points: [
      "Social media, Panthic literature and magazines.",
      "Human rights reports, documentaries and educational content that celebrate our legacy, while also highlighting what India did to us and how we responded.",
      "Shaheedi smagams that show how we celebrate our shaheeds and how much they are valued in Sikhi, with a chardi kala perspective.",
      "Gurmat awareness campaigns: workshops, seminars and digital content on Gurmat principles and the significance of the Khalsa Raj.",
      "Awareness of, and support for, the legacy of the Sikh sangharsh, in an environment that encourages Panthic dialogue and soch.",
      "A real connection to the Panth: SYA has had naujawan who attained shaheedi, and others who were involved in the movement.",
      "Making “Khalistan” a household term. We want naujawan to take the message of Khalsa Raj home to their parents, grandparents and siblings.",
    ],
    photo: photos.neverForget,
  },
  {
    title: "Community building",
    summary:
      "To mobilize Sikh youth through institutions like gurdwaras and colleges, and foster a space for Panthic-minded youth to connect with one another.",
    points: [
      "Awaken, galvanize and mobilize the sangat for Khalistan. During morchas, or unrest in Punjab, SYA is at the forefront of the community.",
      "Continue a legacy of supporting the sangharsh at the ground level.",
      "Lead the community’s response, starting with the gurdwara sangat, speaking on the stage and addressing the sangat.",
      "Prepare the sangat to mobilize on their own.",
      "Help gurdwaras remain Panthic spaces, and support the Panth directly.",
      "Engage regional Sikh Student Associations and youth groups through workshops, discussions and speaker sessions.",
      "Build unity by connecting individuals to the shared vision of Khalsa Raj and its contemporary manifestation, Khalistan.",
      "Recruit and train volunteers, ages 15 to 40, to set up exhibitions, table at gurdwaras and show documentaries.",
    ],
    photo: photos.glenRock,
  },
];

export interface Project {
  slug: string;
  title: string;
  kind: string;
  text: string;
  /** True where SYA has not sent a description and this text is a stand-in. */
  sampleText?: boolean;
  photo: Photo;
}

export const projects: Project[] = [
  {
    slug: "magazine",
    title: "Magazine",
    kind: "Publishing",
    text: "Deen Ke Het, Issue 01, marks forty years of the Battle of Amritsar.",
    photo: photos.magazineCover,
  },
  {
    slug: "archive",
    title: "Archive Project",
    kind: "Archive",
    text: "Recording videos, scanning documents, and building an online platform to host the material.",
    photo: photos.bookTables,
  },
  {
    slug: "documentary",
    title: "Documentary: Battle of Amritsar",
    kind: "Film",
    text: "A film on June 1984, told through testimony, photographs and documents.",
    sampleText: true,
    photo: archive.square,
  },
  {
    slug: "nyc-parade",
    title: "NYC Parade Exhibits",
    kind: "Exhibition",
    text: "Floats and exhibits that carry Sikh history through the streets of New York.",
    sampleText: true,
    photo: photos.neverForget,
  },
  {
    slug: "yuba-city",
    title: "Yuba City Nagar Kirtan",
    kind: "Nagar kirtan",
    text: "An SYA presence at the nagar kirtan in Yuba City, California.",
    sampleText: true,
    photo: photos.nagarKirtan,
  },
  {
    slug: "college",
    title: "College Programming",
    kind: "Campus",
    text: "Workshops, discussions and speaker sessions on the East Coast, with Sikh Student Associations.",
    photo: photos.hall,
  },
  {
    slug: "lobbying",
    title: "Lobbying",
    kind: "Advocacy",
    text: "Taking the concerns of the sangat to elected officials and public institutions.",
    sampleText: true,
    photo: photos.team,
  },
  {
    slug: "diaspora-mapping",
    title: "Sikh Diaspora Mapping",
    kind: "Research",
    text: "A global database of Sikh populations and resources, to assess areas of opportunity for mobilization and advocacy.",
    photo: photos.sangat,
  },
];

export const archiveWork = [
  "Recording videos",
  "Scanning documents",
  "Video and photo editing, and subtitles",
  "Documentary projects: November, and Hathiyarband Sangharsh",
  "Curating content for the public, and an online platform to host it",
];
