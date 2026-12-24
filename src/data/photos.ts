export interface Photo {
  src: string;
  alt: string;
}

const p = (file: string, alt: string): Photo => ({ src: `/photos/${file}.jpg`, alt });

// SYA's own photos, from the client's shared "SYA Website" Drive folder.
export const photos = {
  hero: p(
    "hero-visitors",
    "A woman in an embroidered shawl points out a panel on Baba Banda Singh Bahadur to a boy in a blue turban",
  ),
  fifthAvenue: p(
    "fifth-avenue-float",
    "A purple truck pulls the Sikh Youth of America float up a New York avenue, hung with marigolds, portraits and flags",
  ),
  neverForget: p(
    "never-forget-float",
    "A float on a New York avenue with a banner reading Never Forget June 1984",
  ),
  sangat: p(
    "sangat-from-behind",
    "Rows of the sangat in turbans and headscarves, seen from behind, listening to a speaker at a book release",
  ),
  inHall: p("sangat-in-hall", "The sangat fills the rows of a hall in turbans and headscarves of many colours, listening"),
  speaker: p("book-release-speaker", "A man speaks at a lectern in front of a Punjabi banner announcing the book release"),
  together: p("sangat-together", "Elders, men and children gather in a gurdwara hall and hold up copies of a new book"),
  panels: p("exhibition-panels", "A visitor stands reading a row of exhibition banners with portraits and biographies in Gurmukhi and English"),
  hall: p("book-release-hall", "A full hall at a book release in New Jersey"),
  glenRock: p("book-release-glen-rock", "Men and women hold copies of a newly released book at Glen Rock, New Jersey"),
  newJersey: p("book-release-new-jersey", "A line of people hold copies of a newly released book beside a lectern"),
  gathering: p("gurdwara-gathering", "The sangat sits on a patterned red carpet in a gurdwara hall while a man speaks"),
  team: p("sya-new-york", "Young men in Sikh Youth of America shirts stand with elders in a New York plaza"),
  women: p("exhibition-women", "Three women in headscarves read exhibition panels with portraits of Sikh women"),
  womenReading: p("exhibition-women-panels", "Three women in headscarves stand together, reading exhibition panels with portraits of Sikh women"),
  reader: p("exhibition-reader", "A woman in a cream headscarf reads the exhibition panels inside a lit tent"),
  tent: p("exhibition-tent", "Visitors walk between two walls of exhibition panels inside a lit tent"),
  bookTables: p("book-table-exhibition", "Books on yellow tables in front of a wall of exhibition panels"),
  visitors: p("exhibition-visitors", "A woman and a boy in a blue turban read a panel on Baba Banda Singh Bahadur"),
  bookTable: p("exhibition-book-table", "Books and booklets on a yellow cloth at an SYA table"),
  nagarKirtan: p("yuba-city-float", "The Sikh Youth of America float and a crowd on the road at a nagar kirtan"),
  magazineCover: p("magazine-cover", "Issue 01 of the magazine Deen Ke Het, held in two hands"),
  magazineSpread: p("magazine-spread", "An illustrated opening page of the magazine, titled 40 Years"),
  magazinePage: p("magazine-page", "A page of the magazine with a painting of a fort and a line of Gurmukhi"),
  magazineBack: p("magazine-back", "The back cover of the magazine held up against a blue sky"),
};

// Public domain works, from Wikimedia Commons. Keep the credit line with each.
export const archive = {
  simpson: {
    ...p("akal-takht-simpson-1864", "A watercolour of the square before the Akal Takht, with people seated on a marble floor"),
    credit: "Akal Bunga, William Simpson, watercolour, 1864. Victoria and Albert Museum.",
  },
  beato: {
    ...p("akal-takht-beato-1858", "An early photograph of the front of the Akal Takht and its dome"),
    credit: "The Akal Takht, photographed by Felice Beato, about 1858.",
  },
  square: {
    ...p("akal-takht-square-1888", "People sit and stand in the paved square in front of the Akal Takht"),
    credit: "The square before the Akal Takht, John Lockwood Kipling, about 1888.",
  },
  bartlett: {
    ...p("harmandir-sahib-bartlett", "A colour woodblock print of people sitting by the sarovar, with Sri Harmandir Sahib across the water"),
    credit: "Sri Harmandir Sahib, Charles William Bartlett, colour woodblock print.",
  },
};
