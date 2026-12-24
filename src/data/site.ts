// Central site config: organization details and links still owed by the client.
export const site = {
  name: "Sikh Youth of America",
  nameGurmukhi: "ਸਿੱਖ ਯੂਥ ਆਫ ਅਮਰੀਕਾ",
  summary:
    "Awakening and mobilizing the sangat around the sovereignty Guru Sahib bestowed upon the Khalsa Panth.",
  mottoGurmukhi: "ਗਰੀਬ ਦੀ ਰੱਖਿਆ, ਜਰਵਾਣੇ ਦੀ ਭੱਖਿਆ",
  email: "info@sikhyouthamerica.org",
  // TODO: PENDING. The client's Instagram profile URL. While null, Instagram
  // links are hidden across the site.
  instagram: null as string | null,
  // TODO: PENDING. Public link of the volunteer Google Form
  // (https://docs.google.com/forms/d/e/.../viewform). While null, the page
  // offers email sign-up instead.
  volunteerFormUrl: null as string | null,
};

/** "Sample" tags on stand-in events, roles and history. Hide them only for a demo. */
export const showSampleTags = true;

export const mailto = (subject: string, body?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : "");
