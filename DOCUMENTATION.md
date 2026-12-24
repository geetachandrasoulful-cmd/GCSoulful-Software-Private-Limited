# GCSoulful — Complete Project Documentation

**GeetaChandraSoulful Software Private Limited** (brand: **GCSoulful**)
Corporate website: https://www.gcsoulful.com

| Field | Detail |
| --- | --- |
| Document version | 1.0 |
| Issued | 24 December 2026 |
| Status | Website live in production; email delivery configuration pending (see §13) |
| Repository | https://github.com/geetachandrasoulful-cmd/GCSoulful-Software-Private-Limited (`main`) |
| Hosting | AWS Amplify (Gen3), production environment |
| Registrar / DNS / Email | Hostinger (`gcsoulful.com`) |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Company & Registration Record](#2-company--registration-record)
3. [Brand Identity](#3-brand-identity)
4. [Leadership](#4-leadership)
5. [Business Focus & Registered Objects](#5-business-focus--registered-objects)
6. [Website Overview](#6-website-overview)
7. [Technology Stack](#7-technology-stack)
8. [System Architecture](#8-system-architecture)
9. [Repository Structure & Content Governance](#9-repository-structure--content-governance)
10. [Pages & Routes Inventory](#10-pages--routes-inventory)
11. [Forms & Email Notification System](#11-forms--email-notification-system)
12. [SEO, Accessibility & Performance](#12-seo-accessibility--performance)
13. [Infrastructure, Accounts & DNS](#13-infrastructure-accounts--dns)
14. [Environment Variables](#14-environment-variables)
15. [Deployment History (Step-by-Step Timeline)](#15-deployment-history-step-by-step-timeline)
16. [Operations Runbook](#16-operations-runbook)
17. [Security & Compliance](#17-security--compliance)
18. [Testing & Verification Performed](#18-testing--verification-performed)
19. [Decision Log](#19-decision-log)
20. [Open Items & Known Limitations](#20-open-items--known-limitations)
21. [Appendices](#21-appendices)

---

## 1. Executive Summary

GCSoulful's corporate website was designed, built, branded to the company's registered identity,
deployed to AWS Amplify, and attached to the `gcsoulful.com` domain between **20–24 December 2026**.

- The site is a production Next.js application (App Router) with statically generated marketing
  pages, dynamic detail pages for services/industries/careers/insights, and two live API route
  handlers powering the business-enquiry and candidate-application forms.
- Legal identity on the site follows the MCA Certificate of Incorporation exactly
  (legal name, CIN, SRN, registered office), while the short trading brand "GCSoulful" is used
  in the logo and headlines.
- The official main-logo picture (gold intertwined "GC" on black) is used across the header,
  footer, favicon, Apple touch icon, schema.org logo, and social/OG image.
- Deployment is continuous: every push to GitHub `main` triggers an AWS Amplify (Gen3) build on
  Linux. A known upstream adapter regression (v1.1.1) was worked around by pinning adapter
  v1.1.0 — see §15 and §20.
- Domain DNS and email remain at Hostinger; the website is served by Amplify via a `www`
  CNAME, with the apex domain redirecting (301) to `www`.

**Current live status (verified 24 Dec 2026):** homepage, sitemap, and robots.txt return
HTTP 200 at `https://www.gcsoulful.com`; apex redirects to `www`. Form **email delivery is
pending Resend configuration** — submissions are validated and accepted, but currently return
`emailed:false` (see §11.4 and §20).

---

## 2. Company & Registration Record

Source of truth in code: `src/content/site.ts`. Values below are as provided from the MCA
Certificate of Incorporation / Income Tax record.

| Item | Value |
| --- | --- |
| Legal name (MCA) | **GEETACHANDRASOULFUL SOFTWARE PRIVATE LIMITED** |
| Legal name (display) | GeetaChandraSoulful Software Private Limited |
| Short brand | GCSoulful |
| CIN | `U62011KA2026PTC233378` |
| Incorporation application SRN | `AC8308295` (referenced dated 07/12/2026) |
| Incorporated / Founded | 7 December 2026 |
| Company type | Private Limited (unlisted) |
| Industry | IT Services and IT Consulting |
| Registered office (mailing address as per ROC record) | Villa No. 25, SSP AR Villa, AB Gardenia Sadahalli, Sadahalli, Devanhalli, Bangalore Rural – 562110, Karnataka, India |
| GSTIN | Not yet issued/provided — intentionally blank in code; footer omits the GSTIN line until a real GSTIN is added to `site.gstin` |
| Head office location (LinkedIn) | Bengaluru, Karnataka 562110, India |
| Company size (LinkedIn) | 2–10 employees |
| Tagline (LinkedIn) | "Excellence with Passion" |
| Motto (company preview site) | Employment and company growth |
| Website | https://www.gcsoulful.com |
| LinkedIn | https://www.linkedin.com/company/gcsoulful-software-private-limited |
| Public phone / WhatsApp | +91 91105 93837 |
| Public email | office@gcsoulful.com (see §11.4 for mail delivery addresses) |

> **Display-name decision:** the MCA name is used verbatim in the footer, legal pages, contact
> page, and structured data (schema.org), so the CIN/PAN/bank record always matches the website.
> "GCSoulful" is used only as the short trading brand in the logo and headlines.

---

## 3. Brand Identity

| Element | Standard |
| --- | --- |
| Primary logo | Official main-logo picture — gold intertwined "GC" monogram on black |
| Master file | `public/brand/main-logo.jpeg` (1536×1536, untouched original) |
| Web derivative | `public/brand/gcsoulful-logo.jpg` — tight crop of the master so the monogram stays legible at small sizes (header showed tiny if the wide black margins were kept) |
| Logo usages | Header + mobile menu + footer + 404 page (`LogoMark` in `src/components/ui/logo.tsx`), favicon (`src/app/icon.png`, 512×512), Apple touch icon (`src/app/apple-icon.png`, 180×180), Organization schema logo, OG/social image (`public/og-image.png`, 1200×630, embeds the picture) |
| Wordmark | HTML text "GC**Soulful**" beside the picture mark (the picture contains no text), with tagline "Excellence with Passion" beneath |
| Colours | Deep forest green (`#0A211A` family), cream (`#FCFBF7` family), gold accent (`#C8A24A`, gradient `#F5D67A → #9C7A2E`), black (`#050505`, browser theme colour) — tokens in `src/app/globals.css` |
| Typography | Manrope (display/headings) + Inter (body), loaded via `next/font/google` |
| LinkedIn alignment | Logo colours/tagline matched to the company's LinkedIn page (black + gold, "Excellence with Passion"). Note: the LinkedIn About text still contains typos ("GCSoulfull", "Bengluru") — fix on LinkedIn itself |

The earlier neon-lime animated logo from the preview site (`Company_temp_web`) was **not**
carried over; it conflicts with the LinkedIn black/gold identity.

---

## 4. Leadership

Source: `src/content/leadership.ts` (integrated from the company preview site into the About
page). Portraits: `public/team/*.webp`. Personal email addresses from the preview site are
deliberately **not** published; contact is via the company email/LinkedIn only.

| Name | Role | LinkedIn |
| --- | --- | --- |
| Chandra Mouli Dronadula | Founder & Chief Executive Officer (CEO) | linkedin.com/in/chandra-mouli-drona |
| Sri Vishnu Dronadula | Co-Founder, Managing Director & COO | linkedin.com/in/sri-vishnu-dronadula-a429b2259 |
| Sri Nikhil Dronadula | Co-Founder & Chief Technology Officer (CTO) | linkedin.com/in/srinikhildronadula |
| Geeta Dronadula | Co-Founder & Director — Culture and People | — (none published) |

---

## 5. Business Focus & Registered Objects

Primary focus (company statement): **B2B enterprise integration, AI & cybersecurity projects,
AI integration of client infrastructure, and technology advisory** — with employment and company
growth as the stated motto. Supporting lines: software/web delivery and practical technology
education & training.

Core services (aligned with the LinkedIn About section):

1. **Enterprise Integration & Middleware** — IBM technologies, MuleSoft, API integration/management, system connectivity & data exchange
2. **IT Consulting & Technology Services** — consulting, enterprise solutions, implementation & integration support
3. **Software Development** — custom software, web applications, backend & API solutions
4. **Artificial Intelligence & Machine Learning** — AI applications, ML solutions, intelligent automation, computer vision/applied AI
5. **Talent Development** — technical training, mentorship, practical learning (IBM/MuleSoft integration foundations are the planned first learning tracks)

The six registered objects summarised on the About page (from the preview site's mission
section): (1) bespoke software/systems/integration, (2) technology consultancy/QA/learning
delivery, (3) partnerships/platforms/business enablement, (4) practical technology education &
training, (5) websites & web applications, (6) technology products/tools & after-sales services.

Website service divisions (6): IT Staffing & Workforce · Software & Digital Engineering ·
AI & Generative AI · Cybersecurity · Cloud, Data & DevOps · Enterprise Integration.
Industries covered (8): BFSI, Healthcare & Life Sciences, Retail & E-commerce, Manufacturing,
Telecommunications, IT & Software, Logistics & Supply Chain, Energy & Utilities.
Engagement models offered (9): Staff Augmentation, Contract Staffing, Permanent Recruitment,
Contract-to-Hire, Dedicated Teams, Offshore Development Centre, Managed Services,
Project-Based Delivery, Consulting Engagement.

---

## 6. Website Overview

| | |
| --- | --- |
| Purpose | Corporate presence: explain services, build credibility with enterprise clients and partners, attract candidates, publish insights |
| Primary audiences | Enterprise technology buyers; staffing/workforce partners; engineering candidates; learners |
| Canonical domain | `https://www.gcsoulful.com` (apex `gcsoulful.com` 301-redirects to `www`) |
| Languages | English (`en_IN` locale metadata) |
| Key conversion paths | Business enquiry form (`/contact`, `/partner-with-us`, service pages), candidate application (`/careers`), recruiter/partner contact, LinkedIn follow |

---

## 7. Technology Stack

Defined in `package.json` (Node 22 used locally; Amplify build image builds the same lockfile):

| Concern | Choice |
| --- | --- |
| Framework | **Next.js 16.5.1** (App Router, static generation + SSR route handlers) |
| UI runtime | React 19.3.1 |
| Language | TypeScript 5.9.3 (strict) |
| Styling | Tailwind CSS 4.3.5 (CSS-first `@theme` tokens in `src/app/globals.css`) |
| Icons | lucide-react 1.89.0 (+ generated Simple Icons set for technology logos) |
| Fonts | Manrope + Inter via `next/font/google` |
| Email | Resend REST API (server-side only) — configuration pending, §11.4 |
| Hosting | AWS Amplify Gen3 (adapter `@aws-amplifygen3/adapter-nextjs`, **pinned 1.1.0**, §15) |
| Domain/DNS/Email | Hostinger |
| Source control | GitHub (`main` branch, continuous deployment) |

Next.js features used (verified in code): **App Router**, **Server Components** (pages/layouts),
**Client Components** (9 files with `"use client"` — header, forms, accordions, lists, cookie
consent, reveal), **Route Handlers** (`/api/enquiry`, `/api/application`, both `POST`, dynamic ƒ).
Not used: Server Actions, databases, middleware, ISR (`revalidate`), edge runtime.

---

## 8. System Architecture

```
                        ┌─────────────────────────────────────────────┐
  Developer push        │  GitHub repository (main branch)            │
  ────────────────────► │  geetachandrasoulful-cmd/                   │
                        │  GCSoulful-Software-Private-Limited         │
                        └──────────────────┬──────────────────────────┘
                                           │ git-connected continuous deployment
                                           ▼
                        ┌─────────────────────────────────────────────┐
                        │  AWS Amplify Gen3 (us-east-1)               │
                        │  build: npm ci → adapter-nextjs@1.1.0       │
                        │  output: .amplify (static + compute bundle) │
                        └──────────────────┬──────────────────────────┘
                                           │
              ┌────────────────────────────┼────────────────────────────┐
              ▼                            ▼                            ▼
     CloudFront edge (static/      Compute function           Amplify URL
     prerendered pages, images)    (SSR pages + /api/*)       *.amplify.app
              └────────────────────────────┬────────────────────────────┘
                                           │
   Visitor ──► www.gcsoulful.com ──► Hostinger DNS ──► Amplify (CNAME)
   Visitor ──► gcsoulful.com ──► 301 redirect ──► www.gcsoulful.com
                                           │
   Form submit ──► /api/enquiry ──► Resend API ──► office@gcsoulful.com
                                           └──► geetachandrasoulful@gmail.com
   Inbound mail ──► Hostinger MX (mx1/mx2.hostinger.com) ──► Hostinger mailboxes
```

Rendering model: marketing/detail pages are **statically generated (SSG)** at build time from
typed content files; the two API routes run **on demand (dynamic ƒ)** in Amplify's compute
environment. No database is attached — all content is in the repository.

---

## 9. Repository Structure & Content Governance

```
src/
├─ app/            routes (App Router) + api/ route handlers + icon.png/apple-icon.png
├─ components/     layout (header/footer/utility/cookie), home, sections, ui, forms, icons
├─ content/        ← SINGLE SOURCE OF TRUTH for copy/data (edit here, not in pages)
│   ├─ site.ts         company record (legal name, CIN, address, contacts, nav, values…)
│   ├─ services.ts     6 service divisions
│   ├─ industries.ts   8 industries
│   ├─ technologies.ts technology domains + role families
│   ├─ brands.ts / brand-icons.ts   technology logo marks (Simple Icons, generated)
│   ├─ leadership.ts   executive team (About page)
│   ├─ jobs.ts         open roles (see §20 — confirm before treating as live hiring)
│   ├─ insights.ts     4 articles
│   └─ photos.ts       imagery mapping
├─ lib/            seo.ts (metadata), schema.ts (JSON-LD), mailer.ts (Resend), utils.ts
public/
├─ brand/          main-logo.jpeg (master), gcsoulful-logo.jpg (cropped derivative)
├─ team/           leadership portraits (webp)
├─ images/         workplace photography (19 local files, Unsplash licence)
└─ og-image.png    1200×630 social image (embeds main logo)
scripts/           generate-brand-icons.mjs (refresh brand-icons.ts)
amplify.jsonc      Amplify Gen3 deployment config
Company_temp_web/  LOCAL preview-site archive only — git-ignored, never deployed
                   (nested repo; contains personal emails — must not be published)
```

**Content rule:** company details, contact info, and registration numbers live **only** in
`src/content/site.ts`; pages, footer, legal text, schema.org, and metadata all read from it.
Adding a service/industry/job/article entry automatically creates its detail page
(`generateStaticParams`) and sitemap entry.

---

## 10. Pages & Routes Inventory

Build generates **48 routes** (`npm run build`, Turbopack). Principal pages:

| Area | Routes |
| --- | --- |
| Core | `/` (home), `/about`, `/contact` |
| Services | `/services` + 6 detail pages (`it-staffing`, `software-engineering`, `ai-generative-ai`, `cybersecurity`, `cloud-data-devops`, `enterprise-integration`) |
| Industries | `/industries` + 8 detail pages (`bfsi`, `healthcare`, `retail-ecommerce`, `manufacturing`, `telecommunications`, `it-software`, `logistics-supply-chain`, `energy-utilities`) |
| Technology | `/technology` (capability stacks; logos are capability signals, **not** partnership claims) |
| Workforce | `/workforce-solutions` (engagement models, process) |
| Partner | `/partner-with-us` |
| Careers | `/careers` + 8 role pages (see §20) + speculative-application form |
| Insights | `/insights` + 4 articles |
| Legal | `/privacy-policy`, `/terms` (Bengaluru jurisdiction), `/cookie-policy`, `/recruitment-privacy` |
| System | `/sitemap.xml`, `/robots.txt`, `/icon.png`, `/apple-icon.png`, 404 page |
| APIs (dynamic) | `POST /api/enquiry`, `POST /api/application` (see §11) |

Navigation: header mega-menus (Services/Industries), utility bar (email/phone/locations/
LinkedIn), full footer sitemap, skip-link, mobile drawer.

---

## 11. Forms & Email Notification System

### 11.1 Business enquiry form (`/api/enquiry`)

- Client + server validation. Required: company, contact name, email, service, description.
- Honeypot field (bots fill it; silently accepted), length and email-format checks.
- On success the UI confirms receipt. If email delivery fails, the UI now honestly shows
  "email us directly at office@gcsoulful.com" instead of a false success.

### 11.2 Candidate application form (`/api/application`)

- Required: full name, email, role, skills; consent checkbox; résumé upload ≤ 5 MB
  (PDF/DOCX) sent as a Resend attachment.

### 11.3 Mailer (`src/lib/mailer.ts`)

- Resend REST API (`POST https://api.resend.com/emails`), server-side only; API key never
  reaches the browser.
- **Multiple recipients:** `ENQUIRY_TO_EMAIL` accepts a comma/semicolon list — one email is
  delivered to every address (deduplicated, invalid entries dropped).
- `reply_to` is set to the submitter's email, so replies go straight to the client/candidate.
- Failures log a non-identifying reason (`[mailer] notification not sent: …`) to the host logs
  for diagnosis. No personal data is written to logs.
- Without credentials, submissions are validated and the API returns `emailed:false`
  (deliberate safe default — nothing is silently lost, and the UI tells the visitor).

### 11.4 Current delivery configuration — PENDING

**Target recipients for both forms:** `office@gcsoulful.com` **and**
`geetachandrasoulful@gmail.com`.

As verified on 24 Dec 2026, the live API still returns `emailed:false`. To complete delivery:

1. Hostinger: ensure the `office@gcsoulful.com` mailbox exists (MX already points to Hostinger).
2. Resend: create an API key; verify a sending domain (recommended: **`send.gcsoulful.com`**
   subdomain — add its DKIM/SPF records at Hostinger without touching the Hostinger MX/SPF
   email records). The Resend test sender (`onboarding@resend.dev`) only delivers to the
   Resend account owner's address, so it cannot reach both inboxes.
3. Amplify (production env vars, §14): set `RESEND_API_KEY`,
   `ENQUIRY_TO_EMAIL="office@gcsoulful.com, geetachandrasoulful@gmail.com"`,
   `ENQUIRY_FROM_EMAIL` to a verified sender on that subdomain.
4. Redeploy production; submit a test enquiry and confirm delivery to both inboxes.

Until step 3 is done, visitors see the direct-email fallback message on delivery failure.

---

## 12. SEO, Accessibility & Performance

- **Metadata:** per-page titles/descriptions via `src/lib/seo.ts`; canonical domain
  `https://www.gcsoulful.com`; Open Graph/Twitter cards with `/og-image.png`.
- **Structured data (JSON-LD):** Organization (legal name, CIN identifier, address, logo,
  sameAs LinkedIn), WebSite, Service, JobPosting, Article, BreadcrumbList (`src/lib/schema.ts`).
- **Sitemap/robots:** generated from content (`src/app/sitemap.ts`, `robots.ts`); both return
  HTTP 200 in production. Submit `sitemap.xml` to Google Search Console / Bing Webmaster Tools.
- **Accessibility:** semantic landmarks, skip link, labelled controls, visible focus rings,
  keyboard-operable menus/drawer, `prefers-reduced-motion` support, alt text on imagery.
- **Performance:** static prerendering + edge caching, AVIF/WebP images, local photography
  (no third-party runtime dependencies except Google Fonts), compressed responses.

---

## 13. Infrastructure, Accounts & DNS

| Service | Account / Identifier | Role |
| --- | --- | --- |
| Domain registrar + DNS + email | Hostinger (`gcsoulful.com`) | Domain, authoritative DNS, mailboxes (MX → `mx1/mx2.hostinger.com`, SPF TXT present) |
| Source control | GitHub `geetachandrasoulful-cmd/GCSoulful-Software-Private-Limited` (**public** repo, `main`) | Code + continuous deployment trigger. Contains no secrets; consider making private |
| Application hosting | AWS Amplify **Gen3**, region `us-east-1`, account `166952590494`, app `gcsoulful-software-private-limited` | Build + hosting (CloudFront edge + compute). Production URL: `https://gcsoulful-software-private-limite-u6v3iw.amplify.app` |
| Email delivery (forms) | Resend | **Pending configuration** (§11.4) |
| LinkedIn | linkedin.com/company/gcsoulful-software-private-limited | Brand/social presence |
| Code hosting (local archive) | `Company_temp_web/` (local only, git-ignored) | Original preview site — **not** deployed, must not be published (personal emails) |

**DNS snapshot (verified 24 Dec 2026):**

| Record | Value | Purpose |
| --- | --- | --- |
| `www.gcsoulful.com` CNAME | `gcsoulful-software-private-limite-u6v3iw.amplify.app` → CloudFront (`d1swcfodanquqg.cloudfront.net`) | Website (HTTPS via Amplify-managed ACM certificate) |
| `gcsoulful.com` A | Amplify edge address | Apex → HTTP 301 redirect to `www.gcsoulful.com` |
| `gcsoulful.com` MX | `mx1.hostinger.com` (5), `mx2.hostinger.com` (10) | Hostinger email |
| `gcsoulful.com` TXT | `v=spf1 include:_spf.mail.hostinger.com ~all` (+ Google site verification) | Email SPF / Search Console |
| `send.gcsoulful.com` | — none yet — | To be created for Resend verifying (§11.4) |

---

## 14. Environment Variables

Set in Amplify production environment settings (and `.env.local` locally — never committed;
see `.env.example`). **No secrets exist in the repository.**

| Variable | Required for | Target value | Status (24 Dec 2026) |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Form email delivery | Resend API key (secret) | **Not set** |
| `ENQUIRY_TO_EMAIL` | Form recipients (comma-separated) | `office@gcsoulful.com, geetachandrasoulful@gmail.com` | Not set |
| `ENQUIRY_FROM_EMAIL` | Sender identity | e.g. `GCSoulful Website <website@send.gcsoulful.com>` on a Resend-verified domain | Defaults to Resend test sender |

Changing env vars requires a **redeployment** to take effect.

---

## 15. Deployment History (Step-by-Step Timeline)

| Date (2026) | Step | Result / Commit |
| --- | --- | --- |
| 07 Dec | Incorporation application filed (SRN `AC8308295`, per company record) | Company incorporated; CIN issued |
| 09–20 Dec | Website built locally (Next.js, content modules, legal pages drafted); identified placeholders (address/CIN/phone/linkedin) | Build passing locally |
| 20 Dec | MCA details applied site-wide (legal name, CIN, Bangalore Rural address, founded 2026, correct LinkedIn, real phone `+91 91105 93837`, interim Gmail); LinkedIn black/gold brand + "Excellence with Passion"; About integrated with preview-site objects + leadership; legal pages corrected (Bengaluru jurisdiction, draft disclaimers removed) | Commit `320d304` |
| 20 Dec | GitHub repository created and site pushed first (116 files; `Company_temp_web/`, `node_modules`, `.next`, secrets excluded) | `320d304` on `main` |
| 22 Dec | Official main-logo picture supplied by company and applied everywhere (mark, favicon, Apple icon, schema, OG) | Shipped in `2a14508` |
| 23 Dec (1st Amplify deploy) | AWS Amplify Gen3 app created from GitHub `main`; deployment **failed**: *"Routing rules contain 3 rule(s) the edge would not serve: routes[123..125]"* + *"couldn't find build output directory"* | Diagnosed: repo missing `amplify.jsonc` (Gen3 adapter/output config) |
| 23 Dec | Added `amplify.jsonc` (adapter build → `.amplify`), `.gitignore` for `.amplify/`, logo changes | Commit `2a14508`, pushed |
| 23 Dec (2nd deploy) | Cloud build **succeeded** (adapter artifacts ready) but deployment still **rejected routes [123]–[125]** | Root cause isolated to adapter-generated routing rules |
| 23 Dec | Reproduced locally: adapter bundles ~200 prerendered filenames per rule, capped at 4,000 chars (rules of 3,985/3,958/3,149 chars) — exceeds edge routing limit. Found upstream AWS changeset `artifact-route-compile-limit`: **adapter 1.1.1 regression**; fix merged upstream but **unreleased** (npm latest still 1.1.1) | `1.1.0` tested locally: 156 routes, max length 79 chars |
| 23 Dec | Pinned adapter in `amplify.jsonc` to `@1.1.0` | Commit `75d226f`, pushed |
| 23 Dec | **Deployment succeeded** on Amplify production URL; all pages/API routes live | `*.amplify.app` HTTP 200 |
| 23 Dec | Custom domain attached: `www.gcsoulful.com` CNAME → Amplify (production), apex → 301 redirect to `www`; Hostinger MX/SPF preserved | Domain live |
| 23 Dec | Email: multi-recipient mailer (both inboxes), honest failure UX, displayed email → `office@gcsoulful.com` | Commit `29d5af1`, pushed/redeployed |
| 24 Dec | Verification: `www` 200, apex 301→`www`, sitemap/robots 200, DNS confirmed; enquiry API returns `emailed:false` | **Resend configuration remains the only pending delivery step (§11.4)** |

---

## 16. Operations Runbook

**Make a content/legal change**
1. Edit only `src/content/site.ts` (company facts) or the relevant `src/content/*.ts` file.
2. `npm run typecheck && npm run build` locally.
3. Commit + push to `main`. Amplify auto-builds and deploys production.

**Change a form recipient or sender**
Set env vars in Amplify (production) per §14, then redeploy. Verify with a test submission;
check both inboxes and Amplify compute logs (`[mailer]` lines) / Resend dashboard on failure.

**Rollback**
Amplify console → app → Deployments → promote/redeploy the previous successful deployment.

**GSTIN (when issued)**
Set `site.gstin` in `src/content/site.ts` to the real GSTIN, commit, push. Footer + schema
update automatically. Never enter a placeholder.

**Adapter unpin (when AWS releases the fix)**
When `@aws-amplifygen3/adapter-nextjs` ≥1.1.2 (or a release containing the
`artifact-route-compile-limit` fix) is published: change `amplify.jsonc` build to
`npx @aws-amplifygen3/adapter-nextjs`, push, confirm production deploy succeeds.

**Domain/email hygiene**
Keep Hostinger auto-renew on for `gcsoulful.com`; keep MX/SPF records intact when adding
Resend records (use the `send.` subdomain for Resend to avoid SPF conflicts); ensure
`office@gcsoulful.com` mailbox exists in hPanel.

**Monitoring**
AWS Billing/cost alerts on the Amplify account; Amplify deployment status after each push;
periodic check of `https://www.gcsoulful.com/sitemap.xml` and form test submissions.

---

## 17. Security & Compliance

- No secrets in Git (`.env*.local` ignored; Resend key lives only in host env vars).
- Forms: server-side validation, honeypot anti-bot field, email-format/length checks,
  résumé size cap (5 MB), non-identifying logging (no submission content in logs).
- Transport: HTTPS everywhere (Amplify-managed ACM certificate, auto-renewal); `poweredByHeader`
  disabled; compression on.
- Email: `reply_to` is the submitter; notifications go only to company-controlled inboxes.
- Legal pages published: Privacy Policy, Terms & Conditions, Cookie Policy, Recruitment
  Privacy Notice. **Recommendation:** have counsel review all four (DPDP Act/IT Act) — this is
  an internal action item; the pages no longer carry "draft" wording.
- Repository is **public**: source, photos, and company registration details are public by
  design, but consider switching the repo to private in GitHub Settings. The local
  `Company_temp_web/` archive (personal email addresses) must **never** be pushed.

---

## 18. Testing & Verification Performed

| Area | Method | Result |
| --- | --- | --- |
| Type safety | `npm run typecheck` | Pass (multiple runs, incl. 23 Dec mailer/form changes) |
| Production build | `npm run build` | Pass — 48 routes generated |
| Adapter reproduction | Ran `@aws-amplifygen3/adapter-nextjs` (1.1.1) locally | Reproduced oversized routes [123]–[125] (3,985/3,958/3,149 chars) |
| Adapter 1.1.0 comparison | Same run pinned to 1.1.0 | 156 routes, max 79 chars — adopted as fix |
| Recipient parser | Unit cases via tsx (comma/semicolon/dedupe/invalid/empty) | 6/6 pass |
| Mailer API path | Local server + dummy Resend key, both recipients set | Resend 401 logged as `[mailer] … Provider responded 401`, API returned `emailed:false` |
| Live site | HTTP checks 24 Dec 2026 | `www` 200, apex 301→`www`, sitemap/robots 200, Amplify URL 200, main logo deployed |
| DNS | `Resolve-DnsName` | www CNAME→Amplify, apex redirect, MX/SPF (Hostinger) intact |
| Form endpoint (live) | Diagnostic POST | `{"ok":true,"emailed":false}` — confirms Resend env vars still to be set (§11.4) |

---

## 19. Decision Log

| # | Decision | Rationale |
| --- | --- | --- |
| D1 | MCA legal name on site; "GCSoulful" as short brand | CIN/PAN/bank records must match the public site exactly |
| D2 | Domain `gcsoulful.com` at Hostinger | Matches brand/LinkedIn slug; bought and DNS-managed at Hostinger |
| D3 | Host app on AWS Amplify (not Hostinger shared/VPS) | Managed SSR hosting with CDN/HTTPS/rollback; shared hosting cannot run Next.js route handlers; avoids VPS maintenance |
| D4 | `www` serves the site, apex 301→`www` | Matches code canonical URLs (`www`), avoids duplicate-content/SEO split |
| D5 | DNS stays at Hostinger ("Manually managed" in Amplify) | Preserves Hostinger MX/SPF email records; NS delegation to Route 53 would break email unless rebuilt |
| D6 | Adapter pinned to 1.1.0 | 1.1.1 regression (upstream changeset) breaks deployments for sites with many prerendered pages; fix merged upstream, unreleased at time of writing |
| D7 | Official logo picture used everywhere (tight crop derivative) | Company-supplied master logo; crop keeps monogram legible at favicon/header sizes |
| D8 | `Company_temp_web/` excluded from GitHub | Nested archive repo containing personal emails; its content was integrated into the main site |
| D9 | GSTIN omitted (blank) until issued | No placeholder registration numbers on a public "legit" site; one-line addition later |
| D10 | Form notifications to **both** office@ and Gmail | Domain inbox as primary + Gmail backup so enquiries are never missed |
| D11 | Honest form failure UX | If email delivery is not configured/fails, visitors are told to email directly instead of a false success |

---

## 20. Open Items & Known Limitations

| # | Item | Priority | Next step |
| --- | --- | --- | --- |
| O1 | **Resend email delivery not configured** — forms accept submissions but `emailed:false`; no notification emails delivered yet | **High** | Follow §11.4 steps 1–4 (mailbox, Resend domain verify on `send.` subdomain, Amplify env vars, redeploy) |
| O2 | Amplify adapter pinned to 1.1.0 | Medium | Unpin when fixed release (≥1.1.2) publishes; see Runbook |
| O3 | Sample job postings (8 roles in `src/content/jobs.ts`) were written as realistic samples and emit JobPosting schema | Medium | Confirm each role is actively being hired for, or replace/remove before relying on Careers as live hiring |
| O4 | Legal pages not yet counsel-reviewed | Medium | Counsel review (DPDP/IT Act); confirm grievance/contact details if required |
| O5 | GSTIN not yet on site | Low | Add real GSTIN to `site.gstin` when issued |
| O6 | `office@gcsoulful.com` mailbox existence assumed by user statement | Medium | Confirm/create in Hostinger hPanel (needed for O1 delivery to that inbox) |
| O7 | LinkedIn page typos ("GCSoulfull", "Bengluru") | Low | Edit LinkedIn About/headquarters text |
| O8 | No analytics installed; Search Console/Bing submission not yet confirmed | Low | Submit sitemap; add analytics only with cookie-consent update |
| O9 | GitHub repo is public | Low | Optionally switch to private in GitHub Settings (no secrets in repo either way) |
| O10 | Testimonials/client logos/case studies intentionally absent | — | Add only with real data; never fabricate |

---

## 21. Appendices

### A. Contact & Account Summary

| Channel | Value |
| --- | --- |
| Website | https://www.gcsoulful.com |
| Office email | office@gcsoulful.com |
| Backup/Gmail | geetachandrasoulful@gmail.com |
| Phone/WhatsApp | +91 91105 93837 |
| LinkedIn (company) | linkedin.com/company/gcsoulful-software-private-limited |
| GitHub | github.com/geetachandrasoulful-cmd/GCSoulful-Software-Private-Limited |

### B. Commit History (deployment-relevant)

| Commit | Date | Summary |
| --- | --- | --- |
| `320d304` | 2026-12-20 | Initial site: MCA registration, LinkedIn brand, leadership, deployment docs |
| `2a14508` | 2026-12-23 | Amplify Gen3 config (`amplify.jsonc`) + main-logo branding |
| `75d226f` | 2026-12-23 | Pin Amplify adapter to 1.1.0 (1.1.1 regression workaround) |
| `29d5af1` | 2026-12-23 | Multi-recipient form email (office@ + Gmail), honest failure UX |

### C. Key File Map

| File | Purpose |
| --- | --- |
| `src/content/site.ts` | Master company record — edit company facts here only |
| `src/lib/mailer.ts` | Resend delivery + recipient parsing |
| `src/app/api/enquiry/route.ts` / `application/route.ts` | Form endpoints |
| `amplify.jsonc` | Amplify build config (adapter pin lives here) |
| `.env.example` | Env var template (no secrets) |
| `README.md` | Developer quick-start + deployment summary |
| `CONTENT-TODO.md` | Pre-launch registry (historical + remaining checks items) |
| `DOCUMENTATION.md` | This document |

### D. Glossary

- **CIN** — Corporate Identification Number (MCA-issued company registration number)
- **SRN** — Service Request Number (MCA filing reference)
- **SSG/SSR** — Static Site Generation / Server-Side Rendering
- **Gen3** — AWS Amplify's current hosting/compute platform (`amplifygen3` adapter/ARNs)
- **MX/SPF/DKIM** — DNS records for mail routing and sender authentication
- **Canonical URL** — the single preferred URL for a page (`www.gcsoulful.com` here)

---
*End of documentation — v1.0, 24 December 2026. Update this file whenever registration,
infrastructure, or deployment configuration changes.*
