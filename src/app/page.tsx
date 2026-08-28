import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionHead } from '@/components/Section';
import { ServiceGrid, AreaGrid, ValueProps, ProcessSteps, CTABand } from '@/components/Blocks';
import Reviews, { ReviewStrip } from '@/components/Reviews';
import { PromoCard } from '@/components/PromoCards';
import TrustBar from '@/components/TrustBar';
import FAQ from '@/components/FAQ';
import QuoteForm from '@/components/QuoteForm';
import ProjectImage from '@/components/ProjectImage';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { Phone, Check, Arrow, Shield } from '@/components/Icons';
import { site } from '@/data/site';
import { generalFaqs } from '@/data/faqs';
import { livePromotions } from '@/data/promotions';
import { graph, faqSchema, webPageSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Painting Contractor in Upper Marlboro, MD | ARM Premium Painting',
  description:
    'ARM Premium Painting delivers expert interior, exterior & commercial painting in Upper Marlboro & Southern MD. Licensed MHIC #136627, 3-year warranty. Free quotes: (240) 981-4472.',
  alternates: { canonical: '/' },
};

const HERO_PHOTO =
  'https://armpremiumpainting.com/wp-content/uploads/2026/08/arm-premium-painting-interior-project-upper-marlboro.webp';

export default function HomePage() {
  const promos = livePromotions();

  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: site.url,
            name: 'Painting Contractor in Upper Marlboro, MD',
            description:
              'Interior, exterior, cabinet and commercial painting across Upper Marlboro and Southern Maryland.',
          }),
          breadcrumbSchema([{ name: 'Home', href: '/' }]),
          faqSchema(generalFaqs),
        ])}
      />

      {/* ------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden bg-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              'radial-gradient(60rem 32rem at 88% -10%, rgba(41,171,226,0.16), transparent 62%), radial-gradient(48rem 28rem at -8% 8%, rgba(247,148,29,0.13), transparent 60%)',
          }}
        />
        <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-white px-4 py-2 font-display text-[0.7rem] font-bold uppercase leading-tight tracking-[0.07em] text-brand-600 shadow-card sm:py-1.5 sm:text-[0.82rem] sm:tracking-[0.11em]">
                <Shield className="h-4 w-4" />
                Accomplished craftsmanship · on-time delivery
              </p>

              {/* One H1. Sentence case. Fluid type — it cannot clip at any width. */}
              <h1 className="mt-5 text-fluid-4xl">
                Painting contractor in{' '}
                <span className="relative whitespace-nowrap">
                  Upper Marlboro
                  <svg
                    aria-hidden
                    viewBox="0 0 300 12"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 -bottom-1.5 h-2.5 w-full text-accent"
                  >
                    <path d="M2 8c60-5 120-6 180-3s90 5 116 2" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
                  </svg>
                </span>
                , Maryland
              </h1>

              <p className="mt-6 max-w-prose text-fluid-lg text-ink-muted">
                Interior and exterior painting, cabinet refinishing, drywall and flooring for homes
                and businesses across Southern Maryland. Family-owned, properly licensed, and finished
                on the day we said we would finish.
              </p>

              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {[
                  'Free written quote, no obligation',
                  `Licensed & insured — ${site.license}`,
                  `${site.warranty}, in writing`,
                  'Clean worksite, guaranteed',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[1.02rem]">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[#17110A]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={site.phoneHref} className="btn-phone">
                  <Phone />
                  <span className="whitespace-nowrap">Call {site.phone}</span>
                </a>
                <Link href="#quote" className="btn-ghost">
                  Get a free quote
                  <Arrow />
                </Link>
              </div>

              <div className="mt-8 max-w-md">
                <ReviewStrip />
              </div>
            </Reveal>
          </div>

          {/* Lead capture above the fold — the original homepage had no form at all */}
          <Reveal delay={90}>
            <div id="quote" className="scroll-mt-32 rounded-2xl bg-white p-6 shadow-lift sm:p-8">
              <h2 className="text-fluid-xl">Get your free quote</h2>
              <p className="mt-1.5 text-[0.98rem] text-ink-muted">
                Three details and we will call you back — usually the same working day.
              </p>
              <div className="mt-6">
                <QuoteForm variant="compact" source="homepage-hero" />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      {/* --------------------------------------------------------- services */}
      <Section tone="cream" id="services">
        <SectionHead
          eyebrow="What we do"
          title="Seven services, one crew that shows up"
          lead="Every job is quoted in writing, prepped properly and finished by people who have done it a thousand times. Pick what you need — or call and we will work it out together."
        />
        <ServiceGrid />
        <div className="mt-8">
          <Link href="/our-services" className="btn-ghost">
            See all services <Arrow />
          </Link>
        </div>
      </Section>

      {/* ------------------------------------------------------------- work */}
      <Section tone="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <ProjectImage
              src={HERO_PHOTO}
              alt="Interior painting project completed by ARM Premium Painting in Upper Marlboro, Maryland"
              ratio="4/3"
              className="shadow-lift"
            />
          </Reveal>
          <div>
            <SectionHead
              eyebrow="Why people call us back"
              title="We do not only paint — we finish"
              lead="Anyone can put colour on a wall. The difference is in the hour spent filling and sanding before the first coat, the line where the wall meets the ceiling, and whether your furniture is where you left it when we go home."
            />
            <div className="mt-6">
              <ValueProps />
            </div>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------- promotions */}
      {promos.length > 0 && (
        <Section tone="white">
          <SectionHead
            eyebrow="On at the moment"
            title="What we are running right now"
            lead="We do not run permanent sales. This is whatever genuinely makes sense this season, with the terms written out in full."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {promos.slice(0, 2).map((p, i) => (
              <PromoCard key={p.slug} promo={p} index={i} />
            ))}
          </div>
          <div className="mt-8">
            <Link href="/promotions" className="btn-ghost">
              See all offers and the small print <Arrow />
            </Link>
          </div>
        </Section>
      )}

      {/* ---------------------------------------------------------- reviews */}
      <Section tone="tint">
        <SectionHead
          eyebrow="Reviews"
          title="What our neighbours in Southern Maryland say"
          lead="Verified reviews from our Google profile. Every one of them is about a real job."
          align="center"
        />
        <Reviews limit={3} />
        <div className="mt-9 flex justify-center">
          <ReviewStrip />
        </div>
      </Section>

      {/* ---------------------------------------------------------- process */}
      <Section tone="cream">
        <SectionHead
          eyebrow="Our process"
          title="Ten steps, every single job"
          lead="Not a slogan — this is the order we work in, from the first walkthrough to the day we hand it back."
        />
        <ProcessSteps />
      </Section>

      {/* ------------------------------------------------------------ areas */}
      <Section tone="white">
        <SectionHead
          eyebrow="Where we work"
          title="Serving Upper Marlboro and all of Southern Maryland"
          lead="Based in Upper Marlboro and covering Prince George's, Anne Arundel, Calvert and Charles counties. Find your town below."
        />
        <AreaGrid />
      </Section>

      <CTABand source="homepage-cta" />

      {/* -------------------------------------------------------------- FAQ */}
      <Section tone="cream">
        <SectionHead
          eyebrow="Common questions"
          title="Answers before you pick up the phone"
          lead="The things people ask us most. If yours is not here, call and ask — we would rather tell you straight."
        />
        <FAQ faqs={generalFaqs} />
      </Section>
    </>
  );
}
