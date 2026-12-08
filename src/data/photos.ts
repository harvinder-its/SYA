// Real community photos drop here. Each photo is a file in /public/photos/
// (add yours, e.g. /public/photos/pankrt-2026.jpg) plus a one-line caption.
//
// The gallery on the home page renders whatever is in this array. While it's
// empty, the section shows a warm "follow us on Facebook" card instead — no
// fake images, no placeholder stock.

export interface Photo {
  src: string; // e.g. "/photos/seva-2026.jpg"
  alt: string;
  caption?: string;
}

// Fill this in with real photos from the SYA Facebook page when you have them.
export const communityPhotos: Photo[] = [];
