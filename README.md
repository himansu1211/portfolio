# portfolio

Personal portfolio for **Himansu Kumar Sahu** — Full Stack Developer, Python & Next.js builder, and B.Tech CSE (AI-ML) student (Batch of '30) at Quad AI School of Technology and Management, Bengaluru.

Built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **Lucide**, and **Zod**.

## Routes

- `/` — Main portfolio (Hero with approved portrait and floating tech logo backdrop, About, Skills, Featured Projects, click-to-reveal Additional Projects gallery, Experience, Education, searchable Certificates gallery, Currently Learning, Contact Form)
- `/projects/[slug]` — Individual case-study pages for all 13 projects
- `/demos/shelfspace` — Interactive browser preview of ShelfSpace FastAPI endpoints and verified test captures
- `/demos/restaurant-billing` — Interactive browser simulation of the Python/Tkinter Restaurant Management System
- `/demos/chess/index.html` — Playable Chess Master offline edition (5-level alpha-beta AI)
- `/resume` — Clean, print-to-PDF ready resume view
- `/api/contact` — Validated contact form handler supporting Resend delivery (`RESEND_API_KEY`) with honest fallback behavior when unconfigured
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image` — Production SEO routes

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Deployment (Vercel)

1. Connect this GitHub repository to Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to your deployed production domain.
3. Optionally configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Vercel Environment Variables to enable server-side contact form email delivery.
