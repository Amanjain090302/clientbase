# Jain&Bros — Project Memory (Muse Spark)

**Date:** 2026-08-28  
**Purpose:** Persistent memory for future sessions — full context of Jain&Bros Next.js website for international bookkeeping & business management.

## Brand
- **Name:** Jain&Bros (JB) — `Jain&Bros` + ACCA • GLOBAL tagline
- **Logo:** `public/3.jpeg` — uploaded wide logo, 1584x396 (also copied to `3.jpeg` and `docs/3.jpeg` for the static HTML versions)
- **Tagline:** “Your international business, managed professionally — for less.”
- **Contact:** `jainandbros@gmail.com` • `+91-9928793089` • `linkedin.com/company/jain-and-bros` • `x.com/JainBross` • `facebook.com/profile.php?id=61597182143141` • Instagram `@jainandbros` (all clickable in #contact + footer)

## Stack
- **Framework:** Next.js 16.3.3 (App Router, `src/` dir, Turbopack), React 19.2.8, TypeScript 5
- **Styling:** Tailwind CSS 4 (`@import "tailwindcss"` in `src/app/globals.css:1`, `@theme inline`, no tailwind.config.js needed for v4), PostCSS via `@tailwindcss/postcss`
- **Fonts:** `next/font/google` — Inter + Plus Jakarta Sans (layout.tsx)
- **Run:** `cd C:\Coding\client-base && npm install && npm run dev -- --port 3000 --hostname 0.0.0.0` → http://localhost:3000 (Network http://0.0.0.0:3000). Build: `npm run build` (✓ 9.5s) → `npm start`. Verified Status 200 on :3000, Next Ready 686ms.

## Structure
```
C:\Coding\client-base\
├── public/3.jpeg                  — uploaded Jain&Bros logo (see above)
├── src/app/
│   ├── globals.css:1              — @import tailwindcss, reveal .reveal/.active, glass, animated-gradient, float keyframes
│   ├── layout.tsx:1               — Metadata title "Jain&Bros — ACCA Global Bookkeeping..." + OG + icons, html lang en, fonts
│   ├── page.tsx:1                 — "use client" single-page site (see Sections below)
│   └── api/contact/route.ts:1     — Leads API (GET list, POST create)
├── data/leads.json                — Auto-created on first POST, { leads: Lead[] } persisted via fs
├── next.config.ts, tsconfig.json, package.json
└── MEMORY.md (this file)
```

## Page Sections (`src/app/page.tsx:1` — "use client")
- **Header:** Sticky `glass` + border, logo, nav `[Services→#services, Why Us→#why, How it Works→#process, Contact→#contact]`, desktop LinkedIn + CTA `Get Free Consultation`, mobile hamburger ☰/✕ with drawer.
- **Hero (`animated-gradient`):** ACCA pulse badge, H1 with `gradient-text` (Your international business, managed), subtext emphasizes ACCA, 60% cheaper, CTAs (Start Free Consultation → #contact, See Services), social proof avatars + 50+ clients globally & across India (ACCA accounting • Software & AI automation), floating founders card (THE FOUNDERS badge, Nikhil Jain — ACCA Co-founder, Aman Jain — Co-founder & Developer, BTech CSE Manipal University Jaipur, gradient tagline), network sphere.
- **Trust Strip:** Border-y, `TRUSTED BY FOUNDERS IN 🇬🇧 🇦🇪 🇺🇸 🇸🇬 🇦🇺`.
- **Services (#services):** grid md:2 lg:4 — Bookkeeping (blue→cyan), Financial Problem Solving (violet→indigo), Website & App Build (emerald→teal), Dedicated Business Management (orange→red) — each icon 📒💡💻🤝, desc, 3 bullets, hover shadow, `reveal` staggered.
- **Why ACCA (#why):** Left: WHY JAIN&BROS badge, 60%/24h/30+/ACCA stats grid, ACCA Certified Team card; Right: dark "What you save with Jain&Bros" comparison £4,500 vs Jain&Bros £999/mo ✓.
- **Process (#process):** 3 steps 01 Discover & Quote, 02 We Deliver & Build, 03 You Grow — md:3, icons 🔍🚀📈.
- **Contact (#contact):** Left: CONTACT badge, H2, 5 cards (Email ✉️ jainandbros@gmail.com, Phone 📞 +91-9928793089, LinkedIn, X, Facebook). Right: dark form `bg-slate-900` — fields name*, email*, company, country, phone, service select (Bookkeeping|Financial Problem Solving|Website/App Build|Account Management|Full Package), message* 4 rows, submit → `POST /api/contact` JSON, on success: prepend to `leads` state + `localStorage cb_leads`, trigger `mailto:` to jainandbros@gmail.com, toast success, clear form, show `Recent Requests` table (date, name, company, service, contact) — this satisfies “we can see request in site also” + email response.
- **Footer:** Logo on white pill, description, Contact links + Links column, © year + UK US UAE SG AU.

## Data & API
- **Lead type:** `{id, name, email, company?, country?, phone?, service, message, createdAt}`
- **POST /api/contact:** Requires name/email/message, trims, generates id `Date.now().toString(36)+random`, unshift, `fs.writeFile data/leads.json` (500 max), `console.log("✉️ New Jain&Bros lead:",lead)` for dev email simulation. Returns `{ok:true,lead}` 201.
- **GET /api/contact:** Returns latest 100 sorted desc.
- **Frontend sync:** `useEffect` loads `localStorage cb_leads` then fetches API, merges. Form also writes localStorage. Table toggles Show/Hide (`showLeads`).

## Animations & Responsive
- **Tailwind:** responsive `sm:` `lg:` grids, `px-4 sm:px-6 lg:px-8`, `h-16 md:h-20` header, mobile-scaled logo `h-10 sm:h-12 md:h-16`, compact aligned tiles `p-5 sm:p-6/8` with `gap-4 sm:gap-6`, 2-column mobile nav chips, compact founder rows with badges hidden below `sm`, wrapped social proof/savings rows, stacked mobile footer links, accessible 44px menu toggle, `text-4xl sm:text-5xl lg:text-[52px]`
- **CSS:** `reveal` opacity+translateY 0.7s, staggered `reveal-delay-1/2/3`, IntersectionObserver threshold 0.12, `float` 6s, `animated-gradient` radial blobs, `glass` backdrop-blur, `.site-watermark` single fixed centered logo at 7% opacity, sized min(80vw, 1200px).
- **Fonts:** Google Inter + Plus Jakarta Sans via next/font, display swap.

## Build & Deploy
- **Build OK:** `npm run build` → Next 16.3.3 Turbopack ✓ Compiled 9.5s, TypeScript 2.3s, 5 static pages, route `○ /` static + `ƒ /api/contact` dynamic.
- **Deploy Online:** Frontend static → Vercel (import `C:\Coding\client-base`, set env if needed, `npm run build` auto). Backend is same Next.js API — no separate backend needed. For custom domain, set metadataBase already `https://jainandbros.example.com`. For email production, replace `console.log` in `route.ts` with Resend/SendGrid/Nodemailer.
- **Git:** Not yet initialized in client-base (fleet-manager has git at `C:\Coding\fleet-manager\.git` commit 8031756). To init: `cd C:\Coding\client-base && git init && git add . && git commit -m "feat: Jain&Bros ACCA global site"`.

## Fleet Manager Reference (Running Alongside)
- **Fleet Manager:** `C:\Coding\fleet-manager` — FastAPI + Vite React, ports 8000 (backend healthy PID 20484) + 5173 (frontend Vite ready). `MEMORY.md` at `C:\Coding\fleet-manager\MEMORY.md:1`, commit 8031756. Keep running if previewing both.

## Next Actions for Operator
- View: http://localhost:3000 (dev) or http://localhost:3000 after `npm run dev`.
- Test form: fill → Submit → check `data/leads.json` + table appears + mailto opens.
- Edit branding: logo `public/3.jpeg`, colors in `globals.css` gradient, contact details in `page.tsx` (5 cards + footer).
- Production email: implement Resend in `route.ts` POST.

---
*Stored by Muse Spark — Aug 28 2026 — Next.js client-base ready.*
