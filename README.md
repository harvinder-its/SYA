# Sikh Youth of America website

Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Read `AGENTS.md` before changing code.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Where content lives

Edit content in `src/data/`, not in components. `TODO: PENDING` marks what SYA still owes.

| File | Holds |
| --- | --- |
| `site.ts` | Name, summary, motto, email, Instagram link, volunteer Google Form link |
| `about.ts` | Mission, objectives and projects, from SYA's document |
| `history.ts` | Timeline entries |
| `events.ts` | Events on the home and Get involved pages |
| `miriPiri.ts` | Miri Piri and Akal Takht Sahib text. Set `isDraft` to `false` once SYA approves it |
| `jobs.ts` | Open roles |
| `photos.ts` | Photo files and their descriptions |
| `nav.ts` | Header and footer links |

Setting `instagram` or `volunteerFormUrl` in `site.ts` turns on the links and the embedded form.

## Job applications

`src/lib/deliverApplication.ts` emails each application through Resend. Until these are set, the form
tells people to email their resume instead:

- `RESEND_API_KEY`
- `APPLICATIONS_FROM`: an address on a domain verified in Resend
- `APPLICATIONS_TO`: optional, defaults to the site email

## Stand-in content

Entries with `sample: true` (`history.ts`, `events.ts`, `jobs.ts`) or `sampleText: true` (`about.ts`) are
stand-ins and show a "Sample" tag. Replace the text, then delete the flag. Find them all with
`grep -rn "sample" src/data`. `showSampleTags` in `site.ts` hides the tags for a demo.

## Design

Colours, type sizes and shared classes are in `src/app/globals.css`; the scale is listed under "Type", and every page uses only those steps. English is set in Anek Latin (`src/fonts/anek.ts`),
Gurmukhi in Noto Serif Gurmukhi. Colours come from the SYA logo; photographs carry the rest.

## Photo credits

Photos in `photos` (`photos.ts`) are SYA's own. Those in `archive` are public domain, from Wikimedia
Commons, and show their credit line on the page:

- [Akal Bunga, William Simpson, 1864](https://commons.wikimedia.org/wiki/File:Watercolour_painting_titled_%27Akal_Boonga_(Akal_Bunga,_known_today_as_the_Akal_Takht)_at_the_Golden_temple._Umritsar_(Amritsar)._Punjaub_(Punjab)%27,_painted_in_1864_by_William_Simpson.jpg)
- [Akal Takht, Felice Beato, about 1858](https://commons.wikimedia.org/wiki/File:Photograph_of_the_Akal_Takht_in_Amritsar,_circa_1850%27s.jpg), also cut out and tinted for the mission section (`akal-takht-cutout.webp`)
- [The square before the Akal Takht, John Lockwood Kipling, about 1888](https://commons.wikimedia.org/wiki/File:Photograph_of_the_The_Great_Square_in-front_of_the_Akal_Takht_in_Amritsar,_taken_by_John_Lockwood_Kipling,_circa_1888.jpg), also tinted for the documentary section (`akal-takht-square-ink.jpg`)
- [Sri Harmandir Sahib, Charles William Bartlett](https://commons.wikimedia.org/wiki/File:Woodblock_printed_in_colours_on_wove_paper_titled_%27The_Golden_Temple,_Amritsar%27,_by_Charles_William_Bartlett.jpg)
