# CONTENT-TODO — pre-launch registry

Everything on this list is either a placeholder, an unverified claim, or a deliberate sample.
Work top to bottom before the site goes public. Each entry names the file where the value lives.

Last updated: 20 December 2026

> **20 Dec 2026 — registration applied.** MCA details now live in `src/content/site.ts`:
> legal name **GeetaChandraSoulful Software Private Limited**, CIN `U62011KA2026PTC233378`,
> SRN `AC8308295`, incorporated 7 Dec 2026, registered office Villa No. 25, SSP AR Villa,
> AB Gardenia Sadahalli, Sadahalli, Devanhalli, Bangalore Rural 562110, Karnataka; founded
> 2026; LinkedIn `company/gcsoulful-software-private-limited`; phone `+91 91105 93837`;
> interim email `geetachandrasoulful@gmail.com`. Logo/OG redrawn to the LinkedIn gold-on-black
> GC monogram with tagline "Excellence with Passion"; leadership + registered-focus sections
> added to About from `Company_temp_web`. §1 below is kept as the historical record.
> **Still open:** domain purchase + mailbox swap, GSTIN (blank = hidden), counsel review of
> legal pages, confirming sample jobs are real, Resend/domain verification. See README
> "Deployment (domain: gcsoulful.com)".

---

## 1. Blocking placeholders (must replace)

All in `src/content/site.ts` unless stated.

| # | What | Current value | Notes |
| - | ---- | ------------- | ----- |
| 1 | Registered office address line 1 | `PLACEHOLDER — Registered office address` | Legal requirement on the contact page and footer indirectly. |
| 2 | Registered office line 2 | `PLACEHOLDER — Building / floor` | — |
| 3 | Postal code | `500000` | Placeholder PIN for Hyderabad. Replace with the real PIN. |
| 4 | Company CIN | `PLACEHOLDER — Company CIN` | Printed in the footer. Get from the MCA certificate. |
| 5 | GSTIN | `PLACEHOLDER — GSTIN` | Printed in the footer. |
| 6 | Phone | `+91 00000 00000` | Display value in utility bar, footer, contact, partner pages. |
| 7 | Phone href | `+910000000000` | E.164 digits only, used in `tel:` links. Must match #6. |
| 8 | Legal entity name | `GCSoulful Software Private Limited` | Confirm exact registered spelling (e.g. “Private Limited” vs “Pvt Ltd”). Used in footer, legal pages, schema. |
| 9 | Domain | `https://www.gcsoulful.com` | Drives canonical URLs, sitemap, robots, JSON-LD. Confirm before deploy. |
| 10 | Email addresses | `hello@`, `careers@` | Confirm the mailboxes exist and are monitored. |
| 11 | LinkedIn URL | `linkedin.com/company/gcsoulful` | Verify the page exists. Remove the icon if there is no page. |
| 12 | Founded year | `2024` | Used in Organization schema. Correct if different. |

Also confirm `site.locations` (`Hyderabad`, `Bengaluru`, `Remote · Global`) reflects reality — do not list an
office that does not exist.

---

## 2. Claims to verify before publishing

These read as commitments, not numeric claims, but each should be operationally true.

- **“First shortlist 24–48h”** — `site.ts` `stats`, service detail “At a glance”, home hero badge.
  Only keep this if the team can consistently meet it for standard roles. Otherwise use “typically within
  a week”.
- **“100% profiles screened”** — `stats`. True by process definition, but keep it only if screening notes
  are genuinely recorded for every profile.
- **“Nine engagement models”** — `engagementModels`. Confirm all nine are actually offered and contractable.
- **Service scope** — `services.ts`. Every capability listed should be something the team can staff or
  deliver. Remove anything aspirational.
- **Industry pages** — `industries.ts`. The layout includes the line “not claims of existing delivery in
  every one”. Keep that hedge unless you can evidence delivery in all eight sectors.
- **Role catalogues** — `technologies.ts` `roleFamilies` and service `roles`. These are recruiting
  capabilities; confirm each family is genuinely screened, or trim.
