import type { Metadata } from 'next';
import { Section, SectionHead } from '@/components/Section';
import { ServiceGrid, CTABand, ValueProps, ProcessSteps } from '@/components/Blocks';
import Reviews from '@/components/Reviews';
import TrustBar from '@/components/TrustBar';
import FAQ from '@/components/FAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { generalFaqs } from '@/data/faqs';
import { site } from '@/data/site';
import { graph, webPageSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Painting & Flooring Services | Upper Marlboro, MD | ARM Premium Painting',
  description:
    'Interior and exterior painting, cabinet refinishing, drywall, LVP flooring and epoxy coatings across Upper Marlboro and Southern Maryland. Free quotes: (240) 981-4472.',
  alternates: { canonical: '/our-services' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/our-services' },
];

export default function ServicesHub() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/our-services`,
            name: 'Painting and flooring services in Upper Marlboro, MD',
            description: 'All services offered by ARM Premium Painting across Southern Maryland.',
          }),
          breadcrumbSchema(trail),
          faqSchema(generalFaqs),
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
          <p className="eyebrow">Everything we do</p>
          <h1 className="mx-auto mt-3 text-fluid-4xl">Painting and flooring services in Upper Marlboro, MD</h1>
          <p className="mx-auto mt-5 text-fluid-lg text-ink-muted">
            Seven services, one licensed crew, and the same standard of preparation on every one of them —
            from a single ceiling repair to a whole-building repaint.
          </p>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <SectionHead
          eyebrow="Choose a service"
          title="Pick what you need — or call and we will work it out"
          lead="Not sure which category your job falls into? That is normal. Call (240) 981-4472 and describe it in your own words."
        />
        <ServiceGrid />
      </Section>

      <Section tone="white">
        <SectionHead eyebrow="Why us" title="What every job includes, whatever you book" />
        <ValueProps />
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="Our process" title="The ten steps behind every finish" />
        <ProcessSteps />
      </Section>

      <Section tone="cream">
        <SectionHead eyebrow="Reviews" title="What people say about our work" align="center" />
        <Reviews limit={6} />
      </Section>

      <CTABand source="services-hub" />

      <Section tone="cream">
        <SectionHead eyebrow="Questions" title="Common questions" />
        <FAQ faqs={generalFaqs} />
      </Section>
    </>
  );
}
