import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionHead } from '@/components/Section';
import { CTABand } from '@/components/Blocks';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProjectImage from '@/components/ProjectImage';
import Reveal from '@/components/Reveal';
import Reviews from '@/components/Reviews';
import TrustBar from '@/components/TrustBar';
import JsonLd from '@/components/JsonLd';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Our Work | Painting Project Gallery | ARM Premium Painting',
  description:
    'Interior, exterior, cabinet, drywall and flooring projects completed by ARM Premium Painting across Upper Marlboro and Southern Maryland.',
  alternates: { canonical: '/gallery' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Our work', href: '/gallery' },
];

const REAL_PHOTO =
  'https://armpremiumpainting.com/wp-content/uploads/2026/08/arm-premium-painting-interior-project-upper-marlboro.webp';

/**
 * Gallery grid. The single real photo the business currently has online is
 * placed first; every other tile names the exact shot that belongs there, so
 * this doubles as the photo shot-list. Replace `src` as photos arrive.
 */
const projects: { title: string; place: string; service: string; shot: string; src?: string; ratio?: '4/3' | '3/4' | '1/1' }[] = [
  { title: 'Interior repaint', place: 'Upper Marlboro, MD', service: 'Interior Painting', shot: 'Finished interior, natural light', src: REAL_PHOTO, ratio: '3/4' },
  { title: 'Whole-home exterior', place: 'Bowie, MD', service: 'Exterior Painting', shot: 'Full front elevation, finished, late-afternoon light' },
  { title: 'Kitchen cabinet refinish', place: 'Crofton, MD', service: 'Cabinet Painting', shot: 'Finished kitchen cabinets with new hardware, wide shot' },
  { title: 'Ceiling repair & repaint', place: 'Millersville, MD', service: 'Drywall Install & Repair', shot: 'Repaired ceiling after water damage, before and after' },
  { title: 'LVP throughout main floor', place: 'Odenton, MD', service: 'Luxury Vinyl Plank', shot: 'LVP running through an open-plan living space' },
  { title: 'Garage floor coating', place: 'Dunkirk, MD', service: 'Epoxy Floor Coating', shot: 'Finished garage floor with decorative flake' },
  { title: 'Office suite repaint', place: 'Waldorf, MD', service: 'Commercial & Residential', shot: 'Finished commercial office interior' },
  { title: 'Exterior trim & doors', place: 'Annapolis, MD', service: 'Exterior Painting', shot: 'Detail of freshly painted trim, shutters and front door' },
  { title: 'Stairwell & hallway', place: 'Brandywine, MD', service: 'Interior Painting', shot: 'Two-storey stairwell, crisp cut lines at the ceiling' },
];

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/gallery`,
            name: 'Our work — painting project gallery',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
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
          <p className="eyebrow">Our work</p>
          <h1 className="mx-auto mt-3 text-fluid-4xl">Painting projects across Southern Maryland</h1>
          <p className="mx-auto mt-5 text-fluid-lg text-ink-muted">
            Interiors, exteriors, cabinets, drywall and floors — from single rooms in Upper Marlboro to
            full exteriors in Bowie and Annapolis.
          </p>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <TrustBar />

      <Section tone="cream">
        <SectionHead
          eyebrow="Recent projects"
          title="A look at what we hand back"
          lead="Every project below was prepped, painted and cleaned to the same standard, and every one carries our 3-year workmanship warranty."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title + p.place} delay={(i % 3) * 60}>
              <figure className="group h-full overflow-hidden rounded-xl border border-line bg-white shadow-card transition-shadow duration-200 hover:shadow-lift">
                <ProjectImage
                  src={p.src}
                  alt={`${p.title} in ${p.place} by ARM Premium Painting`}
                  shot={p.shot}
                  ratio={p.ratio ?? '4/3'}
                  className="!rounded-none"
                />
                <figcaption className="p-5">
                  <h3 className="text-fluid-lg">{p.title}</h3>
                  <p className="mt-1 text-[0.92rem] text-ink-muted">
                    {p.place} · {p.service}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-line bg-white p-6 text-center shadow-card">
          <p className="text-fluid-base text-ink-muted">
            Looking for a specific kind of project? Browse by service:
          </p>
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

      <Section tone="white">
        <SectionHead eyebrow="Reviews" title="What the owners of these homes said" align="center" />
        <Reviews limit={6} />
      </Section>

      <CTABand
        title="Want yours to look like this?"
        lead="Send us a photo of the space and we will tell you what it needs. Free quote, no obligation."
        source="gallery"
      />
    </>
  );
}
