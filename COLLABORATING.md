# Working on this site with someone else

Vincent's Vercel account is on the **Hobby** plan, which is single-user. The CLI's exact words when we tried to add a second person:

> Team members are not permitted on the Hobby Plan. To collaborate with others, please upgrade to a Pro Team or enable the v0 entitlement.

So rather than paying for a seat while the site is still pre-launch, the code gets shared instead of the account. Anyone with this folder can run it, change it, and put up their own free preview URL. Vincent keeps the deploy that the real domain will eventually point at.

---

## Setting up (about five minutes)

You need [Node.js 20 or newer](https://nodejs.org). Then, in this folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000. Edits show up as you save.

```bash
npm run build     # check it still builds before you share anything
```

## Putting up your own preview

```bash
npx vercel login    # your own email — free Hobby account is fine
npx vercel deploy --yes
```

That prints a URL you can send round. It is your deployment on your own account, entirely separate from Vincent's, and it costs nothing. Redeploy with the same command any time.

## Where the content lives

You almost never need to touch a component. Everything is data:

| File | What is in it |
|---|---|
| `src/data/site.ts` | Phone, address, hours, licence number, credentials |
| `src/data/services.ts` | The 7 services — copy, highlights, inclusions, FAQs |
| `src/data/areas.ts` | The 17 service areas — local copy, neighbourhoods, ZIPs |
| `src/data/reviews.ts` | Google reviews and the rating |
| `src/data/posts.ts` | News & updates articles |
| `src/data/promotions.ts` | Offers — **all currently switched off** |
| `src/data/faqs.ts` | Site-wide FAQs |
| `src/lib/nav.ts` | The menus |

Design tokens (colours, spacing, type scale) are in `src/app/globals.css` and `tailwind.config.ts`.

## Three rules that matter more than the code

1. **Never write or reword a review.** `src/data/reviews.ts` is transcribed verbatim from Google. Paste, do not paraphrase, and do not change the rating or the count without re-checking the Google Business Profile.
2. **No discount language, no exaggerated claims, no prices without a quote.** That is the brand voice and it is also what keeps the copy defensible.
3. **An offer is a promise.** Nothing in `src/data/promotions.ts` goes live until Cris has approved the wording and the terms.

## Getting changes back to Vincent

Zip the folder (minus `node_modules` and `.next`) and send it, or — better, if you would rather not pass zips around — put it on GitHub:

```bash
git init && git add -A && git commit -m "ARM Premium Painting site"
gh repo create arm-premium-painting --private --source=. --push
```

Then add the other person as a collaborator on the repo. GitHub collaborators are free on private repos, unlike Vercel team seats, and Vercel can deploy straight from the repo once the site is ready to go live.

## Handing it to WordPress instead

If the decision goes the WordPress way, this project is not thrown away — `arm-premium-painting-wordpress.zip` is the same site as a WordPress theme plus a one-click content import. See `WORDPRESS-INSTALL.md` in that bundle.
