import { services } from '@/data/services';
import { cityAreas, countyAreas } from '@/data/areas';

export const primaryNav = [
  { href: '/', label: 'Home' },
  {
    href: '/our-services',
    label: 'Services',
    children: services.map((s) => ({ href: `/${s.slug}`, label: s.navLabel, note: s.summary })),
  },
  {
    href: '/service-areas',
    label: 'Areas We Serve',
    children: [
      ...cityAreas.map((a) => ({ href: `/${a.slug}`, label: a.name, note: a.county })),
      ...countyAreas.map((a) => ({ href: `/${a.slug}`, label: a.name, note: 'Whole county' })),
    ],
  },
  { href: '/gallery', label: 'Our Work' },
  { href: '/promotions', label: 'Offers' },
  {
    href: '/about',
    label: 'About',
    children: [
      { href: '/about', label: 'About us', note: 'Family-owned, Upper Marlboro' },
      { href: '/our-process', label: 'Our process', note: 'Ten steps, every job' },
      { href: '/warranty', label: 'Warranty', note: '3 years, in writing' },
      { href: '/reviews', label: 'Reviews', note: '127 Google reviews' },
      { href: '/news-updates', label: 'News & updates', note: 'Advice from the crew' },
    ],
  },
  { href: '/contact-us', label: 'Contact' },
] as const;
