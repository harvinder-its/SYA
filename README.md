# Sikh Youth of America — Website

A clean, minimal, US non-profit-style website for **Sikh Youth of America**.
Built with Next.js (App Router) + TypeScript + Tailwind CSS v4.

> Status: the **Navbar, Footer, and Home page** are fully built and polished.
> The other routes (`/about`, `/events`, `/get-involved`, `/contact`) currently
> show lightweight "coming soon" placeholders so no nav link 404s; they get
> their full builds in the next step.

---

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4** (configured through CSS `@theme`, no `tailwind.config.js`)
- Deploy target: **Vercel**

> Note: this uses a recent Next.js with some breaking changes vs. older
> tutorials. The generated `AGENTS.md` at the repo root points to the bundled
> docs in `node_modules/next/dist/docs/` — check those if you hit an unfamiliar
> API.

---

## Getting started

```bash
# install dependencies
npm install

# run the dev server
npm run dev
```

Open http://localhost:3000. The Home page renders with the real navbar, footer,
and all sections.

Other commands:

```bash
npm run build     # production build
npm run start     # serve the production build
npm run lint      # eslint
```

---

## Where content lives (swap it in one place)

All organization content is **placeholder** until the client's real data
arrives. It is centralized in `src/data/` with `// TODO: PENDING` markers so
replacement is a single-file task. **Do not** edit copy inside the components.

| File                  | What to replace |
| --------------------- | --------------- |
| `src/data/site.ts`     | Org name, tagline, mission, about summary, email, phone, location |
| `src/data/team.ts`     | Leadership & team names, roles, bios |
| `src/data/events.ts`   | Upcoming events + past highlights |
| `src/data/values.ts`   | The three value cards (Service / Leadership / Community) copy |
| `src/data/social.ts`   | Real Facebook / Instagram / YouTube profile URLs |
| `src/data/nav.ts`      | Nav link labels / routes (usually no change) |

Each typed file is imported by the pages/components; changing the data updates
the whole site.

### Design system

Colors and fonts live in `src/app/globals.css` under `@theme inline`:

- `navy-*` — the deep sapphire blue scale (`navy-700` = `#1E3A8A`, `navy-600` = `#1E40AF`).
- `saffron-*` — the kesari orange accent (`saffron-500` = `#F97316`).
- `--font-inter` — the site typeface (loaded in `src/app/layout.tsx`).

To re-theme, edit these tokens and the utilities (`bg-navy-700`, `text-saffron-500`,
etc.) update automatically.

### Logo

The client's logos are already wired in — transparent PNGs (1563×1563) in `public/`:

| File                    | Use |
| ----------------------- | --- |
| `logo-light.png`        | Navy version + Gurmukhi subtitle — default, used on white/light surfaces (navbar, hero) |
| `logo-dark.png`         | Light-blue version + English subtitle — for dark surfaces (footer) |
| `logo-light-en.png`     | Alt: navy + English subtitle |
| `logo-dark-gurmukhi.png`| Alt: light-blue + Gurmukhi subtitle |
| `src/app/icon.png`      | Browser-tab favicon |

All usage goes through `src/components/Logo.tsx` (`variant="light" | "dark"`),
which is the **only** place to change if a revised logo file arrives — drop the
new file in `public/` and update the `srcs` map in that one component.

### Reusable components

- `src/components/ui/` — `Button`, `Card`, `Section`, `SectionHeading`, `FormInput`
- `src/components/` — `EventCard`, `TeamCard`, `SocialIcon`, `ValueIcon`, `Logo`
- `src/components/layout/` — `Navbar`, `Footer`, `CurrentYear`

---

## Footer credit

The footer's bottom bar includes: **"Design & Developed by The Hawk Tech"** as a
clickable link to `http://thehawktech.com/` (styled understated but visible).
Edit `src/components/layout/Footer.tsx` if the credit or URL changes.

---

## Deploying to Vercel

1. Push the repo to GitHub/GitLab.
2. In Vercel, **Add New → Project** and import the repo.
3. Framework preset: **Next.js** (detected automatically). Build command
   `npm run build`, output directory `.next` — all defaults are correct.
4. (Optional) Set environment variables for form submission later — see below.
5. Deploy.

### Set the correct domain

Update `metadataBase` in `src/app/layout.tsx` from the placeholder
`https://sya-web.vercel.app` to the production domain once it is finalized.

### Forms (next step)

The Get Involved and Contact pages will POST to API routes
(`src/app/api/volunteer/route.ts`, `src/app/api/contact/route.ts`). Those are
left as TODOs to wire to **Resend** (or a form service). When implemented, add
the required secret (e.g. `RESEND_API_KEY`) to the Vercel project's
environment variables.

---

## Accessibility & quality

- Semantic HTML, keyboard-focus states (`focus-visible` outlines) on all
  interactive elements.
- Sufficient color contrast; the saffron accent is reserved for CTAs.
- Responsive down to mobile, with a hamburger nav below the `md` breakpoint.
