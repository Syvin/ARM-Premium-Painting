import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionHead } from '@/components/Section';
import { CTABand } from '@/components/Blocks';
import Breadcrumbs from '@/components/Breadcrumbs';
import TrustBar from '@/components/TrustBar';
import FAQ from '@/components/FAQ';
import Reveal from '@/components/Reveal';
import Reviews from '@/components/Reviews';
import JsonLd from '@/components/JsonLd';
import { Phone, Check, Shield, Arrow } from '@/components/Icons';
import { site } from '@/data/site';
import { warrantyCovers, warrantyExcludes, warrantyFaqs } from '@/data/warranty';
import { graph, webPageSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: '3-Year Workmanship Warranty | ARM Premium Painting, Upper Marlboro MD',
  description:
    'Every ARM Premium Painting job carries a 3-year workmanship warranty in writing. What it covers, what it does not, and how a claim works. Free quotes: (240) 981-4472.',
  alternates: { canonical: '/warranty' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Warranty', href: '/warranty' },
];

export default function WarrantyPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/warranty`,
            name: '3-year workmanship warranty',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
          faqSchema(warrantyFaqs),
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
        <div className="container-x relative max-w-3xl py-14 lg:py-20">
          <p className="eyebrow flex items-center gap-2">
            <Shield className="h-4 w-4" /> Warranty
          </p>
          <h1 className="mt-3 text-fluid-4xl">Our 3-year workmanship warranty</h1>
          <p className="mt-5 text-fluid-lg text-ink-muted">
            Anyone can say they stand behind their work. We put ours in writing, for three years, on
            every job — a single room repair included.
          </p>
          <p className="mt-4 max-w-prose text-fluid-base text-ink-muted">
            The point of a warranty is not the document. It is that a contractor who has to come back
            and fix their own mistakes has every reason not to make them in the first place. That is
            why we prepare surfaces properly, and it is why we are comfortable putting three years
            behind the result.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-phone">
              <Phone />
              <span className="whitespace-nowrap">Call {site.phone}</span>
            </a>
            <Link href="/contact-us" className="btn-primary">
              Get a free quote <Arrow />
            </Link>
          </div>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="h-full rounded-xl border-l-4 border-accent bg-white p-7 shadow-card">
              <h2 className="text-fluid-2xl">What it covers</h2>
              <p className="mt-2.5 text-fluid-base text-ink-muted">
                Failures caused by how we prepared or applied the work.
              </p>
              <ul className="mt-6 space-y-5">
                {warrantyCovers.map((c) => (
                  <li key={c.title} className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[#17110A]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      <span className="block font-display text-fluid-lg font-semibold text-navy">
                        {c.title}
                      </span>
                      <span className="mt-1 block text-[1rem] leading-relaxed text-ink-muted">
                        {c.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="h-full rounded-xl border-l-4 border-navy/25 bg-white p-7 shadow-card">
              <h2 className="text-fluid-2xl">What it does not</h2>
              <p className="mt-2.5 text-fluid-base text-ink-muted">
                We would rather be straight about this up front than argue about it later.
              </p>
              <ul className="mt-6 space-y-5">
                {warrantyExcludes.map((c) => (
                  <li key={c.title} className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy/10 font-display text-[0.8rem] font-bold text-navy">
                      –
                    </span>
                    <span>
                      <span className="block font-display text-fluid-lg font-semibold text-navy">
                        {c.title}
                      </span>
                      <span className="mt-1 block text-[1rem] leading-relaxed text-ink-muted">
                        {c.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <p className="mx-auto mt-10 max-w-prose text-center text-[0.95rem] text-ink-muted">
          Your written warranty is issued with your project paperwork and is the document that governs.
          Ask to see it at the quote stage — we will walk you through it before you commit to anything.
        </p>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Backed up"
          title="The warranty is only part of it"
          lead="Licensing, insurance and accreditation matter for the same reason a warranty does — they are what you fall back on if something goes wrong."
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Licensed by the MHIC', `${site.license}. Maryland requires home improvement contractors to be licensed, bonded and insured. Ask any contractor for their number — a licence you cannot verify is not a licence.`],
            ['Fully insured', 'General liability and workers compensation. Certificates available before work starts, and we are used to supplying them for property managers and HOAs.'],
            ['PCA Accredited', 'The Painting Contractors Association accredits on business practice and workmanship standards, not on paying a fee.'],
            ['Google Guaranteed', 'Google screens and verifies the business, its licence and its insurance before granting the badge.'],
            ['Angi Certified', 'Background checked and certified as a painting contractor.'],
            ['Nextdoor Neighborhood Faves', 'Voted by neighbours in 2023 — the people who actually live with the work.'],
          ].map(([title, body], i) => (
            <Reveal key={title} delay={(i % 3) * 50}>
              <div className="h-full rounded-xl border border-line bg-cream p-6">
                <h3 className="text-fluid-lg">{title}</h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-ink-muted">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="Reviews" title="Work we have stood behind" align="center" />
        <Reviews limit={3} />
      </Section>

      <CTABand
        title="Get it in writing"
        lead="Free quote, clear scope, and a 3-year workmanship warranty issued with the paperwork."
        source="warranty"
      />

      <Section tone="cream">
        <SectionHead eyebrow="Questions" title="Warranty — frequently asked" />
        <FAQ faqs={warrantyFaqs} />
      </Section>
    </>
  );
}
