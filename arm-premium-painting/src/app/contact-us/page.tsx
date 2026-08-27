import type { Metadata } from 'next';
import { Section, SectionHead } from '@/components/Section';
import QuoteForm from '@/components/QuoteForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import Reviews, { ReviewStrip } from '@/components/Reviews';
import TrustBar from '@/components/TrustBar';
import FAQ from '@/components/FAQ';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { site } from '@/data/site';
import { generalFaqs } from '@/data/faqs';
import { graph, webPageSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { Phone, Mail, Pin, Clock, Shield, Check } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Free Painting Estimate in Upper Marlboro, MD | ARM Premium Painting',
  description:
    'Request a free, no-obligation painting quote in Upper Marlboro and Southern Maryland. Call (240) 981-4472, Mon–Fri 8am–6pm. Licensed MHIC #136627.',
  alternates: { canonical: '/contact-us' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Contact', href: '/contact-us' },
];

const MAP_SRC =
  'https://www.google.com/maps?q=Upper+Marlboro,+MD+20772&output=embed';

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/contact-us`,
            name: 'Free painting estimate in Upper Marlboro, MD',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
          faqSchema(generalFaqs),
          {
            '@type': 'ContactPage',
            '@id': `${site.url}/contact-us#contactpage`,
            url: `${site.url}/contact-us`,
            mainEntity: { '@id': `${site.url}/#business` },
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
        <div className="container-x relative grid items-start gap-12 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-16">
          <Reveal>
            <p className="eyebrow">Free quote</p>
            {/* Keyword-bearing H1 — the original page said only "GET IN TOUCH" */}
            <h1 className="mt-3 text-fluid-4xl">Get a free painting estimate in Upper Marlboro, MD</h1>
            <p className="mt-5 max-w-prose text-fluid-lg text-ink-muted">
              Tell us what you have in mind. We will arrange a walkthrough, put a written quote in front
              of you with the scope, materials and timeline spelled out, and leave the decision to you.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={site.phoneHref}
                className="flex min-h-[4.5rem] items-center gap-4 rounded-xl bg-navy px-6 py-4 text-white shadow-card transition-transform duration-150 ease-out-strong active:scale-[0.99]"
              >
                <Phone className="h-7 w-7 shrink-0 text-brand-400" />
                <span>
                  <span className="block text-[0.85rem] uppercase tracking-wider text-white/65">Call us now</span>
                  <span className="block font-display text-fluid-xl font-bold leading-tight">{site.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex min-h-[4.5rem] items-center gap-4 rounded-xl border-2 border-line bg-white px-6 py-4 shadow-card transition-colors duration-150 hover:border-brand/50"
              >
                <Mail className="h-7 w-7 shrink-0 text-brand-600" />
                <span className="min-w-0">
                  <span className="block text-[0.85rem] uppercase tracking-wider text-ink-muted">Email us</span>
                  <span className="block break-all font-display text-fluid-base font-semibold text-navy">
                    {site.email}
                  </span>
                </span>
              </a>
            </div>

            <ul className="mt-8 space-y-3.5">
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
                <span>
                  <span className="block font-display font-semibold text-navy">Opening hours</span>
                  <span className="block text-ink-muted">{site.hours}</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Pin className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
                <span>
                  <span className="block font-display font-semibold text-navy">Based in</span>
                  <span className="block text-ink-muted">
                    {site.city}, {site.state} {site.zip} — serving all of Southern Maryland
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
                <span>
                  <span className="block font-display font-semibold text-navy">Licensed &amp; insured</span>
                  <span className="block text-ink-muted">
                    {site.license} · {site.warranty}
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-8 max-w-md">
              <ReviewStrip />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-2xl bg-white p-6 shadow-lift sm:p-8">
              <h2 className="text-fluid-2xl">Request your free quote</h2>
              <p className="mt-2 text-fluid-base text-ink-muted">
                Name and phone number is genuinely all we need to get started. The rest is optional —
                fill in as much or as little as you like.
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-3.5">
                {['No obligation', 'No pressure', 'Same-day callback'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-[0.92rem] font-medium text-ink-muted">
                    <Check className="h-4 w-4 text-accent-600" />
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <QuoteForm variant="full" source="contact-page" />
              </div>
            </div>
          </Reveal>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream" className="!py-0">
        <div className="overflow-hidden rounded-xl border border-line shadow-card" style={{ marginTop: '4rem' }}>
          <iframe
            src={MAP_SRC}
            title="Map showing ARM Premium Painting's service base in Upper Marlboro, Maryland"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[22rem] w-full border-0"
          />
        </div>
      </Section>

      <Section tone="cream">
        <SectionHead eyebrow="Reviews" title="127 Google reviews and counting" align="center" />
        <Reviews limit={6} />
      </Section>

      <Section tone="white">
        <SectionHead eyebrow="Questions" title="Before you get in touch" />
        <FAQ faqs={generalFaqs} />
      </Section>
    </>
  );
}
