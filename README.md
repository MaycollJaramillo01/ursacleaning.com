# URSA Critical Facilities Cleaning

Demo site for [URSA Critical Facilities Cleaning](https://www.ursacleaning.com), built from the [Will & Co. Painting](https://github.com/MaycollJaramillo01/Will-and-co-Painting) Next.js template and aligned with the August 2026 site audit.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Resend (contact form, optional in dev)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build      # production build
npm run start      # serve production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in before enabling the contact form in production:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox for assessment requests |
| `CONTACT_FROM_EMAIL` | Verified sender in Resend |

Without these, the form returns a 503 in production-like environments.

## Content & structure

Service pages are **dynamic** (`/services/[slug]`). Do not add static service pages.

| File | Role |
| --- | --- |
| `company.js` | Master business copy (Maycoll workflow) |
| `src/content/en.ts` | Services, projects, navigation (used by the app) |
| `src/config/business.ts` | Phone, email, hours, site URL |
| `src/content/service-seo.ts` | Per-service SEO, FAQs, local copy |

When updating URSA content, keep `company.js` and the TypeScript content files in sync.

## Services (routes)

- `/services/data-center-cleaning`
- `/services/cleanroom-cleaning`
- `/services/medical-facility-cleaning`
- `/services/industrial-cleaning`
- `/services/commercial-janitorial-services`
- `/services/emergency-cleaning-services`

## Media

- Logo, server-room photo, and New Albany image from the live URSA site
- Hero video: Mixkit 7866 (see `public/videos/ATTRIBUTION.md`)
- Additional stills from Pexels

## Notes

- Google Ads tag removed (template had `AW-17537368439`)
- Ohio: `(614) 599-0183` · Los Angeles: `(310) 753-8964`
- Primary CTA: **Request Facility Assessment**

## Deploy

Deploy to Vercel (or any Node host that supports Next.js). Set env vars in the host dashboard and point the domain to `www.ursacleaning.com` when ready.
