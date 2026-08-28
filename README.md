# ARM Premium Painting — revamped website

Next.js 16 (App Router) + TypeScript + Tailwind. Statically generated: 52 pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy to Vercel

```bash
npx vercel        # preview URL
npx vercel --prod # production
```

## Wire up leads (GoHighLevel)

Forms POST to `/api/lead`, which forwards to a GHL inbound webhook.

1. In GoHighLevel: **Automation → Workflows → New Workflow → Inbound Webhook** trigger. Copy the webhook URL.
2. Set it as an environment variable:
   ```bash
   vercel env add GHL_WEBHOOK_URL
   ```
   (or add `GHL_WEBHOOK_URL=...` to `.env.local` for local dev)
3. In the workflow, map the incoming fields to a contact:
   `firstName`, `lastName`, `phone`, `email`, `service`, `area`, `message`, `source`, `tags`.

Until the variable is set, leads are validated and logged server-side and the
visitor still sees the thank-you state — nothing errors in front of a customer.

## Structure

```
src/data/       All site content — services, areas, reviews, FAQs, posts, promotions, NAP
src/lib/        Navigation + JSON-LD schema builders
src/components/ UI
src/app/        Routes (see below)
```

Routes mirror the existing WordPress URLs so no ranking is lost:
`/interior-painting`, `/bowie`, `/gallery`, `/contact-us`, `/our-services`, `/news-updates` …
Old date-based blog URLs 308-redirect to the new ones (`next.config.mjs`).

## Offers

No offer is running. All three promotions in `src/data/promotions.ts` are
`active: false`, so the bar across the top of the site and the homepage offers
section are hidden, and `/promotions` shows its "nothing running at the moment"
state. To put one live, set `active: true` on it and check its date window — the
header comment in that file has the full instructions.

## Before launch

See `HANDOFF.md`.
