import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionHead } from '@/components/Section';
import { CTABand, ValueProps } from '@/components/Blocks';
import Breadcrumbs from '@/components/Breadcrumbs';
import TrustBar from '@/components/TrustBar';
import FAQ from '@/components/FAQ';
import Reveal from '@/components/Reveal';
import Reviews from '@/components/Reviews';
import JsonLd from '@/components/JsonLd';
import { Phone, Arrow } from '@/components/Icons';
import { site, processSteps } from '@/data/site';
import { graph, webPageSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Our Process | How We Paint | ARM Premium Painting, Upper Marlboro MD',
  description:
    'The ten steps behind every ARM Premium Painting job — planning, written estimate, preparation, application, walkthrough and a 3-year warranty. Free quotes: (240) 981-4472.',
  alternates: { canonical: '/our-process' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Our process', href: '/our-process' },
];

const processFaqs = [
  {
    q: 'How long does the quote take?',
    a: 'The walkthrough itself is usually 30 to 45 minutes for a house — long enough to measure properly and look at the condition of the surfaces rather than guess. You get the written quote after that, not scribbled on a pad at the door.',
  },
  {
    q: 'Why does preparation take longer than painting?',
    a: 'Because it is what determines how long the finish lasts. Filling, sanding, de-glossing, caulking and masking is unglamorous work that nobody sees, and it is the single biggest difference between a repaint that still looks right in ten years and one that is tired in three.',
  },
  {
    q: 'What happens if you find a problem mid-job?',
    a: 'We stop and tell you. Rot behind a trim board, a leak behind a stain, a wall that needs skimming rather than patching — you hear about it with options and a price before we carry on, not as a surprise on the final invoice.',
  },
  {
    q: 'Who is actually in my house?',
    a: 'Our own crew, in uniform, led by someone you will meet at the walkthrough. Not a rotating cast of day labour. Several of the names in our Google reviews — Gerardo, Alex, Jerrod — have been with us for years.',
  },
  {
    q: 'What is the final walkthrough for?',
    a: 'You and the lead walk every room together with fresh eyes and a bright light. Anything you flag gets fixed before we pack up. That is the moment to be picky — it is what the walkthrough exists for.',
  },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/our-process`,
            name: 'Our process',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
          faqSchema(processFaqs),
          {
            '@type': 'ItemList',
            name: 'The ARM Premium Painting process',
            itemListOrder: 'https://schema.org/ItemListOrderAscending',
            numberOfItems: processSteps.length,
            itemListElement: processSteps.map((s) => ({
              '@type': 'ListItem',
              position: s.n,
              name: s.title,
              description: s.body,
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
        <div className="container-x relative max-w-3xl py-14 lg:py-20">
          <p className="eyebrow">Our process</p>
          <h1 className="mt-3 text-fluid-4xl">Ten steps, every single job</h1>
          <p className="mt-5 text-fluid-lg text-ink-muted">
            Not a slogan. This is the order we actually work in, from the first walkthrough to the day
            we hand your space back — and it is the same whether you have booked one ceiling repair or
            a whole exterior.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-phone">
              <Phone />
              <span className="whitespace-nowrap">Call {site.phone}</span>
            </a>
            <Link href="/contact-us" className="btn-primary">
              Book a walkthrough <Arrow />
            </Link>
          </div>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <ol className="mx-auto max-w-4xl">
          {processSteps.map((s, i) => (
            <Reveal key={s.n} delay={Math.min(i, 5) * 40}>
              <li className="relative flex gap-6 pb-10 last:pb-0">
                {i < processSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-[1.6rem] top-14 bottom-0 w-0.5 bg-line"
                  />
                )}
                <span className="relative z-10 flex h-[3.2rem] w-[3.2rem] shrink-0 items-center justify-center rounded-xl bg-navy font-display text-fluid-lg font-bold text-white">
                  {s.n}
                </span>
                <div className="pt-2">
                  <h2 className="text-fluid-xl">{s.title}</h2>
                  <p className="mt-2 max-w-prose text-fluid-base text-ink-muted">{s.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="What it adds up to"
          title="Four things you can count on"
          lead="The process exists to produce these. If any one of them slips, the process was not followed."
        />
        <ValueProps />
      </Section>

      <Section tone="tint">
        <SectionHead
          eyebrow="Reviews"
          title="People describing the process from the outside"
          align="center"
        />
        <Reviews limit={3} />
      </Section>

      <CTABand
        title="Start with step one"
        lead="A walkthrough and a written quote. No obligation, no pressure, and no charge."
        source="our-process"
      />

      <Section tone="cream">
        <SectionHead eyebrow="Questions" title="How we work — frequently asked" />
        <FAQ faqs={processFaqs} />
      </Section>
    </>
  );
}
