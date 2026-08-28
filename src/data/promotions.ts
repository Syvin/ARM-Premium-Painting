/**
 * PROMOTIONS
 *
 * NOTHING IS RUNNING RIGHT NOW — every promo below has `active: false`, so the
 * bar across the top of the site is gone, the homepage offers section is gone,
 * and /promotions shows the "nothing running at the moment" state (which is
 * written to still be worth landing on).
 *
 * The three below are DRAFTS, kept as working examples. Read every line before
 * you switch one on. A published offer is a promise.
 *
 * To put an offer live
 * --------------------
 * 1. Edit the promo you want (or copy one and change the `slug`).
 * 2. Set `active: true`.
 * 3. Check `starts` / `ends` — a promo only shows when today falls inside that
 *    window. `ends: null` means open-ended.
 * 4. Set `featured: true` on AT MOST ONE promo. That is the one that appears in
 *    the bar across the top of every page.
 *
 * House style (from the brand guidelines): no discount-heavy language, no
 * exaggerated claims, and never a specific price without a quote. Offers that
 * add value read better than offers that cut price, and they do not train
 * customers to wait for a sale.
 */

export type Promotion = {
  slug: string;
  /** Short label on the badge — two or three words. */
  badge: string;
  /** The offer itself, in one line. This is the headline. */
  title: string;
  /** A sentence or two of context. */
  body: string;
  /** The small print. Be specific — this is the part that prevents arguments. */
  terms: string[];
  /** ISO dates. `ends: null` means open-ended. */
  starts: string;
  ends: string | null;
  active: boolean;
  /** At most one. Drives the site-wide bar. */
  featured?: boolean;
  /** Optional — ties the promo to a service page. */
  service?: string;
  ctaLabel: string;
};

export const promotions: Promotion[] = [
  {
    slug: 'free-colour-consultation',
    badge: 'Included',
    title: 'Free colour consultation with every interior quote',
    body:
      'Choosing off a chip in a shop is how people end up repainting twice. When we come out to quote an interior, we will talk through how a colour behaves in your light, at your ceiling height, against your floors — and put sample patches on the actual wall before you commit to anything.',
    terms: [
      'Available with any interior painting quote in our service area.',
      'Sample patches applied at the walkthrough or on a follow-up visit.',
      'No obligation to proceed after the consultation.',
    ],
    starts: '2026-01-01',
    ends: null,
    // Switched off: nothing is running until Cris approves an offer.
    active: false,
    featured: true,
    service: 'interior-painting',
    ctaLabel: 'Book a walkthrough',
  },
  {
    slug: 'autumn-exterior-scheduling',
    badge: 'Seasonal',
    title: 'Get your exterior booked before the season closes',
    body:
      'Exterior work depends on surface temperature and dew point, not the calendar, and the workable window in Maryland narrows through October. Booking a walkthrough now means we can hold a slot while the weather still cooperates — and if conditions turn, we would rather reschedule you than rush a coat on.',
    terms: [
      'Subject to crew availability and suitable weather conditions.',
      'A walkthrough and written quote are free and carry no obligation.',
      'We will tell you honestly if your project is better held to spring.',
    ],
    starts: '2026-08-01',
    ends: '2026-11-15',
    // Switched off: nothing is running until Cris approves an offer.
    active: false,
    service: 'exterior-painting',
    ctaLabel: 'Check availability',
  },
  {
    slug: 'neighbour-referral',
    badge: 'Referrals',
    title: 'Thank-you for recommending us to a neighbour',
    body:
      'Most of our work comes from people telling someone on their street. If you send us a neighbour and they go ahead with a project, we would like to say thank you properly.',
    terms: [
      'DRAFT — Cris to set the thank-you and confirm the terms before this runs.',
      'Applies once the referred project is completed and paid.',
      'One per referred customer.',
    ],
    starts: '2026-01-01',
    ends: null,
    // Left off deliberately: the terms are not settled yet.
    active: false,
    ctaLabel: 'Refer a neighbour',
  },
];

/** True when a promo is switched on and today sits inside its window. */
export function isLive(p: Promotion, now = new Date()): boolean {
  if (!p.active) return false;
  const today = now.toISOString().slice(0, 10);
  if (p.starts > today) return false;
  if (p.ends && p.ends < today) return false;
  return true;
}

export function livePromotions(now = new Date()): Promotion[] {
  return promotions.filter((p) => isLive(p, now));
}

export function featuredPromotion(now = new Date()): Promotion | null {
  const live = livePromotions(now);
  return live.find((p) => p.featured) ?? live[0] ?? null;
}

/** Human-readable end date, or null for open-ended. */
export function promoEnds(p: Promotion): string | null {
  if (!p.ends) return null;
  return new Date(`${p.ends}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
