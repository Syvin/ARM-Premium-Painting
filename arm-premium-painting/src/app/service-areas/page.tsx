import type { Metadata } from 'next';
import { Section, SectionHead } from '@/components/Section';
import { AreaGrid, CTABand, ServiceGrid } from '@/components/Blocks';
import TrustBar from '@/components/TrustBar';
import Breadcrumbs from '@/components/Breadcrumbs';
import Reviews from '@/components/Reviews';
import JsonLd from '@/components/JsonLd';
import { site } from '@/data/site';
import { areas } from '@/data/areas';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Areas We Serve | Southern Maryland Painters | ARM Premium Painting',
  description:
    "Painting contractor serving Prince George's, Anne Arundel, Calvert and Charles counties — Upper Marlboro, Bowie, Crofton, Odenton, Annapolis, Waldorf and more.",
  alternates: { canonical: '/service-areas' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Areas we serve', href: '/service-areas' },
];

export default function AreasHub() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/service-areas`,
            name: 'Areas we serve across Southern Maryland',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
          {
            '@type': 'ItemList',
            name: 'Service areas',
            itemListElement: areas.map((a, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: `${a.name}, MD`,
              url: `${site.url}/${a.slug}`,
            })),
          },
        ])}
      />
      <Breadcrumbs trail={trail} />

      <section className="relative overflow-hidden bg-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'radial-gradient(52rem 28rem at 85% -12%, rgba(41,171,226,0.17), transparent 62%), radial-gradient(38rem 22rem at -6% 12%, rgba(247,148,29,0.12), transparent 60%)',
          }}
        />
        <div className="container-x relative max-w-3xl py-14 text-center lg:py-20">
          <p className="eyebrow">Where we work</p>
          <h1 className="mx-auto mt-3 text-fluid-4xl">Painters serving Southern Maryland</h1>
          <p className="mx-auto mt-5 text-fluid-lg text-ink-muted">
            We are based in Upper Marlboro and cover Prince George&rsquo;s, Anne Arundel, Calvert and
            Charles counties. Every area page tells you what we actually see on properties there —
            because a waterfront exterior in Annapolis and a shaded colonial in Crofton are not the same job.
          </p>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <SectionHead eyebrow="Find your town" title="Choose your area" />
        <AreaGrid />
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Services"
          title="Available everywhere we work"
          lead="Same crew, same standard, wherever the job is."
        />
        <ServiceGrid />
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="Reviews" title="From homes across Southern Maryland" align="center" />
        <Reviews limit={3} />
      </Section>

      <CTABand source="areas-hub" />
    </>
  );
}
