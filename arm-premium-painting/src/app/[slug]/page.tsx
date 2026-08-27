import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services, serviceBySlug, serviceSlugs } from '@/data/services';
import { areaBySlug, areaSlugs, areas } from '@/data/areas';
import { site } from '@/data/site';
import { Section, SectionHead } from '@/components/Section';
import { ValueProps, CTABand, RelatedServices, NearbyAreas, ProcessSteps } from '@/components/Blocks';
import Reviews, { ReviewStrip } from '@/components/Reviews';
import TrustBar from '@/components/TrustBar';
import FAQ from '@/components/FAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProjectImage from '@/components/ProjectImage';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { Phone, Check, Arrow, Pin, Shield } from '@/components/Icons';
import {
  graph,
  serviceSchema,
  faqSchema,
  webPageSchema,
  breadcrumbSchema,
} from '@/lib/schema';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...serviceSlugs, ...areaSlugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  const area = areaBySlug(slug);
  const item = service ?? area;
  if (!item) return {};
  return {
    title: item.metaTitle,
    description: item.metaDescription,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: item.metaTitle,
      description: item.metaDescription,
      url: `${site.url}/${slug}`,
      type: 'website',
    },
  };
}

export default async function SlugPage({ params }: Params) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (service) return <ServicePage slug={slug} />;
  const area = areaBySlug(slug);
  if (area) return <AreaPage slug={slug} />;
  notFound();
}

/* ========================================================== SERVICE PAGE */

