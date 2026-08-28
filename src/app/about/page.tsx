import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionHead } from '@/components/Section';
import { CTABand, ValueProps, ProcessSteps } from '@/components/Blocks';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProjectImage from '@/components/ProjectImage';
import Reveal from '@/components/Reveal';
import Reviews from '@/components/Reviews';
import TrustBar from '@/components/TrustBar';
import JsonLd from '@/components/JsonLd';
import { site, credentials } from '@/data/site';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';
import { Check } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'About ARM Premium Painting | Upper Marlboro, MD Painting Contractor',
  description:
    'Family-owned painting contractor in Upper Marlboro, MD. Meet Cris Blanco, see our credentials — MHIC #136627, PCA Accredited, Google Guaranteed — and how we work.',
  alternates: { canonical: '/about' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/about`,
            name: 'About ARM Premium Painting',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
          {
            '@type': 'Person',
            name: site.owner,
            jobTitle: 'Owner',
            worksFor: { '@id': `${site.url}/#business` },
            homeLocation: { '@type': 'Place', name: 'Upper Marlboro, Maryland' },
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
        <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <Reveal>
            <p className="eyebrow">About us</p>
            <h1 className="mt-3 text-fluid-4xl">A family business, built in Upper Marlboro</h1>
            <p className="mt-5 max-w-prose text-fluid-lg text-ink-muted">
              ARM Premium Painting is owned and run by Cris Blanco, who has been in construction his
              whole working life and got his start in the family business as a kid.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <ProjectImage
              alt="Cris Blanco, owner of ARM Premium Painting"
              shot="Portrait of Cris on site — approachable, in work clothes, not a stock photo"
              ratio="4/3"
              className="shadow-lift"
            />
          </Reveal>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="text-fluid-2xl">Why we do it this way</h2>
            <div className="prose-body mt-5">
              <p>
                I grew up around this trade. I learned it from family, on real jobs, where you get told
                straight away if a line is not crisp or a corner has been rushed. That is still how I
                run the crew.
              </p>
              <p>
                Being a family man is what drives it. When I am in someone&rsquo;s house, I am thinking
                about how I would want a crew to behave in mine — where the drop cloths go, whether the
                furniture is protected, whether the place is tidy when the kids get home. That is not a
                marketing line, it is just the standard.
              </p>
              <p>
                We are not the cheapest quote you will get, and I will not pretend otherwise. What we
                are is the crew that turns up when we said, does the preparation properly, tells you if
                we find a problem, and stands behind the work for three years afterwards. My goal is to
                transform your space into something you will love.
              </p>
            </div>
            <p className="mt-6 font-display text-fluid-lg font-semibold text-navy">
              — Cris Blanco, owner
            </p>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-fluid-lg">Credentials, in full</h2>
              <ul className="mt-4 space-y-4">
                {credentials.map((c) => (
                  <li key={c.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      <span className="block font-display font-semibold text-navy">{c.label}</span>
                      <span className="block text-[0.92rem] text-ink-muted">{c.detail}</span>
                      <span className="block text-[0.85rem] text-ink-muted/80">{c.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-[0.9rem] text-ink-muted">
                Documentation available on request before any work begins.
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Our mission"
          title="Upgrade everyday spaces through honest work"
          lead="Integrity, expertise, and respect for both the spaces we improve and the people we work for. That is the whole thing."
        />
        <ValueProps />
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="How we work" title="Ten steps, every job" />
        <ProcessSteps />
      </Section>

      <Section tone="cream">
        <SectionHead eyebrow="Reviews" title="In our customers' words" align="center" />
        <Reviews limit={6} />
        <p className="mt-8 text-center text-[0.95rem] text-ink-muted">
          See more of what we have done in the{' '}
          <Link href="/gallery" className="link-underline">
            project gallery
          </Link>
          .
        </p>
      </Section>

      <CTABand source="about" />
    </>
  );
}
