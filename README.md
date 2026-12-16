# Katieno Enterprises

Marketing and lead-generation site for **Katieno Enterprises**, a freight and
haulage company based in Nairobi, Kenya, operating across East Africa (Kenya,
Uganda, Tanzania, Rwanda, Burundi, South Sudan, and DR Congo).

## Aim

This is a Phase 1 marketing site, not a customer or operations platform. Its
job is to:

- Explain what Katieno Enterprises does — long-haul trucking, last-mile
  delivery, warehousing & distribution, and heavy equipment transport — with
  a dedicated detail page per service.
- Show where the company operates: an interactive map of the seven East
  African countries served, plus Kenyan regional hubs.
- Convert visitors into leads through a "Request a Quote" contact form that
  emails the enquiry to the business, rather than storing it in a database.

There are no accounts, bookings, tracking, or payments in this phase — those
would be separate, later initiatives.

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
  (strict mode)
- **Tailwind CSS v4**, with shadcn/ui-style components built on
  **@base-ui/react** primitives (Dialog, Accordion, etc.)
- **react-hook-form** + **zod** for the contact form
- **Resend** to deliver contact-form submissions by email
- **react-simple-maps** + **world-atlas** for the interactive coverage map
- **Vitest** + **Testing Library** for tests
- **framer-motion** for scroll-reveal animation (respects
  `prefers-reduced-motion`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable           | Purpose                                                        |
| ------------------ | ---------------------------------------------------------------- |
| `RESEND_API_KEY`   | API key from [resend.com](https://resend.com/api-keys), used to send contact-form emails |
| `CONTACT_TO_EMAIL`  | The inbox that should receive quote-request submissions          |

Without these set, the contact form's API route (`src/app/api/contact`) will
fail to send mail — the rest of the site works fine without them.

## Project structure

```
src/
  app/                     Routes (App Router): home, about, services
                           (with a dynamic [slug] detail page per service),
                           service-areas, contact, the contact API route,
                           and sitemap.ts/robots.ts
  components/              Shared UI (header, footer, forms, motion
                           wrappers, coverage map, fleet showcase)
  components/ui/           shadcn/ui-style primitives (button, accordion,
                           etc.)
  lib/                     Site content/config (src/lib/site-config.ts),
                           per-page SEO metadata (src/lib/seo.ts), and form
                           validation schemas
```

Most of the site's copy — services, service areas, countries served, FAQs,
contact details — lives in `src/lib/site-config.ts` rather than scattered
across pages, so content updates don't require touching component code.

## Scripts

```bash
npm run dev      # start the dev server (Turbopack)
npm run build    # production build
npm run start    # run the production build
npm run lint     # eslint
npm run test     # run tests once
npm run test:watch
```

## Deployment

Deployed on [Vercel](https://vercel.com) from the `main` branch. Set
`RESEND_API_KEY` and `CONTACT_TO_EMAIL` as project environment variables
before deploying so the contact form works in production.