- **Response time** — `site.responseTime` “Within one business day”. Only promise what the inbox can meet.
- **No vendor-partner claims** — the Technology page and Terms explicitly disclaim AWS/Microsoft/SAP/etc.
  partnership. Do not add partner badges anywhere unless documented agreements exist.

---

## 3. Sample content (replace or confirm)

These are written as realistic samples so the site looks complete. They are **not real openings or
published articles**. Replace with your own before launch, or keep them clearly framed as illustrative.

- **Open roles** — `src/content/jobs.ts` (8 roles).
  - `posted` dates are set in the future relative to some launch dates; update to real posting dates.
  - Locations/salaries/levels are invented. JobPosting JSON-LD is emitted for each — Google may index
    them. Do not publish roles you are not actively hiring for.
- **Articles** — `src/content/insights.ts` (4 articles, fully written).
  - Authors are “GCSoulful Engineering”, “GCSoulful AI Practice”, etc. Change to real bylines if desired.
  - Dates, reading times and claims are illustrative.
- **Stats band** — `site.ts` `stats`. Values are structural (6 divisions, 8 industries), not performance
  metrics. No client counts, revenue or “years of experience” claims were fabricated — keep it that way
  unless the numbers are real and defensible.
- **Testimonials / client logos** — intentionally **absent**. Do not add fake ones.

---

## 4. Legal documents (review required)

Four documents are drafted in plain language and are good-faith starting points, **not legal advice**:

- `src/app/privacy-policy/page.tsx`
- `src/app/terms/page.tsx`
- `src/app/cookie-policy/page.tsx`
- `src/app/recruitment-privacy/page.tsx`

Before launch:

1. Have counsel review all four against Indian DPDP Act, IT Act and any client-market requirements
   (UK GDPR / EU GDPR if you serve those markets).
2. Insert the real grievance officer / data-protection contact if one is required.
3. Confirm the governing-law jurisdiction in Terms (currently Hyderabad, Telangana).
4. Confirm retention periods rather than “a defined period” wording, where you can.
5. The cookie policy lists only `gc-cookie-consent` today. If analytics (GA4, Plausible, etc.) is added,
   update the policy and the consent banner together.

---

## 5. Forms and email delivery

- Env template: `.env.example`. Copy to `.env.local` for local testing; set the same vars in the host
  dashboard for production.
- Required for live email: `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`. Recommended: `ENQUIRY_FROM_EMAIL` on a
  **verified domain** (the `onboarding@resend.dev` sender only delivers to the account owner).
- Without credentials, both forms still validate and show a success state, and the API returns
  `emailed: false`. This is deliberate — no submission is lost silently, but nothing is emailed either.
- Both endpoints log only a non-identifying summary. If you add CRM integration, keep personal data out
  of logs.
- Test both forms after configuring email: enquiry with and without attachments, application with a
  PDF/DOCX over and under 5MB, and the honeypot path.

---

## 6. Imagery and brand assets

- **Photography** — real working photos (Unsplash licence) are downloaded locally into `public/images/`
  and rendered through `PhotoVisual` (`src/components/ui/photo.tsx`), with per-service / per-industry /
  per-category mappings in `src/content/photos.ts`. Replace them with your own team/office photography
  when available (same filenames, or update `photos.ts`). The hand-built SVG scenes in
  `src/components/ui/visual.tsx` remain available as decorative fallbacks.
