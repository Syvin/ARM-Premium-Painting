/**
 * Workmanship warranty page content.
 *
 * IMPORTANT: the "3-year workmanship warranty" claim is taken from the
 * business's own existing marketing. The scope described below is written in
 * deliberately general terms — it says what a workmanship warranty covers in
 * principle, not a specific contractual promise. Cris should confirm the exact
 * inclusions, exclusions and transfer terms before this page goes live, and
 * this file should then be edited to match the written warranty document.
 */
export const warrantyCovers = [
  {
    title: 'Peeling, flaking or blistering',
    body: 'If a coating we applied lifts from the surface within the warranty period and the cause is our preparation or application, we come back and put it right.',
  },
  {
    title: 'Bubbling and adhesion failure',
    body: 'Coatings that fail to bond properly are almost always a preparation problem. Preparation is our responsibility, so the fix is too.',
  },
  {
    title: 'Cracking and splitting in the film',
    body: 'Where the coating itself has failed rather than the substrate moving underneath it.',
  },
  {
    title: 'Visible defects in our finish',
    body: 'Runs, sags, holidays, roller stipple where there should not be any, or a repair that has flashed through. If we can see it and you can see it, we fix it.',
  },
] as const;

export const warrantyExcludes = [
  {
    title: 'Normal wear and fading',
    body: 'Every coating loses some depth of colour to UV over time, particularly on south and west elevations. That is expected ageing, not a failure.',
  },
  {
    title: 'Damage from moisture we flagged',
    body: 'If we identified a leak, failing gutter, rotten sill or damp problem before we started and it was not repaired, coating failure at that point is not a workmanship issue.',
  },
  {
    title: 'Substrate movement',
    body: 'Settlement cracks, structural movement and nail pops that appear after we finish are the building moving, not the coating failing.',
  },
  {
    title: 'Damage, alteration or third-party work',
    body: 'Impact damage, pressure washing at the wrong setting, or another contractor working on the same surface.',
  },
] as const;

export const warrantyFaqs = [
  {
    q: 'Is the warranty in writing?',
    a: 'Yes. It is set out in your project paperwork, not just mentioned on a website. Ask for it at the quote stage and we will walk you through what is and is not covered before you commit to anything.',
  },
  {
    q: 'What does a warranty claim actually involve?',
    a: 'Call us on (240) 981-4472 and describe what you are seeing. In most cases we will come and look at it, and if it is our workmanship we schedule the repair. There is no form to fill in and no argument.',
  },
  {
    q: 'Does it cover the paint itself, or just your labour?',
    a: 'Our warranty covers our workmanship. Coatings carry their own manufacturer warranty on top of that, and because we specify quality products rather than the cheapest available, those are usually worth something. We will tell you which product is going on your home and what it is rated for.',
  },
  {
    q: 'What if I sell the house?',
    a: 'Ask us at the quote stage. Transferability varies, and we would rather tell you exactly where you stand up front than have you discover it later.',
  },
  {
    q: 'Why three years?',
    a: 'Because it is the period in which genuine workmanship failures show up. Preparation problems surface within a season or two of Maryland weather — through one freeze-thaw winter and one humid summer. A coating that is still sound after three years failed for reasons other than how it was applied.',
  },
] as const;
