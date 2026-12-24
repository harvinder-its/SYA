import { photos, type Photo } from "./photos";

export interface HistoryEvent {
  year: string;
  date?: string;
  title: string;
  text: string;
  photo?: Photo;
  /** Two smaller photos of the same day, below the text on the History page. */
  more?: [Photo, Photo];
  /** Upright main photo on the History page. */
  tall?: boolean;
  /** Stand-in entry. Shows a "Sample" tag until SYA sends the real one. */
  sample?: boolean;
}

// Dated entries come from SYA's own photo captions and printed material.
// TODO: PENDING. Founding story and earlier years, from SYA.
export const history: HistoryEvent[] = [
  {
    year: "Year",
    title: "SYA is formed",
    text: "The founding story goes here: who came together, where, and why.",
    sample: true,
  },
  {
    year: "2022",
    date: "22 July",
    title: "Kharku Sangharsh Di Sakhi",
    text: "Sikh Federation and Sikh Youth of America release the book by Bhai Daljit Singh, “ਖਾੜਕੂ ਸੰਘਰਸ਼ ਦੀ ਸਾਖੀ”.",
    photo: photos.gathering,
  },
  {
    year: "2022",
    date: "14 August",
    title: "Dashmesh Darbar, New Jersey",
    text: "The book is presented to the sangat in New Jersey, with speakers and a full hall.",
    photo: photos.newJersey,
    more: [photos.speaker, photos.sangat],
  },
  {
    year: "2022",
    date: "27 August",
    title: "Glen Rock, New Jersey",
    text: "The book is presented to the sangat at the gurdwara in Glen Rock.",
    photo: photos.glenRock,
  },
  {
    year: "2024",
    title: "Forty years since June 1984",
    text: "The SYA float carries “Never Forget June 1984” through New York.",
    photo: photos.neverForget,
  },
  {
    year: "2024",
    date: "15 June",
    title: "Deen Ke Het, Issue 01",
    text: "The magazine is published for the fortieth anniversary of the Battle of Amritsar.",
    photo: photos.magazineBack,
    tall: true,
  },
];
