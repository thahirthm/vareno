# VARENO DEVELOPERS — Website

**Smart Development. Sustainable Future.**

Corporate website for VARENO DEVELOPERS — infrastructure development, smart city solutions, digital advertising and sustainable urban development.

## Stack

- Next.js (App Router) with static export
- TypeScript, Tailwind CSS
- GSAP (ScrollTrigger) and Framer Motion for animation
- Lucide icons

## Pages

Home · About Us · Vision & Mission · Services & Solutions · Our Approach · Concept & Innovation · Projects · Contact Us · Start a Project

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Produces a fully static site in `out/`, deployable to any static host.

## Editing content

All content lives in `data/`:

| File | Contents |
| --- | --- |
| `data/company.ts` | Tagline, company copy, Vision & Mission, values, site URL |
| `data/services.ts` | The seven service categories |
| `data/projects.ts` | Concept portfolio |
| `data/approach.ts` | Development process |
| `data/contact.ts` | Contact details, WhatsApp number, social links (placeholders) |
| `data/images.ts` | Image registry and alt text |

Images are AI-generated concept visualizations stored in `public/images/` — replace any file with final photography using the same name.

## Before launch

- Production domain: https://varenodevelopers.com (`SITE_URL` in `data/company.ts`).
- Replace the bracketed placeholders, add the WhatsApp number and any further social links in `data/contact.ts`.
- Forms send enquiries through Web3Forms (access key in `data/contact.ts`); if sending fails, visitors are offered a pre-filled email instead.
