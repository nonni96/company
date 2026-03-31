# CLAUDE.md — innon Web Agency Site

This file defines the project context, conventions, and rules for this codebase.
Read it fully before making any changes.

---

## Project Overview

**innon** — a solo freelance web agency website targeting Icelandic small and medium businesses.
Built by one developer, part-time. The site is a marketing and lead-generation tool —
it showcases services, displays pricing, and captures client inquiries.

**No CMS.** All content is edited directly in source files. Keep content easy to find and change.

---

## Commands

```bash
npm run dev          # Start dev server (Turbopack)
npm run build        # Production build (runs next-sitemap as postbuild)
npm run lint         # ESLint
```

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 — App Router, `src/` directory |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 — CSS variables in `globals.css`, no `tailwind.config.ts` |
| Font | Geist via `next/font/google` |
| Deployment | Vercel |
| Forms | react-hook-form + zod v4 (client), Resend (server email delivery) |
| i18n | next-intl v4 — Icelandic (`is`) default, English (`en`) alternate |
| SEO | `generateMetadata` per page, JSON-LD via `lib/schema.ts`, next-sitemap |

---

## Site Structure

Currently a single-page layout with anchor sections:

```
/                   → Home (hero, about, services, pricing, contact)
/verk               → Work / Portfolio (coming soon placeholder)

/en                 → English home (same layout, translated)
/en/verk            → English work placeholder
```

Icelandic is the default locale — no `/is/` prefix in URLs.
English routes are all prefixed with `/en/`.

