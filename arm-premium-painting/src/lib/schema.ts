import { site } from '@/data/site';
import { areas } from '@/data/areas';
import { reviewStats } from '@/data/reviews';

const ID = {
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
  org: `${site.url}/#organization`,
};

/** The single business entity every other node points at. */
export function businessSchema() {
  return {
    '@type': ['HousePainter', 'HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': ID.business,
    name: site.name,
    url: site.url,
    telephone: site.phoneRaw,
    email: site.email,
    description:
      'Licensed residential and commercial painting contractor based in Upper Marlboro, Maryland. Interior and exterior painting, cabinet refinishing, drywall, LVP flooring and epoxy floor coatings across Southern Maryland.',
    slogan: site.tagline,
    priceRange: '$$',
    image: `${site.url}/opengraph-image`,
    logo: 'https://armpremiumpainting.com/wp-content/uploads/2026/08/arm-premium-painting-logo-blue.webp',
    founder: { '@type': 'Person', name: site.owner },
    address: {
      '@type': 'PostalAddress',
      ...(site.showStreetAddress ? { streetAddress: site.streetAddress } : {}),
      addressLocality: site.city,
      addressRegion: site.state,
      postalCode: site.zip,
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    areaServed: areas.map((a) => ({
      '@type': a.kind === 'county' ? 'AdministrativeArea' : 'City',
      name: a.name,
      address: { '@type': 'PostalAddress', addressRegion: 'MD', addressCountry: 'US' },
    })),
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'license', name: `Maryland Home Improvement Commission ${site.license}` },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'accreditation', name: 'PCA Accredited Contractor' },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: reviewStats.rating,
      reviewCount: reviewStats.count,
      bestRating: 5,
    },
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': ID.website,
    url: site.url,
    name: site.name,
    publisher: { '@id': ID.business },
    inLanguage: 'en-US',
  };
}

export function breadcrumbSchema(trail: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.href === '/' ? '' : c.href}`,
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  slug: string;
  areaNames?: string[];
}) {
  return {
    '@type': 'Service',
    '@id': `${site.url}/${opts.slug}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.name,
    provider: { '@id': ID.business },
    areaServed: (opts.areaNames ?? areas.map((a) => a.name)).map((n) => ({
      '@type': 'AdministrativeArea',
      name: `${n}, MD`,
    })),
    url: `${site.url}/${opts.slug}`,
  };
}

export function faqSchema(faqs: readonly { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function webPageSchema(opts: { url: string; name: string; description: string }) {
  return {
    '@type': 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': ID.website },
    about: { '@id': ID.business },
    inLanguage: 'en-US',
  };
}

/** Wrap any set of nodes into one @graph document. */
export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
