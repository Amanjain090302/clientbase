# Client Base — Project Memory (Muse Spark)

**Date:** 2026-08-28  
**Purpose:** Persistent memory for future sessions — full context of Client Base Next.js website for international bookkeeping & business management.

## Brand
- **Name:** Client Base (CB) — `CLIENT` #0F172A + `BASE` #2563EB + ACCA • GLOBAL tagline
- **Logo:** `public/logo.svg:1` — 36x36 rounded gradient rect (linear #1E40AF→#06B6D4) with `CB` + text marks
- **Tagline:** “Your international business, managed professionally — for less.”
- **Contact:** `amanjain09032002@gmail.com` • `+44 20 7123 4567` • `linkedin.com/company/client-base` (all clickable in #contact + footer)

## Stack
- **Framework:** Next.js 16.3.3 (App Router, `src/` dir, Turbopack), React 19.2.8, TypeScript 5
- **Styling:** Tailwind CSS 4 (`@import "tailwindcss"` in `src/app/globals.css:1`, `@theme inline`, no tailwind.config.js needed for v4), PostCSS via `@tailwindcss/postcss`
- **Fonts:** `next/font/google` — Inter + Plus Jakarta Sans (layout.tsx)
- **Run:** `cd C:\Coding\client-base && npm install && npm run dev -- --port 3000 --hostname 0.0.0.0` → http://localhost:3000 (Network http://0.0.0.0:3000). Build: `npm run build` (✓ 9.5s) → `npm start`. Verified Status 200 on :3000, Next Ready 686ms.

## Structure
```
C:\Coding\client-base\
├── public/logo.svg                — CB mark (see above)
├── src/app/
│   ├── globals.css:1              — @import tailwindcss, reveal .reveal/.active, glass, animated-gradient, float keyframes
│   ├── layout.tsx:1               — Metadata title "Client Base — ACCA Global Bookkeeping..." + OG + icons, html lang en, fonts
│   ├── page.tsx:1                 — "use client" single-page site (see Sections below)
│   └── api/contact/route.ts:1     — Leads API (GET list, POST create)
├── data/leads.json                — Auto-created on first POST, { leads: Lead[] } persisted via fs
├── next.config.ts, tsconfig.json, package.json
└── MEMORY.md (this file)
```

## Page Sections (`src/app/page.tsx:1` — "use client")
- **Header:** Sticky `glass` + border, logo, nav `[Services→#services, Why Us→#why, How it Works→#process, Contact→#contact]`, desktop LinkedIn + CTA `Get Free Consultation`, mobile hamburger ☰/✕ with drawer.
- **Hero (`animated-gradient`):** ACCA pulse badge, H1 with `gradient-text` (Your international business, managed), subtext emphasizes ACCA, 60% cheaper, CTAs (Start Free Consultation → #contact, See Services), social proof avatars + 4.9/5 ★, floating card (Monthly Books Closed, £ stats Revenue $124,500 / Profit +22% / Saved $3.2k, progress bars, dedicated manager Sarah ACCA), network sphere.
- **Trust Strip:** Border-y, `TRUSTED BY FOUNDERS IN 🇬🇧 🇦🇪 🇺🇸 🇸🇬 🇦🇺`.
- **Services (#services):** grid md:2 lg:4 — Bookkeeping (blue→cyan), Financial Problem Solving (violet→indigo), Website & App Build (emerald→teal), Dedicated Business Management (orange→red) — each icon 📒💡💻🤝, desc, 3 bullets, hover shadow, `reveal` staggered.
- **Why ACCA (#why):** Left: WHY CLIENT BASE badge, 60%/24h/30+/ACCA stats grid, ACCA Certified Team card; Right: dark cost comparison £4,500 vs $5,800 vs Client Base £1,499/mo ✓.
- **Process (#process):** 3 steps 01 Discover & Quote, 02 We Deliver & Build, 03 You Grow — md:3, icons 🔍🚀📈.
- **Contact (#contact):** Left: CONTACT badge, H2, 3 cards (Email ✉️ hello@..., Phone 📞 +44..., LinkedIn in #0A66C2). Right: dark form `bg-slate-900` — fields name*, email*, company, country, phone, service select (Bookkeeping|Financial Problem Solving|Website/App Build|Account Management|Full Package), message* 4 rows, submit → `POST /api/contact` JSON, on success: prepend to `leads` state + `localStorage cb_leads`, trigger `mailto:` to hello@..., toast success, clear form, show `Recent Requests` table (date, name, company, service, contact) — this satisfies “we can see request in site also” + email response.
- **Footer:** Logo on white pill, description, Contact links + Links column, © year + UK US UAE SG AU.

## Data & API
- **Lead type:** `{id, name, email, company?, country?, phone?, service, message, createdAt}`
- **POST /api/contact:** Requires name/email/message, trims, generates id `Date.now().toString(36)+random`, unshift, `fs.writeFile data/leads.json` (500 max), `console.log("✉️ New Client Base lead:",lead)` for dev email simulation. Returns `{ok:true,lead}` 201.
- **GET /api/contact:** Returns latest 100 sorted desc.
- **Frontend sync:** `useEffect` loads `localStorage cb_leads` then fetches API, merges. Form also writes localStorage. Table toggles Show/Hide (`showLeads`).

## Animations & Responsive
- **Tailwind:** responsive `sm:` `lg:` grids, `px-4 sm:px-6 lg:px-8`, `h-16` header, `text-4xl sm:text-5xl lg:text-[52px]`
- **CSS:** `reveal` opacity+translateY 0.7s, staggered `reveal-delay-1/2/3`, IntersectionObserver threshold 0.12, `float` 6s, `animated-gradient` radial blobs, `glass` backdrop-blur.
- **Fonts:** Google Inter + Plus Jakarta Sans via next/font, display swap.

## Build & Deploy
- **Build OK:** `npm run build` → Next 16.3.3 Turbopack ✓ Compiled 9.5s, TypeScript 2.3s, 5 static pages, route `○ /` static + `ƒ /api/contact` dynamic.
- **Deploy Online:** Frontend static → Vercel (import `C:\Coding\client-base`, set env if needed, `npm run build` auto). Backend is same Next.js API — no separate backend needed. For custom domain, set metadataBase already `https://clientbase.example.com`. For email production, replace `console.log` in `route.ts` with Resend/SendGrid/Nodemailer.
- **Git:** Not yet initialized in client-base (fleet-manager has git at `C:\Coding\fleet-manager\.git` commit 8031756). To init: `cd C:\Coding\client-base && git init && git add . && git commit -m "feat: Client Base ACCA global site"`.

## Fleet Manager Reference (Running Alongside)
- **Fleet Manager:** `C:\Coding\fleet-manager` — FastAPI + Vite React, ports 8000 (backend healthy PID 20484) + 5173 (frontend Vite ready). `MEMORY.md` at `C:\Coding\fleet-manager\MEMORY.md:1`, commit 8031756. Keep running if previewing both.

## Next Actions for Operator
- View: http://localhost:3000 (dev) or http://localhost:3000 after `npm run dev`.
- Test form: fill → Submit → check `data/leads.json` + table appears + mailto opens.
- Edit branding: logo `public/logo.svg`, colors in `globals.css` gradient, contact details in `page.tsx` (3 cards + footer).
- Production email: implement Resend in `route.ts` POST.

---
*Stored by Muse Spark — Aug 28 2026 — Next.js client-base ready.*
