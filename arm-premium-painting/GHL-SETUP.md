# GoHighLevel — lead flow setup

Everything below was read from the live ARM Premium Painting sub-account on **24 August 2026**, so the IDs are real. Sub-account: `KbVxA0r69r6gSI8E6hTj` · Company: `PKR1Uj3fT5kFD5svdlpB`.

The site posts to its own `/api/lead` route, which validates the submission and forwards a clean JSON payload to a GoHighLevel **inbound webhook**. No API key ever lives in the website.

---

## 1. Create the inbound webhook

**Automation → Workflows → Create Workflow → Start from Scratch → Add Trigger → Inbound Webhook.**

Copy the webhook URL, then add it to Vercel:

```bash
vercel env add GHL_WEBHOOK_URL     # paste the URL, select all environments
```

For local development, put it in `.env.local`:

```
GHL_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/…
```

Until that variable exists, leads are validated and written to the server log, and the visitor still sees the thank-you state. Nothing errors in front of a customer.

---

## 2. What the site sends

```jsonc
{
  "firstName": "Jane",
  "lastName":  "Smith",
  "name":      "Jane Smith",
  "phone":     "+12405550123",        // normalised to E.164
  "email":     "jane@example.com",    // may be empty — only name + phone are required
  "source":    "Website",
  "service":   "Interior Painting",   // exact GHL picklist string
  "area":      "Bowie",               // the area page they submitted from, if any
  "message":   "…",
  "submittedFrom": "homepage-hero",   // which form: homepage-hero, contact-page, service-<slug>, area-<slug>
  "submittedAt":   "2026-08-24T23:40:00.000Z",
  "tags": ["website-lead", "service: Interior Painting"],

  "customField": {
    "pEh6hgWwSs7LGrR0Je5p": "Interior Painting",
    "OwUG85pRFGE37eVyHTp7": "…",
    "QYfPIW6X6kkStKOxuDkz": "Website",
    "xoV4ZO0Af1XiFxKlc3k9": "Bowie",
    "fBIPwWC4LdxE4Fi7nbyK": "Submitted from: homepage-hero\nService requested: …"
  }
}
```

Send one test submission from the site with the workflow trigger open — GHL will capture the sample payload and every key becomes mappable.

---

## 3. Field mapping

### Standard contact fields

| Webhook key | GHL field |
|---|---|
| `firstName` | First Name |
| `lastName` | Last Name |
| `phone` | Phone |
| `email` | Email |
| `source` | Source |
| `tags` | Tags |

Note: this sub-account has `allowDuplicateContact: false` with `contactUniqueIdentifiers: ["phone", "email"]`, so a returning customer updates their existing record rather than creating a second one. That is the behaviour you want.

### Custom fields (verified IDs)

| Webhook key | Custom field | ID | Type |
|---|---|---|---|
| `customField["pEh6hgWwSs7LGrR0Je5p"]` | What service do you need? | `pEh6hgWwSs7LGrR0Je5p` | SINGLE_OPTIONS |
| `customField["OwUG85pRFGE37eVyHTp7"]` | Tell us about your project | `OwUG85pRFGE37eVyHTp7` | LARGE_TEXT |
| `customField["QYfPIW6X6kkStKOxuDkz"]` | How did you hear about us? | `QYfPIW6X6kkStKOxuDkz` | SINGLE_OPTIONS → set to **Website** |
| `customField["xoV4ZO0Af1XiFxKlc3k9"]` | House Address | `xoV4ZO0Af1XiFxKlc3k9` | TEXT |
| `customField["fBIPwWC4LdxE4Fi7nbyK"]` | Lead Details | `fBIPwWC4LdxE4Fi7nbyK` | LARGE_TEXT |

**The service values match your picklist exactly** — that mapping lives in `src/data/services.ts` as `ghlValue`, and the site submits that string rather than the display name:

| Site page | Value sent |
|---|---|
| Interior Painting | `Interior Painting` |
| Exterior Painting | `Exterior Painting` |
| Cabinet Painting | `Cabinet Painting` |
| Commercial & Residential | `Commercial Project` |
| Drywall Install & Repair | `Drywall Install / Repair` |
| Luxury Vinyl Plank | `Luxury Vinyl Plank (LVP) Flooring` |
| Epoxy Floor Coating | `Epoxy Floor Coating` |

If you ever rename a picklist option in GHL, update `ghlValue` in `src/data/services.ts` to match — a mismatch silently drops the value.

---

## 4. Suggested workflow actions

1. **Create/Update Contact** — map the fields above.
2. **Add Tag** — `website-lead`.
3. **Create Opportunity**
   - Residential → pipeline **Sales** (`sCCZtns6YsbUR5YJDGSa`), stage **🏃🏻‍♂️ New lead** (`b5bba725-742e-44c7-a44c-4a38b04d3b75`)
   - `service = "Commercial Project"` → pipeline **Comercial** (`USzzV6ybzCZkGOqr6VS9`), stage **New Lead** (`9ddca4e0-9192-4814-aa5f-36ce5c500528`)
4. **Internal notification** — SMS/email to Cris with name, phone, service and the Lead Details block. Speed of first response is the single biggest driver of close rate on inbound home-services leads.
5. **Auto-reply SMS** — only if the visitor consented. The new site does not carry consent checkboxes on the short form (see below).

---

## 5. Two things to decide

**Consent.** Your old contact form carried two consent checkboxes (transactional and marketing SMS). The rebuilt short form asks only for name and phone, so it does not collect SMS consent. That means the workflow should **call or email** rather than auto-text, unless you add a consent checkbox back to the long form on `/contact-us`. Say the word and I will add it — it belongs on the detailed form, not on the three-field one.

**Address on the site.** GHL has your street address as **13511 Old Marlboro Pike, Upper Marlboro, MD 20772**. The website currently publishes only the city and ZIP. If your Google Business Profile displays the full address, publishing it on the site strengthens NAP consistency and helps local ranking. If your GBP is set up as a service-area business with the address hidden, publishing it creates a mismatch that hurts.

It is a one-line change: set `showStreetAddress: true` in `src/data/site.ts` and it appears in the footer and the `LocalBusiness` schema. Left off by default until you confirm which way your GBP is configured.

---

## 6. Housekeeping found in the account

- The **"What's your budget range?"** field (`XkIwx7mYc98EVF3G4rcU`) has a stray first option literally named **"Option 1"**. Worth deleting — it will have been showing to customers on the old form.
- Two near-duplicate address fields exist: **"Address"** (`woCgNiSpoOJ8GPvdWpIw`) and **"House Address"** (`xoV4ZO0Af1XiFxKlc3k9`). The site writes to House Address. Consider consolidating.
- Two near-duplicate note fields: **"Estimate Notes"** (`7CzXkULCGjLKGIavE8WF`) and **"Estimates Notes"** (`t87nVFqOsYNA1pyEfZbI`).
- The old site's budget-range question is deliberately **not** on the new form. Requiring a budget before a homeowner knows what a job costs is the highest-abandonment field in home-services lead capture. If you want it back, put it on the long form as optional.