function ServicePage({ slug }: { slug: string }) {
  const s = serviceBySlug(slug)!;
  const trail = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/our-services' },
    { name: s.name, href: `/${slug}` },
  ];

  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({ url: `${site.url}/${slug}`, name: s.h1, description: s.metaDescription }),
          breadcrumbSchema(trail),
          serviceSchema({ name: s.name, description: s.summary, slug }),
          faqSchema(s.faqs),
        ])}
      />
      <Breadcrumbs trail={trail} />

      <section className="relative overflow-hidden bg-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'radial-gradient(55rem 30rem at 85% -12%, rgba(41,171,226,0.17), transparent 62%), radial-gradient(40rem 24rem at -6% 10%, rgba(247,148,29,0.12), transparent 60%)',
          }}
        />
        <div className="container-x relative grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <Reveal>
            <p className="eyebrow">{s.category === 'commercial' ? 'Commercial' : s.category === 'both' ? 'Residential & commercial' : 'Residential service'}</p>
            <h1 className="mt-3 text-fluid-4xl">{s.h1}</h1>
            <p className="mt-5 max-w-prose text-fluid-lg text-ink-muted">{s.summary}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-phone">
                <Phone />
                <span className="whitespace-nowrap">Call {site.phone}</span>
              </a>
              <Link href="/contact-us" className="btn-primary">
                Get a free quote <Arrow />
              </Link>
            </div>
            <div className="mt-7 max-w-md">
              <ReviewStrip />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ProjectImage alt={`${s.name} by ARM Premium Painting`} shot={s.shots[0]} ratio="4/3" className="shadow-lift" />
          </Reveal>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 className="text-fluid-2xl">What good {s.name.toLowerCase()} actually involves</h2>
            <div className="prose-body mt-5">
              {s.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {s.highlights.map((h, i) => (
                <Reveal key={h.title} delay={i * 50}>
                  <div className="h-full rounded-xl bg-white p-6 shadow-card">
                    <h3 className="text-fluid-lg">{h.title}</h3>
                    <p className="mt-2 text-[1rem] leading-relaxed text-ink-muted">{h.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-fluid-lg">What this service covers</h2>
              <ul className="mt-4 space-y-3">
                {s.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-[1rem] leading-relaxed">{inc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2.5 border-t border-line pt-5">
                <a href={site.phoneHref} className="btn-phone w-full">
                  <Phone /> {site.phone}
                </a>
                <Link href="/contact-us" className="btn-primary w-full">
                  Free quote
                </Link>
              </div>
              <p className="mt-4 flex items-start gap-2 text-[0.86rem] text-ink-muted">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                {site.license} · {site.warranty}
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-3">
          {s.shots.map((shot, i) => (
            <Reveal key={shot} delay={i * 60}>
              <ProjectImage alt={`${s.name} project`} shot={shot} ratio="4/3" />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-[0.92rem] text-ink-muted">
          More of our work in the{' '}
          <Link href="/gallery" className="link-underline">
            project gallery
          </Link>
          .
        </p>
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="Why us" title="What you get with every ARM job" />
        <ValueProps />
      </Section>

      <Section tone="cream">
        <SectionHead eyebrow="Reviews" title={`People we have done this for`} align="center" />
        <Reviews limit={3} />
      </Section>

      <CTABand
        title={`Get a free quote for ${s.name.toLowerCase()}`}
        source={`service-${slug}`}
        service={s.ghlValue}
      />

      <Section tone="cream">
        <SectionHead eyebrow="Questions" title={`${s.name} — frequently asked`} />
        <FAQ faqs={s.faqs} />
        <RelatedServices slugs={[...s.related]} />
        <div className="mt-12 border-t border-line pt-10">
          <h2 className="text-fluid-xl">{s.name} across Southern Maryland</h2>
          <p className="mt-3 max-w-prose text-ink-muted">
            We provide {s.name.toLowerCase()} throughout our service area. Find your town for local detail.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {areas.slice(0, 10).map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/${a.slug}`}
                  className="inline-flex min-h-[2.9rem] items-center gap-2 rounded-full border border-line bg-white px-5 py-2 font-display text-[0.95rem] font-semibold text-navy transition-colors duration-150 hover:border-brand/50 hover:bg-brand-100/50"
                >
                  <Pin className="h-4 w-4 text-brand-600" />
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}

/* ============================================================= AREA PAGE */

function AreaPage({ slug }: { slug: string }) {
  const a = areaBySlug(slug)!;
  const top = services.filter((s) => a.topServices.includes(s.slug));
  const trail = [
    { name: 'Home', href: '/' },
    { name: 'Areas we serve', href: '/service-areas' },
    { name: a.name, href: `/${slug}` },
  ];

  const localFaqs = [
    {
      q: `Do you actually cover ${a.name}?`,
      a: `Yes — ${a.name} is a regular part of our service area. ${a.driveTime}. Call ${site.phone} and we will arrange a walkthrough.`,
    },
    {
      q: `How much does painting cost in ${a.name}?`,
      a: `It depends on size, surface condition and how much preparation is needed, so we do not publish a price list. What you get is a free written quote after we have seen the space, with scope, materials and timeline set out clearly. Call ${site.phone}.`,
    },
    {
      q: `Are you licensed to work in ${a.county}?`,
      a: `Yes. We are licensed by the Maryland Home Improvement Commission under ${site.license} and fully insured, and we are a PCA Accredited Contractor. Documentation is available before work starts.`,
    },
    {
      q: `What is different about painting a home in ${a.name}?`,
      a: a.housingNote,
    },
  ];

  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({ url: `${site.url}/${slug}`, name: a.h1, description: a.metaDescription }),
          breadcrumbSchema(trail),
          serviceSchema({
            name: `Painting services in ${a.name}, MD`,
            description: a.summary,
            slug,
            areaNames: [a.name],
          }),
          faqSchema(localFaqs),
        ])}
      />
      <Breadcrumbs trail={trail} />

      <section className="relative overflow-hidden bg-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'radial-gradient(52rem 28rem at 88% -12%, rgba(41,171,226,0.17), transparent 62%), radial-gradient(38rem 22rem at -6% 12%, rgba(247,148,29,0.12), transparent 60%)',
          }}
        />
        <div className="container-x relative grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <Pin className="h-4 w-4" /> {a.county} · {a.zips.slice(0, 3).join(' · ')}
            </p>
            <h1 className="mt-3 text-fluid-4xl">{a.h1}</h1>
            <p className="mt-5 max-w-prose text-fluid-lg text-ink-muted">{a.summary}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[0.95rem] font-medium text-navy shadow-card">
              <Pin className="h-[1.05rem] w-[1.05rem] text-brand-600" />
              {a.driveTime}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-phone">
                <Phone />
                <span className="whitespace-nowrap">Call {site.phone}</span>
              </a>
              <Link href="/contact-us" className="btn-primary">
                Get a free quote <Arrow />
              </Link>
            </div>
            <div className="mt-7 max-w-md">
              <ReviewStrip />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ProjectImage
              alt={`Painting project in ${a.name}, Maryland`}
              shot={`Completed project in ${a.name} — exterior or interior, wide shot`}
              ratio="4/3"
              className="shadow-lift"
            />
          </Reveal>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 className="text-fluid-2xl">Painting in {a.name}, Maryland</h2>
            <div className="prose-body mt-5">
              {a.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-9 rounded-xl border-l-4 border-accent bg-white p-6 shadow-card">
              <h3 className="text-fluid-lg">What we see on {a.name} properties</h3>
              <p className="mt-2.5 text-[1.02rem] leading-relaxed text-ink-muted">{a.housingNote}</p>
            </div>

            {a.neighborhoods.length > 0 && (
              <div className="mt-9">
                <h3 className="text-fluid-lg">
                  {a.kind === 'county' ? 'Communities we cover' : 'Neighbourhoods we work in'}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {a.neighborhoods.map((n) => (
                    <li
                      key={n}
                      className="rounded-full border border-line bg-white px-4 py-1.5 text-[0.95rem] text-ink-muted"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-fluid-lg">Most requested in {a.name}</h2>
              <ul className="mt-4 space-y-2.5">
                {top.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/${s.slug}`}
                      className="group flex min-h-[3.25rem] items-center justify-between gap-3 rounded-lg bg-cream px-4 py-3 transition-colors duration-150 hover:bg-brand-100"
                    >
                      <span className="font-display font-semibold text-navy">{s.navLabel}</span>
                      <Arrow className="h-[1.05rem] w-[1.05rem] text-brand-600 transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2.5 border-t border-line pt-5">
                <a href={site.phoneHref} className="btn-phone w-full">
                  <Phone /> {site.phone}
                </a>
                <Link href="/contact-us" className="btn-primary w-full">
                  Free quote
                </Link>
              </div>
              <p className="mt-4 flex items-start gap-2 text-[0.86rem] text-ink-muted">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                {site.license} · {site.warranty}
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Services"
          title={`Everything we do in ${a.name}`}
          lead="Whatever the project, it is the same crew, the same preparation standard and the same warranty."
        />
        <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/${s.slug}`}
                className="group flex h-full min-h-[4.5rem] items-center justify-between gap-3 rounded-xl border border-line bg-cream px-5 py-4 transition-colors duration-150 hover:border-brand/50 hover:bg-brand-100/50"
              >
                <span>
                  <span className="block font-display font-semibold text-navy">{s.navLabel}</span>
                  <span className="mt-0.5 block text-[0.85rem] text-ink-muted">in {a.name}, MD</span>
                </span>
                <Arrow className="h-[1.1rem] w-[1.1rem] shrink-0 text-brand-600 transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="Reviews" title="What our customers say" align="center" />
        <Reviews limit={3} />
      </Section>

      <Section tone="cream">
        <SectionHead eyebrow="Our process" title="How a job in your area runs" />
        <ProcessSteps />
      </Section>

      <CTABand
        title={`Free quote for your ${a.name} project`}
        lead={`Tell us what you have in mind and we will come out and look at it. ${a.driveTime}.`}
        source={`area-${slug}`}
        area={a.name}
      />

      <Section tone="cream">
        <SectionHead eyebrow="Questions" title={`Painting in ${a.name} — frequently asked`} />
        <FAQ faqs={localFaqs} />
        <NearbyAreas currentSlug={slug} />
      </Section>
    </>
  );
}
