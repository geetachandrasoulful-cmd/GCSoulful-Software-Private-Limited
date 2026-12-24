# GCSoulful — Corporate Website

Production-ready marketing site for **GeetaChandraSoulful Software Private Limited** (CIN
`U62011KA2026PTC233378`, incorporated 7 December 2026) — enterprise integration, IT consulting,
software development, AI solutions, workforce services and technology training, under the
short brand **GCSoulful** ("Excellence with Passion").

Built with Next.js (App Router), TypeScript and Tailwind CSS v4. All copy lives in typed content
modules under `src/content/`, so the site can be updated without touching page components.

> **Full end-to-end project documentation** (company record, architecture, deployment history,
> operations runbook, open items) — see **[DOCUMENTATION.md](DOCUMENTATION.md)**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript only
```

Node 20+ is required; this project was built and tested on Node 22.

## Stack

| Concern    | Choice                                                        |
| ---------- | ------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, static generation, route handlers)    |
| Language   | TypeScript 5.9 (strict)                                       |
| Styling    | Tailwind CSS 4 (CSS-first `@theme` tokens)                    |
| Icons      | lucide-react                                                  |
| Fonts      | Manrope (display) + Inter (body) via `next/font/google`       |
| Email      | Resend REST API (optional, server-side only)                  |
| Imagery    | Real workplace photography (local, Unsplash licence) + technology logos — no fake client logos |

## Project structure

```
src/
├─ app/                    # routes (App Router)
│  ├─ about/ contact/ careers/ insights/ services/ industries/
│  ├─ technology/ workforce-solutions/ partner-with-us/
│  ├─ privacy-policy/ terms/ cookie-policy/ recruitment-privacy/
│  ├─ api/enquiry/         # business enquiry route handler
│  ├─ api/application/     # candidate application route handler
│  ├─ layout.tsx           # fonts, header, footer, cookie banner, JSON-LD
│  ├─ sitemap.ts robots.ts not-found.tsx
├─ components/
│  ├─ home/                # homepage sections
│  ├─ sections/            # reusable page blocks, tech tabs, legal layout
│  ├─ layout/              # header, footer, utility bar, cookie consent
│  ├─ ui/                  # buttons, headings, visuals, brand logos, hero, CTA band
│  ├─ forms/               # business enquiry + candidate forms, fields
│  └─ icons.tsx            # icon registry (lucide + custom LinkedIn)
├─ content/                # ← edit copy here
│  ├─ site.ts              # company details, navigation, stats, values, process
│  ├─ services.ts          # six service divisions
│  ├─ industries.ts        # eight industries
│  ├─ technologies.ts      # technology domains + role families
│  ├─ brands.ts            # technology logo lookup, per-service logo sets
│  ├─ brand-icons.ts       # generated from Simple Icons (do not hand-edit)
│  ├─ jobs.ts              # open roles
│  ├─ leadership.ts        # executive team (About page)
│  └─ insights.ts          # articles
└─ lib/                    # metadata, schema.org, mailer, utils

scripts/generate-brand-icons.mjs  # refreshes src/content/brand-icons.ts
```

## Editing content

- **Company details, phone, address, CIN/GSTIN, socials** → `src/content/site.ts`.
  Values marked `PLACEHOLDER` must be replaced before launch.
- **Navigation** → `mainNav` and `footerNav` in `src/content/site.ts` (kept in sync with routes).
- **Services / industries / roles / jobs / articles** → their respective files in `src/content/`.
  Adding an item automatically creates its detail page via `generateStaticParams`, and the sitemap
  picks it up.
- **Technology logos** → `src/content/brands.ts` maps platforms to marks from
  `src/content/brand-icons.ts` (generated from Simple Icons). Keep the trademark notice visible:
  logos signal capability, not partnership, certification or endorsement. To add or remove a brand,
  edit the groups/featured list in `scripts/generate-brand-icons.mjs`, re-run
  `node scripts/generate-brand-icons.mjs`, then adjust `src/content/brands.ts` if needed.

## Forms

Both forms are fully built, client-validated and server-validated.

- `POST /api/enquiry` — company, contact, email, service and description are required.
- `POST /api/application` — name, email, role and skills are required; résumé up to 5MB.

Without email credentials, submissions are validated, logged as a non-identifying summary, and the
UI confirms receipt. **No personal data is written to logs.** To enable real email delivery:

1. Copy `.env.example` to `.env.local`.
2. Set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and (for production) `ENQUIRY_FROM_EMAIL` to a verified
   sender domain.
3. Redeploy. Email delivery is server-side only; no key is exposed to the browser.

Both endpoints include a honeypot field, length checks and email-format validation.

## SEO

- Per-page metadata via `src/lib/seo.ts` (canonical, Open Graph, Twitter).
- JSON-LD for Organization, WebSite, Service, JobPosting, Article and BreadcrumbList.
- `sitemap.xml` and `robots.txt` are generated from content.
- `metadataBase` and canonical URLs use `site.url`; change it once in `site.ts`.

## Accessibility

- Semantic landmarks, skip link, visible focus states, labelled form controls.
- Mega-menu supports keyboard focus and Escape; mobile drawer closes on route change.
- Decorative SVG visuals are `aria-hidden`; informative ones have `role="img"` + label.
- Reduced-motion preferences are respected in `globals.css`.

## Before launch

Company registration details were applied on 20 December 2026 from the MCA certificate
(address, CIN `U62011KA2026PTC233378`, SRN `AC8308295`, founded 2026, correct LinkedIn URL) —
see `CONTENT-TODO.md`. Still outstanding before public launch:

1. **Domain email** — the site displays `office@gcsoulful.com` (ensure that mailbox exists in
   hPanel) and the Gmail backup `geetachandrasoulful@gmail.com` for careers. Form notifications
   are delivered to **both** addresses via comma-separated `ENQUIRY_TO_EMAIL` (see item 4).
2. **GSTIN** — intentionally blank in `site.ts`, so the footer omits it. Add the real GSTIN
   to `site.gstin` when issued; it then appears in the footer automatically. Never placeholder it.
3. Have the four legal documents reviewed by counsel (the "draft" wording has been removed
   from the published pages; review is still advised internally).
4. **Configure Resend email delivery** (forms return `emailed:false` until this is done, and the
   UI now tells visitors to email directly in that case): create a Resend API key; verify a
   sending domain in Resend (recommended: `send.gcsoulful.com` subdomain — add its DKIM/SPF DNS
   records at Hostinger without disturbing the Hostinger MX/SPF email records); then in the host
   dashboard set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL="office@gcsoulful.com, geetachandrasoulful@gmail.com"`,
   and `ENQUIRY_FROM_EMAIL` to a verified sender on that subdomain. Redeploy after changing env
   vars. Failures are logged as `[mailer] notification not sent: …` in the host logs.
