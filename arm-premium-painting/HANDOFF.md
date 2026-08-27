# ARM Premium Painting — revamp handoff

**Built:** 24–25 August 2026
**Two builds, one design:** a Next.js 16 site (52 static pages) and a WordPress theme that renders the same thing from the block editor. Pick either; they share the content and the design system.

**Live preview:** https://arm-premium-painting-1kdjx3hiq-test11-e4ab.vercel.app

---

## What changed, and why

Every item below maps to a specific failure documented in `AUDIT.md`.

### SEO

| Before | After |
|---|---|
| 17 area pages ~90% identical boilerplate (`/bowie/` = 535 words, 7 of them "Bowie") | 17 area pages with genuinely unique copy — local housing stock, neighbourhoods, exposure notes, drive time. 1,000–1,100 words each, no shared body text |
| Section headings demoted to `h3`; `QUICK LINKS` and `COPYRIGHT` promoted to `h2` | One `h1`, correct `h2`/`h3` outline on all 47 pages. Verified: zero heading-level jumps |
| Yoast emitting `Article` + `Person` on contact and service pages | `HousePainter` + `LocalBusiness` entity graph, plus `Service`, `BreadcrumbList`, `FAQPage`, `AggregateRating`, `ContactPage`, `Blog`/`BlogPosting`, `ItemList`, and full `areaServed` across all 17 areas |
| `AggregateRating` absent despite 127 Google reviews | 4.9 / 127 in the business entity and shown on home, service, area and contact pages |
| Homepage linked to zero service or area pages | Homepage links to all 7 services and all 17 areas; every service page links to areas and vice versa |
| `GET IN TOUCH` as the contact `h1` | "Get a free painting estimate in Upper Marlboro, MD" |
| No FAQ content anywhere | 8 site-wide FAQs + 4 per service + 4 per area, all marked up as `FAQPage` |
| Date-based blog URLs | Clean `/news-updates/<slug>` with 308 redirects from all 9 legacy URLs — no equity lost |

`sitemap.xml` and `robots.txt` are generated from the route data, so they can never drift out of date.

### Conversion

- **Quick-quote form in the hero on the homepage.** The original had no form at all — every CTA was a redirect. Three fields: name, phone, what you need.
- **Full form on `/contact-us` asks for 2 required fields**, not 12. The budget-range dropdown — the single highest-abandonment field in home-services forms — is gone.
- **Sticky call / quote bar** on every mobile page.
- **Reviews on every page**, not just contact.
- **Credential bar under every hero** — MHIC #136627, PCA, Google Guaranteed, Angi, Nextdoor Faves, 3-year warranty — instead of footer-only.
- Google Map embed on the contact page.
- **News & updates** at `/news-updates` — 10 articles, `Blog` / `BlogPosting` schema, the 9 legacy URLs redirected in.
- **Offers** at `/promotions` — a promo bar across every page, a homepage section and full offer cards with `Offer` / `ItemList` schema, all driven off one data file. Currently switched off (see item 8 below); the page has a written empty state so it is never a dead end.

### Accessibility & elder usability

| Before | After |
|---|---|
| Mobile hero buttons clipped: `GET A / FREE / QUOTE`, phone cut to `(240)` | Fluid type + no fixed heights. Nothing clips at any width from 320px up |
| ALL-CAPS headings sitewide | Sentence case throughout (caps kept only for small decorative eyebrow labels) |
| 16px body text | **18px base**, plus a reader-controlled A / A / A text-size switch that persists |
| Bright blue `#29ABE2` on white ≈ 2.4:1 (fails AA) | Text blue darkened to `#12719E` ≈ 4.9:1. Orange buttons now use near-black text ≈ 8.9:1 (was white-on-orange at 2.1:1) |
| 16 tap targets under 44px | 5 remain, all legitimate: the visually-hidden skip link, two hidden honeypot inputs, and two inline links inside sentences (WCAG 2.5.8 exempt) |
| Decorative stroke cutting through the mobile `h1` | Underline anchored beneath the phrase, never overlapping |
| Footer email breaking mid-word | Fixed |
| `|` rendering as `I` in the `h1` | Fixed |

Also added: skip link, visible 3px focus rings, `prefers-reduced-motion` honoured throughout, native `<details>` FAQ accordions (keyboard-correct and findable with browser find-in-page), pinch-zoom never disabled.

### Performance

28 stylesheets and 21 scripts become one compiled bundle. Pages are statically generated at build time. Fonts (Archivo + Inter, variable) are self-hosted — no Google Fonts request at all.

---

## The WordPress route

Everything in `arm-premium-painting-wordpress.zip`. Two files do the job:

| File | Where it goes |
|---|---|
| `arm-premium-painting-theme.zip` | Appearance → Themes → Add New → Upload Theme |
| `arm-premium-painting.wordpress.xml` | Tools → Import → WordPress |

That lands 36 pages, 10 posts, 6 reviews, 3 (switched-off) offers and the primary navigation menu — with the service and area pages already on their templates and their local fields filled in. `WORDPRESS-INSTALL.md` has the full walkthrough.

