import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionHead } from '@/components/Section';
import { CTABand } from '@/components/Blocks';
import { PromoCard, NoPromotions } from '@/components/PromoCards';
import Breadcrumbs from '@/components/Breadcrumbs';
import TrustBar from '@/components/TrustBar';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import JsonLd from '@/components/JsonLd';
import { Phone, Arrow } from '@/components/Icons';
import { site } from '@/data/site';
import { livePromotions, promoEnds } from '@/data/promotions';
import { services } from '@/data/services';
import { graph, webPageSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Promotions & Current Offers | ARM Premium Painting, Upper Marlboro MD',
  description:
    'Current offers from ARM Premium Painting in Upper Marlboro and Southern Maryland. Free written quotes, a licensed and insured crew and a 3-year workmanship warranty as standard, year round. (240) 981-4472.',
  alternates: { canonical: '/promotions' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Promotions', href: '/promotions' },
];

const promoFaqs = [
  {
    q: 'Do I have to mention the offer when I call?',
    a: 'It helps, but it is not a condition. Tell us at the walkthrough and we will apply it. We are not looking for a reason to say no.',
  },
  {
    q: 'Can offers be combined?',
    a: 'Usually, unless the terms on a particular offer say otherwise. Ask at the quote stage and we will tell you straight.',
  },
  {
    q: 'Why do you not run discounts all year?',
    a: 'Because a permanent discount is just a higher price with a sticker on it. We would rather quote the job honestly the first time. What we do run tends to add something — a colour consultation, a scheduling slot — rather than pretend to cut a number.',
  },
  {
    q: 'Does an offer change the warranty or the materials?',
    a: 'No. Same preparation, same coatings, same 3-year workmanship warranty. An offer never comes out of the quality of the work — if it did, it would not be worth having.',
  },
];

export default function PromotionsPage() {
  const live = livePromotions();

  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/promotions`,
            name: 'Promotions and current offers',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
          faqSchema(promoFaqs),
          ...(live.length
            ? [
                {
                  '@type': 'ItemList',
                  name: 'Current offers',
                  numberOfItems: live.length,
                  itemListElement: live.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    item: {
                      '@type': 'Offer',
                      name: p.title,
                      description: p.body,
                      url: `${site.url}/promotions#${p.slug}`,
                      availabilityStarts: p.starts,
                      ...(p.ends ? { availabilityEnds: p.ends } : {}),
                      offeredBy: { '@id': `${site.url}/#business` },
                      areaServed: { '@type': 'AdministrativeArea', name: 'Southern Maryland' },
                    },
                  })),
                },
              ]
            : []),
        ])}
      />
      <Breadcrumbs trail={trail} />

      <section className="relative overflow-hidden bg-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'radial-gradient(52rem 28rem at 85% -12%, rgba(247,148,29,0.20), transparent 62%), radial-gradient(38rem 22rem at -6% 12%, rgba(41,171,226,0.14), transparent 60%)',
          }}
        />
        <div className="container-x relative max-w-3xl py-14 text-center lg:py-20">
          <p className="eyebrow">Promotions</p>
          <h1 className="mx-auto mt-3 text-fluid-4xl">What we are running right now</h1>
          <p className="mx-auto mt-5 text-fluid-lg text-ink-muted">
            We keep this short and we keep it honest. No permanent sales, no prices
            invented so they can be crossed out — just whatever genuinely makes sense
            this season, with the terms written out in full.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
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
        {live.length > 0 ? (
          <>
            <SectionHead
              eyebrow={live.length === 1 ? 'Current offer' : 'Current offers'}
              title={live.length === 1 ? 'On at the moment' : `${live.length} offers on at the moment`}
              lead="Mention it when we come out and we will apply it. The small print is on the card — there is not any more of it somewhere else."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {live.map((p, i) => (
                <div key={p.slug} id={p.slug} className="scroll-mt-32">
                  <PromoCard promo={p} index={i} />
                </div>
              ))}
            </div>
            {live.some((p) => p.ends) && (
              <p className="mt-8 text-center text-[0.92rem] text-ink-muted">
                Dates shown are the last day we will honour each offer
                {live
                  .filter((p) => p.ends)
                  .map((p) => ` — ${p.badge.toLowerCase()} runs to ${promoEnds(p)}`)
                  .join('')}
                .
              </p>
            )}
          </>
        ) : (
          <NoPromotions />
        )}
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="What never changes"
          title="The things that are not a promotion"
          lead="These are standard on every job, every month of the year. They are not an offer because we would not take them away."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Free written quote', 'Scope, materials and timeline set out clearly, with no obligation and no charge.'],
            ['Licensed & insured', `${site.license}, fully insured, PCA Accredited and Google Guaranteed.`],
            ['3-year warranty', 'In writing, on every job — a single ceiling repair included.'],
            ['Clean worksite', 'Floors and furniture protected, tidied daily, cleaned properly at the end.'],
          ].map(([title, body], i) => (
            <div key={title} className="rounded-xl border border-line bg-cream p-6">
              <span className="font-display text-[0.75rem] font-bold uppercase tracking-[0.14em] text-brand-600">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 text-fluid-lg">{title}</h3>
              <p className="mt-2 text-[1rem] leading-relaxed text-ink-muted">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-line bg-white p-6 text-center shadow-card">
          <p className="text-fluid-base text-ink-muted">Looking for a particular job?</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/${s.slug}`}
                  className="inline-flex min-h-[2.9rem] items-center rounded-full border border-line bg-cream px-5 py-2 font-display text-[0.95rem] font-semibold text-navy transition-colors duration-150 hover:border-brand/50 hover:bg-brand-100/50"
                >
                  {s.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="Reviews" title="What people say about the work itself" align="center" />
        <Reviews limit={3} />
      </Section>

      <CTABand
        title={live.length > 0 ? 'Ready to take us up on it?' : 'Ready to get a price on it?'}
        lead={
          live.length > 0
            ? 'Tell us what you have in mind and mention the offer when we come out. Free quote, no obligation.'
            : 'Tell us what you have in mind and we will come out and look at it properly. Free written quote, no obligation.'
        }
        source="promotions"
      />

      <Section tone="cream">
        <SectionHead eyebrow="Questions" title="About our offers" />
        <FAQ faqs={promoFaqs} />
      </Section>
    </>
  );
}