5. Confirm the sample jobs in `src/content/jobs.ts` are real open roles — replace or remove
   any that are not actively being hired for, since each emits JobPosting structured data.

## Deployment (domain: `gcsoulful.com`)

The app is Next.js with two live API route handlers (`/api/enquiry`, `/api/application`), so it
needs a **Node.js host** — it cannot run as plain HTML/PHP on Hostinger *shared* hosting.

| Option | Verdict |
| --- | --- |
| **AWS Amplify (Gen3)** (app) + Hostinger (domain &amp; email) | **Chosen.** `amplify.jsonc` at repo root runs the Next.js adapter → `.amplify` output. Connect the GitHub `main` branch so Amplify builds on Linux. **Adapter is pinned to `1.1.0`**: version `1.1.1` has a regression (upstream changeset `artifact-route-compile-limit`) where prerender artifact routing rules grow ~330 bytes/page and exceed the edge regex limit, failing deployments with "Routing rules contain N rule(s) the edge would not serve" on sites with ~10+ prerendered pages. The upstream fix (one short extension-based rule) is merged but unreleased — **remove the `@1.1.0` pin once a fixed adapter release (≥1.1.2) is published.** Also never CLI-upload a Windows-built `.amplify/` (backslash separators invalidate its routes). |
| **Vercel** (app) + Hostinger/Cloudflare (domain &amp; email) | Easiest. Push repo → import → set env vars → add `gcsoulful.com`, follow the DNS records Vercel shows. Forms work out of the box. |
| **Hostinger VPS** (KVM 2 or higher) | Works, more manual. Node 22 + PM2 behind an Nginx reverse proxy + Certbot SSL (commands below). |
| Hostinger shared hosting | **Not suitable** for this build (no Node server). Only viable if the site were converted to a static export, which would break the enquiry/application APIs. Don't buy shared for this site; buy the domain there if you like their price, and host the app on Vercel or a VPS. |

### Hostinger VPS path (summary)

```bash
# On the VPS (Ubuntu, Node 22 installed)
git clone <repo> gcsoulful && cd gcsoulful
npm ci && npm run build
npm i -g pm2
PORT=3000 pm2 start npm --name gcsoulful -- start   # app on :3000
pm2 save && pm2 startup
```

Then point an Nginx `server_name gcsoulful.com www.gcsoulful.com;` reverse proxy at
`127.0.0.1:3000`, run `certbot --nginx -d gcsoulful.com -d www.gcsoulful.com`, and in DNS set
`A @` → VPS IP, `CNAME www` → `@` (redirect `www` → apex or vice-versa consistently; the code
canonical is `https://www.gcsoulful.com`, so prefer apex → `www` redirect).

### DNS &amp; email checklist after buying the domain

1. Verify the domain in Resend; add its SPF/DKIM DNS records; set `ENQUIRY_FROM_EMAIL` to a
   verified `…@gcsoulful.com` sender and `ENQUIRY_TO_EMAIL` to the monitored inbox.
2. If using Hostinger/Titan mail, publish the MX/SPF/DKIM records exactly as shown in hPanel,
   create `hello@` and `careers@`, then swap `site.email`/`site.careersEmail` (see above).
3. Submit `https://www.gcsoulful.com/sitemap.xml` to Google Search Console and Bing Webmaster.
4. Confirm `https://www.gcsoulful.com/robots.txt` loads and forms submit successfully end-to-end.

Set secrets in the host dashboard / `.env.local` on the VPS; never commit `.env.local`.