**How editing works after that.** The theme owns the layout — header, hero, credential bar, review cards, CTA band, footer are rendered by the template and can never drift apart between pages. The block editor owns the words. That is the actual move away from Elementor templating: nobody rebuilds a hero per page, and nobody is locked into a builder's markup.

FAQs are native **Details** blocks. The theme styles them as an accordion *and* generates `FAQPage` schema from whatever the page actually says, so the two can never fall out of sync. Reviews are a small custom post type — paste Google reviews in verbatim.

Business details (phone, hours, licence, rating, review count, GHL webhook) live at **Settings → ARM Business** and feed the header, footer, every call button and the schema at once.

There is one thing worth knowing: in WordPress the page **title** becomes the `h1`, so the titles carry the full SEO heading ("House painters in Bowie, MD") and a **Short title** field supplies the menu and card label ("Bowie"). The import sets both.

---

## Before you launch

### 1. Photography — this is the highest-value remaining task

The old site had **one** project photo and an **empty gallery page**. Nothing in this rebuild fixes that; it only makes the gap obvious and gives you a shot list.

Every image slot renders a branded placeholder naming the exact photo that belongs there. Drop files into `public/projects/` and pass `src` to `<ProjectImage>`.

**Shot list, in priority order:**

1. **9 gallery projects** (`src/app/gallery/page.tsx`) — one wide finished shot per service, ideally one per named town
2. **3 per service page** (`shots` array in `src/data/services.ts`) — finished result, a detail crop, work in progress
3. **1 per area page** — a completed local job
4. **Cris on site** for `/about` — in work clothes, not a stock portrait
5. **Before / after pairs** — the highest-converting asset in this trade

Shoot in daylight, from a consistent height, and take the "before" from the same position as the "after".

### 2. Move the brand assets into the repo

The logo and trust badges currently load from the existing WordPress media library (`armpremiumpainting.com/wp-content/uploads/...`). They render fine, but before launch save them to `public/` and update `src/components/Logo.tsx` and `src/components/Badges.tsx`. Both already fall back gracefully if an asset fails, so nothing ever shows a broken image.

### 3. Wire the GHL webhook

See **`GHL-SETUP.md`** — it has the verified custom-field IDs read from your live
sub-account, the exact service picklist mapping, suggested pipeline routing, and
two decisions that need your call (SMS consent, and whether to publish the street
address). One environment variable: `GHL_WEBHOOK_URL`.

### 4. Migrate the blog properly

The 10 articles under `/news-updates` are newly written guides on the same topics and targeting the same keywords as your existing posts. If you want the original copy preserved instead, paste it into `src/data/posts.ts` — the slugs and redirects are already set up for it.

### 5. Re-verify the review count

`src/data/reviews.ts` records 4.9 / 127, verified 24 Aug 2026. Update `reviewStats` when you re-check, and paste review text from Google verbatim — never write it.

### 6. Confirm the warranty wording

`/warranty` describes what a workmanship warranty covers **in principle** — peeling, adhesion failure, film cracking, visible defects — and what it does not. The "3-year workmanship warranty" claim is taken from your own existing marketing, but the specific inclusions, exclusions and whether it transfers on sale are written generically because I do not have your warranty document. Read the page and correct it to match what you actually issue before it goes live. It lives in `src/data/warranty.ts` (Next) or the Warranty page content (WordPress).

### 7. Consider adding a Deck & Fence Staining service page

You clearly do this work — one of your Google reviews is about T1-11 sealing and staining, and two of your blog posts are about deck and siding staining — but there is no service page for it. It is a real keyword gap. Everything is data-driven, so adding one is a single entry in `src/data/services.ts`.

### 8. Decide what, if anything, you want to offer

**Nothing is running right now, on purpose.** All three promotions in `src/data/promotions.ts` are `active: false`, so the bar across the top of the site is gone, the homepage offers section is gone, and `/promotions` shows its "Nothing running at the moment" state — which is written to still be worth landing on, and still asks for the call.

To put one live: edit the promo you want (or copy one and change the `slug`), set `active: true`, check the `starts` / `ends` window, and set `featured: true` on at most one — that is the one that appears in the top bar. In WordPress it is the same thing through Promotions → **Show this offer** / **Feature in the top bar**.

The three drafts are kept as working examples. Read every line before you switch one on. A published offer is a promise.

### 9. After launch

- Submit the new `sitemap.xml` in Google Search Console
- Verify the 9 blog redirects resolve
- Confirm the `LocalBusiness` and `FAQPage` schema in Google's Rich Results Test
- Watch Search Console for the area pages — those should be the biggest movers

---

## Content notes

Everything is data-driven. To change site copy you almost never touch a component:

- `src/data/site.ts` — NAP, hours, licence, credentials, value props, the 10-step process
- `src/data/services.ts` — the 7 services: copy, highlights, inclusions, FAQs, shot lists
- `src/data/areas.ts` — the 17 areas: local copy, neighbourhoods, housing notes, ZIPs
- `src/data/reviews.ts` — Google reviews and rating
- `src/data/faqs.ts` — site-wide FAQs
- `src/data/posts.ts` — blog
- `src/data/promotions.ts` — offers (all switched off; see item 8 above)

Brand voice follows the ARM Premium Painting brand guidelines: warm and professional, family-owned pride, no discount language, no exaggerated claims, no prices without a quote.
