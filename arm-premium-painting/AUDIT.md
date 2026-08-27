# armpremiumpainting.com — Deep Audit
**Audited:** 24 August 2026 · live site, Chrome, desktop 1440px + mobile 390px
**Platform found:** WordPress + Elementor (Yoast SEO), GoHighLevel embedded form

---

## Verdict

The site reads as a competent template that was filled in once and never finished. It ranks on almost nothing it should, it shows a painting contractor's work **without a single project photo**, and its most important conversion element — the phone button — is visually broken on mobile. The copy and credentials are good. Almost everything around them is working against the business.

---

## 1. Critical failures

### 1.1 The Gallery page is empty
`/gallery/` — **101 words, zero project images.** The `<h1>` reads "OUR WORK: PAINTING SERVICES PROJECT GALLERY" and below it is blank space until the footer. For a trade where buying decisions are made on visual proof, this is the single most damaging defect on the site.

### 1.2 There is one real photo on the entire website
A full image inventory across home, services, interior-painting, gallery and area pages returns:
- 1 project photo (`arm-premium-painting-interior-project-upper-marlboro.webp`)
- 2 logo files, 4 trust badges

Service pages have **zero** photos of that service. Area pages have zero local work. A homeowner cannot see what they are buying.

### 1.3 Mobile CTA buttons are clipped
At 390px the hero buttons wrap into three lines inside a fixed-height box:
- "GET A FREE QUOTE" renders as `GET A / FREE / QUOTE`
- The phone button renders as `(240) / 981-4472` and is cut off

The phone number — the primary conversion action for a contractor — is truncated on the device where most local-service traffic arrives.

### 1.4 The mobile hero is dead space
Above the fold on a phone: an oversized logo consuming ~25% of the viewport, a full-width grey hamburger bar, two stacked buttons, then a four-line ALL-CAPS `<h1>`. No image, no value proposition, no form. The orange decorative brush stroke runs **through** the `<h1>` text, cutting the words "MARLBORO, MD".

### 1.5 No lead capture on the homepage
`document.forms.length === 0`. Every CTA is a redirect to `/contact-us/`. Industry benchmark for a home-services homepage is an inline quick-quote form; here there is an extra click between every visitor and every lead.

---

## 2. SEO failures

### 2.1 Near-duplicate content across ~30 pages
Every page — homepage, `/our-services/`, all 17 area pages — repeats the same four boilerplate blocks verbatim:

> "WE DELIVER EXCELLENT RESULTS WITH EVERY STROKE AND STEP" · "MAKE EVERY SURFACE COUNT WITH EXPERT MAINTENANCE" · "FROM WALLS TO FLOORS, EXPECT FINENESS…" · the same four value props

**`/bowie/` is 535 words and mentions "Bowie" 7 times.** The other ~90% is text shared with 16 sibling pages. This is the classic doorway-page pattern Google demotes: 17 URLs competing for near-identical content, each too thin to rank, all cannibalising each other. `/our-services/` is 793 words and most of it is the same boilerplate.

### 2.2 Broken heading hierarchy on every page
```
h1  Page title                    ✓
h2  "Accomplished Craftsmanship…"  ← decorative eyebrow, above the h1
h3  "WE DELIVER EXCELLENT RESULTS…" ← this is the real section heading
h2  "QUICK LINKS"                  ← footer nav label
h2  "COPYRIGHT © 2026…"            ← footer legal line
```
Section headings are demoted to `h3`; footer furniture is promoted to `h2`. Crawlers reading document outline get the footer as a primary topic and the actual content as subordinate.

### 2.3 Wrong schema type sitewide
Yoast emits `Article` + `Person` on the **contact page, service pages and area pages**. A contact page is not an article. Missing entirely:
- `Service` schema on the 8 service pages
- `BreadcrumbList` anywhere
- `FAQPage` (no FAQs exist to mark up)
- `AggregateRating` — despite **127 Google reviews** sitting on the contact page
- `areaServed` coverage tying the 17 area pages to the business entity

### 2.4 Reviews are hidden on the wrong page
The Google widget showing **"EXCELLENT — 127 reviews"** appears only on `/contact-us/`, the page a visitor reaches *after* they have already decided to trust you. It is absent from the homepage, every service page and every area page.

### 2.5 Trust signals buried
"3-YR Workmanship Warranty" appears as small eyebrow text on `/contact-us/` and `/gallery/` only. MHIC #136627, PCA, Google Guaranteed, Angi Certified and Nextdoor Neighborhood Faves 2023 appear **only in the footer**, below the fold, on every page.

