# Cascade Island — Luxury Island Resort Website (Frontend Preview)

An editorial, frontend-only luxury hospitality website designed for **Cascade Island**, a Kerala-inspired private backwater island resort.

## Tech Stack

- **Next.js 15** (App Router, Server Components)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (respects `prefers-reduced-motion`)
- **Lucide React**
- **React Hook Form** & **Zod**
- **Google Fonts via `next/font`**: `Cormorant Garamond` & `Manrope`

## Setup & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Checks

```bash
npm run typecheck
npm run build
npm run start
```

## Pages Implemented

1. `/` — Home (12 editorial sections)
2. `/about` — About the Island
3. `/stay` — Accommodation
4. `/stay/[slug]` — Accommodation Details (sticky desktop card + mobile bottom bar)
5. `/dining` — Dining
6. `/menus` — Restaurant Menus (sticky categories, search, veg/non-veg filters, print/PDF modal)
7. `/menus/[slug]` — Individual Menu Category
8. `/experiences` — Experiences
9. `/experiences/[slug]` — Experience Details
10. `/facilities` — Facilities
11. `/gallery` — Gallery (category filter + masonry + keyboard lightbox)
12. `/events` — Events & Celebrations (with enquiry form)
13. `/offers` — Offers & Packages
14. `/booking` — Interactive 5-step demonstration reservation flow
15. `/booking/confirmation` — Booking Request Preview (demo reference)
16. `/contact` — Contact (tabs for General & Booking Enquiries)
17. `/faq` — Frequently Asked Questions
18. `/privacy` — Privacy Policy
19. `/terms` — Terms & Conditions
20. `/cancellation-policy` — Booking & Cancellation Policy

## Swapping Final Brand Assets & Live Data

- **Logos:** Replace the vector placeholder SVGs in `public/logo/` and `src/components/ui/BrandLogo.tsx` with the official Cascade Island logo artwork.
- **Photography:** Replace placeholder editorial images in `public/images/` once verified resort photographs are available.
- **Centralized Data:** Update `src/data/*.ts` (`resort.ts`, `accommodations.ts`, `menus.ts`, `experiences.ts`, `facilities.ts`, `packages.ts`, `gallery.ts`, `events.ts`, `faq.ts`, `policies.ts`) when final content, rates, addresses, and menus are confirmed.
- **Future Backend Integration:** Replace `src/lib/availability.ts` and form submit handlers with live API calls once a reservation backend is introduced.

## Important Privacy & Demo Notes

- This application is **frontend-only** (no database, authentication, payment gateway, or external APIs).
- Non-sensitive booking selections (dates, booking type, guest counts, room count) persist in `localStorage` for smooth browsing. Personal guest information is intentionally **never** persisted in `localStorage`.