---

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx              (root layout, Geist font, next-intl provider)
│   │   │   ├── page.tsx                (home — assembles all sections)
│   │   │   └── verk/page.tsx           (portfolio placeholder)
│   │   ├── api/
│   │   │   └── contact/route.ts        (form POST → Resend email)
│   │   └── globals.css                 (CSS variables, Tailwind import, forced light mode)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              ("use client" — sticky nav, mobile menu, smooth scroll)
│   │   │   └── Footer.tsx              (logo, nav links, copyright)
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Pricing.tsx             (subgrid for aligned rows across cards)
│   │   │   └── Contact.tsx
│   │   └── forms/
│   │       └── InquiryForm.tsx         ("use client" — react-hook-form + zod)
│   ├── i18n/
│   │   ├── routing.ts                  (locales, defaultLocale, as-needed prefix)
│   │   ├── request.ts                  (message loading)
│   │   └── navigation.ts              (Link, useRouter etc.)
│   ├── lib/
│   │   ├── cn.ts                       (clsx wrapper)
│   │   ├── contact-schema.ts           (zod schema for inquiry form)
│   │   ├── metadata.ts                 (generatePageMetadata helper)
│   │   └── schema.ts                   (JSON-LD: LocalBusiness, WebSite)
│   └── middleware.ts                   (next-intl locale routing — MUST be in src/)
├── messages/
│   ├── is.json                         (all Icelandic strings)
│   └── en.json                         (all English strings)
├── public/
│   ├── images/
│   │   └── logo.svg                    (innon logo)
│   ├── fonts/
│   └── og/                             (Open Graph images)
├── next.config.ts                      (next-intl plugin)
├── next-sitemap.config.js
└── middleware.ts                        — NOT here, lives in src/middleware.ts
```

**Important:** `middleware.ts` must be inside `src/` when using the `src/` directory structure.
It imports from `./i18n/routing` (relative to `src/`).

---

## Content — Edit These, Not Components

### `messages/is.json` and `messages/en.json`
All UI strings — nav labels, headings, pricing details, form labels, CTAs, error messages.
**Never hardcode user-facing strings in components** — always use `useTranslations()`.
Keys must stay in sync between both files.

Pricing plan details (features, descriptions, prices displayed as text) live in the messages files
under the `pricing.plans` key, not in a separate content file.

### `public/images/logo.svg`
The innon logo. Used in Header and Footer via `next/image`.

---

## Inquiry Form

### Fields (in order)
1. `name` — full name, required
2. `company` — business name, required
3. `email` — required
4. `phone` — optional
5. `service` — select: `new_site | redesign | cms | other`, required
6. `budget` — select: `under_200 | 200_400 | over_400 | unsure`, required
7. `message` — textarea, optional

Schema defined in `src/lib/contact-schema.ts`. Validated client-side and server-side.

### Behaviour
- Client-side validation with react-hook-form + zod
- On submit: POST to `/api/contact`
- API route sends email via Resend to the business email address
- Show success state inline — do not redirect
- On error: show inline error, do not clear the form

### Environment variables needed
```
RESEND_API_KEY=
CONTACT_EMAIL=          # destination for form submissions
NEXT_PUBLIC_SITE_URL=   # e.g. https://innon.is
```

---

## Design System

### Colour palette — CSS variables only
Defined in `src/app/globals.css` as `:root` variables. Mapped to Tailwind via `@theme inline`.
**Never hardcode colour values** — always use the semantic classes (`text-foreground`, `bg-accent`, etc.).

```
--background: #ffffff       → bg-background
--foreground: #3f3f46       → text-foreground
--muted: #a1a1aa            → text-muted
--border: #f0f0f0           → border-border
--accent: #3f3f46           → bg-accent (CTA buttons)
--accent-foreground: #fff   → text-accent-foreground
```

### Light mode only
`color-scheme: light only` is set on `html`. No dark mode in v1.
The `@media (prefers-color-scheme: dark)` block is intentionally removed.

### Typography
- Font: Geist (loaded via `next/font/google`)
- Weights: 400 (normal) and 500 (medium) only — no 600 or 700
- Use `font-normal` and `font-medium` Tailwind classes

### Borders
- Use 0.5px borders via `style={{ borderWidth: "0.5px" }}` (Tailwind doesn't support 0.5px)
- Featured/active elements use 1px borders
- Section dividers are thin horizontal lines, not background colour changes

### No shadows, no gradients

### Hover states
- Filled buttons (accent bg): `transition-opacity hover:opacity-80`
- Outlined buttons/cards: `transition-colors hover:border-foreground`
- Nav links: `hover:text-foreground` (from muted)

### Smooth scrolling
`scroll-behavior: smooth` is set on `html` in globals.css.
The Header also uses JS `scrollIntoView({ behavior: "smooth" })` for anchor links.

---

## i18n Rules

- next-intl v4 with App Router: `src/middleware.ts` + `src/i18n/routing.ts` + `[locale]` segment
- `is` is the default locale — URLs have no locale prefix (`localePrefix: { mode: "as-needed" }`)
- `en` locale — all URLs prefixed with `/en`
- Language switcher in the header on every page
- **Never use Google Translate or any auto-translation** — all `en.json` strings must be written manually
- Keep `is.json` and `en.json` keys in sync

---

## TypeScript Rules

- `strict: true` — no exceptions
- No `any` — use `unknown` and narrow, or define a proper type
- All props interfaces named `[ComponentName]Props`
- Server Components are the default — only add `"use client"` when genuinely needed
- **Zod v4 + react-hook-form:** Do not use `.optional().default()` on zod fields used with
  `useForm<>` — it causes type mismatches. Use plain `.string()` instead and handle empty values.

---

## Tailwind Rules

- Tailwind v4 — colours are defined as CSS variables in `globals.css`, not in `tailwind.config.ts`
- Use `cn()` from `src/lib/cn.ts` for conditional classes — never string concatenation
- Responsive: mobile-first, must work from 375px up

---

## Component Rules

- One component per file
- Named exports only (except `page.tsx` and `layout.tsx` which require default exports)
- All images via `next/image` with explicit `width`, `height`, and meaningful `alt` text
- All internal links via `next/link` or `Link` from `src/i18n/navigation.ts`
- Logo: use `<Image src="/images/logo.svg" alt="innon" />`, not text

---

## SEO — Required on Every Page

Use `generatePageMetadata()` from `src/lib/metadata.ts`. Every page must export `generateMetadata`.

### Per page
- Unique `title` including "innon"
- `description` 150–160 chars, in the page's locale
- `openGraph` with image (1200×630)
- `alternates.canonical` + `alternates.languages` (hreflang `is` ↔ `en`)

### JSON-LD
- Home: `LocalBusiness` + `WebSite` schemas (via `src/lib/schema.ts`)
- Portfolio items: `CreativeWork` schema (when implemented)

### Sitemap & robots.txt
Generated by next-sitemap (`next-sitemap.config.js`), runs as `postbuild` script.

---

## Performance Targets

- Lighthouse ≥ 90 on all four metrics
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
- Images: WebP via `next/image` with `sizes` prop
- Fonts: `next/font` only — no external CDN requests

---

## Deployment

- Vercel (auto-deploy on push to `main`)
- Environment variables in Vercel dashboard — never committed
- Branch strategy: `main` = production, feature branches for changes

---

## What This Site Is NOT

- Not a client project — no admin UI
- Not e-commerce
- Not a blog (no `/blog` in v1)
- Not multi-tenant or SaaS

Keep the codebase lean. Resist adding dependencies.

---

## Placeholder Values (replace before launch)

| Placeholder | Replace with |
|---|---|
| `[domain]` | Your `.is` domain |
| `[CONTACT_EMAIL]` | Your business email address |
| `[Founder]` | Your name (for About page) |