### 2.6 Weak, generic H1s
`/contact-us/` → `GET IN TOUCH`. Zero keyword value on a page that should target "free painting estimate Upper Marlboro MD".

### 2.7 Homepage does not link to its own money pages
The homepage links to two generic "SEE ALL RESIDENTIAL/COMMERCIAL SERVICES" buttons. It does not link directly to any of the 8 service pages or any of the 17 area pages. Internal link equity never reaches the pages that need to rank.

---

## 3. Performance

| Metric | Value | Issue |
|---|---|---|
| Stylesheets | **28** separate `<link>` files | Elementor + plugin bloat |
| Scripts | **21** external files | Same |
| HTML document | 120 KB | Elementor wrapper divs |
| Lead form | 3rd-party iframe (`api.leadconnectorhq.com`) | Blocks render, unindexable, uncontrollable styling |

28 stylesheets and 21 scripts on a brochure site is roughly 10× what the content requires. Every one is a render-blocking round trip, and it lands hardest on the 4G phone connections that local-service traffic actually uses.

---

## 4. Accessibility & elder usability

The customer base for repaints skews 45–75. The site actively works against that reader.

- **ALL-CAPS headings everywhere.** Capitals remove word-shape cues and measurably slow reading — worst for low-vision and dyslexic readers. Nearly every heading on the site is capitalised.
- **16 interactive elements under 44px tall** on mobile (WCAG 2.5.5 target size).
- **Body text 16px** with long centred line lengths — centred paragraphs of 4+ lines are hard to track back to the left edge.
- **Bright blue `#29ABE2` on white ≈ 2.4:1 contrast** — fails WCAG AA (4.5:1) wherever it is used for text, including the "RESIDENTIAL SERVICES"/"COMMERCIAL SERVICES" headings.
- **Decorative stroke overlaps live text** in the mobile `<h1>` (`MARLBORO, MD`).
- Footer email breaks mid-word: `service@armpremium / painting.com`.
- Typographic error in every hero: the `<h1>` uses a pipe `|` that renders as a capital `I` — "ARM PREMIUM PAINTING I PAINTING CONTRACTOR".

---

## 5. Conversion friction

The `/contact-us/` form asks for **12+ fields before submit**, including three required dropdowns:
- First name, last name, phone, address lookup, street, city, state, ZIP, service, timeline, **budget range (required)**, project description (required), file upload, email, 2 consent checkboxes.

Requiring a **budget range** before a homeowner has any idea what a job costs is the highest-abandonment field in home-services lead forms. There is no shorter path — no 3-field quick request, no callback option, no online scheduler.

Also missing: no Google Map embed on the contact page, no service-area map, no "we're 12 minutes from you" proximity cue.

---

## 6. What the site already does well (keep)

- Strong, specific brand copy and four genuinely differentiated value props
- Correct NAP consistency: (240) 981-4472 · Upper Marlboro, MD 20772 · Mon–Fri 8–6
- Real credentials: MHIC #136627, PCA Accredited, Google Guaranteed, Angi Certified, Nextdoor Faves 2023
- 127 Google reviews at "Excellent"
- 3-year workmanship warranty
- Correct meta description on the homepage
- Clean URL structure and a valid `sitemap_index.xml` + `robots.txt` — the IA is sound, the pages are just hollow

---

## 7. What the revamp does about it

| Problem | Fix |
|---|---|
| Empty gallery, 1 photo sitewide | Gallery grid + before/after slider + project photos on every service and area page |
| 17 near-duplicate area pages | Unique local copy per area: neighbourhoods, housing stock, drive time, local project note |
| Broken heading outline | One `h1`, semantic `h2`/`h3`, footer labels demoted to plain text |
| Wrong/missing schema | `HousePainter` + `Service` + `BreadcrumbList` + `FAQPage` + `AggregateRating` + full `areaServed` |
| Reviews only on contact | Review proof on home, every service page, every area page |
| Clipped mobile CTAs | Fluid type, no fixed-height buttons, sticky call bar |
| 28 CSS + 21 JS | Single compiled bundle, static-generated pages |
| 12-field form | 3-field quick quote inline + optional detailed form |
| ALL-CAPS, 16px, 2.4:1 contrast | Sentence case, 18px base, AA/AAA contrast, 48px targets, text-size control |
| No homepage lead capture | Inline quick-quote in the hero |
| Homepage links to nothing | Full service grid + area grid with direct links |