- **Technology logos** — `src/content/brand-icons.ts` is generated from
  [Simple Icons](https://simpleicons.org) (CC0 1.0) by `scripts/generate-brand-icons.mjs`, which mixes
  the current release with v12.1.0 for brands Simple Icons has since removed (IBM, AWS, Azure,
  Microsoft, MuleSoft, Oracle, Salesforce, Power BI, Tableau, dbt). Render them through
  `src/components/ui/brand-logo.tsx` (`BrandLogo`, `BrandTile`, `BrandGrid`, `TechChip`,
  `BrandMarquee`).
  - These marks identify tools and platforms our teams work with. They are **not** client logos,
    partner badges, certifications or endorsements. Keep the trademark notice visible wherever a logo
    wall appears.
  - If a vendor objects to a mark, remove its slug from `src/content/brands.ts` and the generator
    groups/featured list, then re-run `node scripts/generate-brand-icons.mjs`.
- **Logo** — done (22 Dec 2026): the official main-logo picture is the master file
  `public/brand/main-logo.jpeg`; `public/brand/gcsoulful-logo.jpg` is its tight crop used by
  `LogoMark` (`src/components/ui/logo.tsx`, header/footer/404) and the Organization schema.
- **OG image** — `public/og-image.png` (1200×630) now embeds the main-logo picture; referenced by
  `src/app/layout.tsx` and `src/lib/seo.ts`. Regenerate if the headline or brand changes.
- **Favicon** — done: `src/app/icon.png` (512×512) and `src/app/apple-icon.png` (180×180) are
  crops of the main-logo picture.
- Typography: Manrope + Inter via `next/font/google`. If the site must work fully offline/air-gapped,
  self-host the font files instead.

---

## 7. SEO and analytics

- `site.url` must be the final production domain, with or without `www` matching the actual canonical.
- Submit `https://<domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools after deploy.
- Verify `robots.txt` is reachable at `/robots.txt` and does not block the site in production.
- No analytics is installed. If you add it, wire consent first (see §4.5) and add the provider to the
  cookie policy.
- No `google-site-verification` meta tag is set. Add it in `layout.tsx` metadata if needed.

---

## 8. QA checklist

- [ ] `npm run typecheck` passes.
- [ ] `npm run build` passes; all routes prerender (currently 47 pages).
- [ ] Every navigation link resolves; no 404s from header, footer or in-page anchors.
- [ ] Test `/services/[slug]` and `/industries/[slug]` for all slugs.
- [ ] Test `/careers/[slug]` and `/insights/[slug]` for all slugs.
- [ ] Mobile drawer opens, closes on route change, locks body scroll, and Escape closes it.
- [ ] Mega-menu is usable by keyboard (Tab, Escape) and closes on outside click.
- [ ] Forms: empty submit, invalid email, oversized résumé, honeypot, success, reset.
- [ ] API returns 400 with a useful message on missing fields.
- [ ] Skip link works; focus rings visible on cream and forest backgrounds.
- [ ] Check at 360px, 768px, 1024px, 1440px widths.
- [ ] Check with `prefers-reduced-motion: reduce` — reveals and marquee should be static.
- [ ] Lighthouse: aim ≥ 95 accessibility, ≥ 95 SEO, ≥ 90 performance on a throttled connection.
- [ ] Verify OG preview with a debugger (LinkedIn Post Inspector / opengraph.xyz).
- [ ] Verify JSON-LD with Google Rich Results Test (Organization, Service, JobPosting, Article).
- [ ] Confirm 404 page renders for unknown routes and for `notFound()` in dynamic pages.

---

## 9. Deployment

- **Decision (20 Dec 2026): buy `gcsoulful.com`; host the Node app on Vercel or a Hostinger
  VPS — Hostinger shared hosting cannot run this Next.js build.** Full steps in README
  § Deployment.
- Vercel/Netlify/Node host — static pages plus two route handlers.
- Set env vars in the host dashboard; never commit `.env.local`.
- Add the production domain to Resend and verify DNS (SPF/DKIM) for the sending domain.
- Enable HTTPS, HSTS and (if using a CDN) sensible cache headers for `public/` assets.
- Keep `next.config.ts` minimal unless a specific headers/redirects requirement appears.

---

## 10. Content that is intentionally absent

Do not add these without real data:

- Client logos or a “trusted by” wall.
- Named case studies or testimonials.
- Certifications, partner badges or ISO/ SOC claims.
- Team photos or leadership bios (the About page says profiles are “available on request”).
- Office addresses beyond the registered office.
- Revenue, headcount or “projects delivered” counters.

When real material exists, add it to `src/content/` as typed data and render it from a component — do not
hardcode it into page files.
