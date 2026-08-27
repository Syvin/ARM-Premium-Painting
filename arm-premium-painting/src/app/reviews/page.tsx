import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionHead } from '@/components/Section';
import { CTABand } from '@/components/Blocks';
import Breadcrumbs from '@/components/Breadcrumbs';
import TrustBar from '@/components/TrustBar';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { Star, GoogleG, Arrow } from '@/components/Icons';
import { reviews, reviewStats } from '@/data/reviews';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Reviews | ARM Premium Painting | Upper Marlboro, MD',
  description:
    'Read verified Google reviews for ARM Premium Painting — interior, exterior, cabinet and drywall work across Upper Marlboro and Southern Maryland.',
  alternates: { canonical: '/reviews' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Reviews', href: '/reviews' },
];

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/reviews`,
            name: 'Customer reviews',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
          // Review nodes attached to the business entity, plus the aggregate.
          ...reviews.map((r, i) => ({
            '@type': 'Review',
            '@id': `${site.url}/reviews#review-${i + 1}`,
            itemReviewed: { '@id': `${site.url}/#business` },
            author: { '@type': 'Person', name: r.name },
            reviewRating: { '@type': 'Rating', ratingValue: r.stars, bestRating: 5, worstRating: 1 },
            reviewBody: r.body,
            publisher: { '@type': 'Organization', name: 'Google' },
          })),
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
          <p className="eyebrow">Reviews</p>
          <h1 className="mx-auto mt-3 text-fluid-4xl">
            What our customers in Southern Maryland say
          </h1>
          <p className="mx-auto mt-5 text-fluid-lg text-ink-muted">
            Every review below is from our Google profile, reproduced word for word. We do not write
            them, edit them or filter the ones we would rather you did not read.
          </p>

          <div className="mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl bg-white px-6 py-4 shadow-card">
            <GoogleG className="h-7 w-7" />
            <span className="flex items-center gap-0.5 text-accent" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5" />
              ))}
            </span>
            <span className="font-display text-fluid-lg font-bold text-navy">
              {reviewStats.rating.toFixed(1)}
            </span>
            <span className="text-fluid-base text-ink-muted">
              from {reviewStats.count} Google reviews
            </span>
          </div>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={(i % 2) * 60}>
              <figure className="card flex h-full flex-col p-7">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-0.5 text-accent" aria-hidden>
                    {Array.from({ length: r.stars }).map((_, k) => (
                      <Star key={k} className="h-[1.15rem] w-[1.15rem]" />
                    ))}
                  </span>
                  <span className="sr-only">{r.stars} out of 5 stars</span>
                  <GoogleG className="ml-auto h-5 w-5" />
                </div>
                <blockquote className="mt-4 flex-1 text-fluid-base leading-relaxed text-ink">
                  “{r.body}”
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <span className="block font-display text-fluid-lg font-semibold text-navy">
                    {r.name}
                  </span>
                  <span className="block text-[0.9rem] text-ink-muted">
                    {r.service ? `${r.service} · ` : ''}
                    {r.when}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-line bg-white p-7 text-center shadow-card">
          <h2 className="text-fluid-xl">Had us out to your place?</h2>
          <p className="mx-auto mt-2.5 max-w-prose text-fluid-base text-ink-muted">
            A review takes two minutes and it is the single most useful thing you can do for a small
            local business. Thank you if you have already left one.
          </p>
          <a
            href={reviewStats.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mt-5"
          >
            <GoogleG className="h-5 w-5" />
            Leave us a Google review
          </a>
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="What they were reviewing"
          title="The work behind these reviews"
          lead="Drywall repair, interior and exterior painting, staining and sealing. Whatever you need, it is the same crew and the same standard."
        />
        <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/${s.slug}`}
                className="group flex min-h-[3.5rem] items-center justify-between gap-3 rounded-lg border border-line bg-cream px-5 py-3.5 transition-colors duration-150 hover:border-brand/50 hover:bg-brand-100/40"
              >
                <span className="font-display font-semibold text-navy">{s.navLabel}</span>
                <Arrow className="h-[1.1rem] w-[1.1rem] text-brand-600 transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand
        title="Want the same experience?"
        lead="Free written quote, a crew that turns up when it said it would, and a 3-year workmanship warranty behind it."
        source="reviews"
      />
    </>
  );
}
