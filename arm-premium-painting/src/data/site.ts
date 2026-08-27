export const site = {
  name: 'ARM Premium Painting',
  legalName: 'ARM Premium Painting',
  owner: 'Cris Blanco',
  tagline: 'Accomplished craftsmanship. On-time project delivery.',
  url: 'https://armpremiumpainting.com',
  phone: '(240) 981-4472',
  phoneRaw: '+12409814472',
  phoneHref: 'tel:+12409814472',
  email: 'service@armpremiumpainting.com',
  /**
   * From the GoHighLevel location record (matches the Google Business Profile).
   * Left out of the visible footer until you confirm whether the GBP listing
   * shows the address or is set up as a service-area business — a mismatch
   * between the site and GBP hurts local ranking. Set `showStreetAddress` true
   * once confirmed and it appears in the footer and the LocalBusiness schema.
   */
  streetAddress: '13511 Old Marlboro Pike',
  showStreetAddress: false,
  city: 'Upper Marlboro',
  state: 'MD',
  stateFull: 'Maryland',
  zip: '20772',
  region: 'Southern Maryland',
  hours: 'Monday – Friday, 8:00 AM – 6:00 PM',
  hoursSchema: ['Mo-Fr 08:00-18:00'],
  license: 'MHIC #136627',
  warranty: '3-year workmanship warranty',
  geo: { lat: 38.8157, lng: -76.7497 },
} as const;

export const credentials = [
  {
    label: 'Licensed & Insured',
    detail: site.license,
    note: 'Maryland Home Improvement Commission',
  },
  { label: 'PCA Accredited', detail: 'Painting Contractors Association', note: 'Accredited contractor' },
  { label: 'Google Guaranteed', detail: 'Backed by Google', note: 'Screened and verified' },
  { label: 'Angi Certified', detail: 'Certified painting contractor', note: 'Background checked' },
  { label: 'Neighborhood Faves', detail: 'Nextdoor winner, 2023', note: 'Voted by neighbours' },
  { label: '3-Year Warranty', detail: 'On all workmanship', note: 'In writing, every job' },
] as const;

export const valueProps = [
  {
    title: 'Reliable timelines',
    body: 'We plan thoroughly and stick to the schedule — no last-minute delays or unexpected changes.',
    icon: 'calendar',
  },
  {
    title: 'Detail-driven craftsmanship',
    body: 'From crisp paint edges to flawless finishes, we obsess over the small details that lift the whole result.',
    icon: 'brush',
  },
  {
    title: 'Clean, respectful worksites',
    body: 'Your space stays protected. We leave every job cleaner than we found it — guaranteed.',
    icon: 'shield',
  },
  {
    title: 'Responsive, transparent communication',
    body: 'You are never left guessing. We keep you informed and involved every step of the way.',
    icon: 'chat',
  },
] as const;

export const processSteps = [
  { n: 1, title: 'Expert planning', body: 'We walk the space with you, measure properly, and map the work before a drop of paint is opened.' },
  { n: 2, title: 'Clear estimates', body: 'A written quote that spells out scope, materials and timeline. No vague line items, no surprises.' },
  { n: 3, title: 'Detailed prep', body: 'Sanding, patching, caulking, masking. Prep is where a finish is won or lost, so we do not rush it.' },
  { n: 4, title: 'Skilled application', body: 'Experienced hands, correct technique, and the right tool for each surface and coating.' },
  { n: 5, title: 'Premium materials', body: 'We specify quality coatings suited to the surface and the Maryland climate, not whatever is cheapest.' },
  { n: 6, title: 'On-time delivery', body: 'We start when we say we will and finish when we said we would.' },
  { n: 7, title: 'Respectful crew', body: 'Uniformed, courteous, and mindful that they are working inside your home or business.' },
  { n: 8, title: 'Clean worksites', body: 'Daily tidy-up, protected floors and furniture, and a full clean at the end.' },
  { n: 9, title: 'Final walkthrough', body: 'We walk every room with you and fix anything you flag before we call it finished.' },
  { n: 10, title: 'Lasting results', body: 'Backed by our 3-year workmanship warranty, in writing.' },
] as const;
