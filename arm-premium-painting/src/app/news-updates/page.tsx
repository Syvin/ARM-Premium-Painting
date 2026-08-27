import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionHead } from '@/components/Section';
import { CTABand } from '@/components/Blocks';
import Breadcrumbs from '@/components/Breadcrumbs';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { sortedPosts } from '@/data/posts';
import { site } from '@/data/site';
import { graph, webPageSchema, breadcrumbSchema } from '@/lib/schema';
import { Arrow } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'News & Updates | Painting Advice for Southern Maryland | ARM',
  description:
    'Practical painting, drywall and flooring advice for homeowners in Upper Marlboro, Bowie, Crofton, Odenton and across Southern Maryland.',
  alternates: { canonical: '/news-updates' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'News & updates', href: '/news-updates' },
];

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export default function BlogIndex() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            url: `${site.url}/news-updates`,
            name: 'News & updates',
            description: metadata.description as string,
          }),
          breadcrumbSchema(trail),
          {
            '@type': 'Blog',
            '@id': `${site.url}/news-updates#blog`,
            name: `${site.name} — News & Updates`,
            publisher: { '@id': `${site.url}/#business` },
            blogPost: sortedPosts.map((p) => ({
              '@type': 'BlogPosting',
              headline: p.title,
              datePublished: p.date,
              dateModified: p.updated,
              url: `${site.url}/news-updates/${p.slug}`,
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
        <div className="container-x relative max-w-3xl py-14 text-center lg:py-20">
          <p className="eyebrow">News &amp; updates</p>
          <h1 className="mx-auto mt-3 text-fluid-4xl">Painting advice for Southern Maryland homes</h1>
          <p className="mx-auto mt-5 text-fluid-lg text-ink-muted">
            Practical guidance from the crew that does the work — what to look for, what things
            actually need, and where corners get cut.
          </p>
        </div>
        <div className="paint-edge h-8 w-full bg-accent" aria-hidden />
      </section>

      <Section tone="cream">
        <SectionHead eyebrow="Latest" title="Recent articles" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedPosts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 60}>
              <article className="card group flex h-full flex-col p-6">
                <p className="eyebrow">{p.category}</p>
                <h2 className="mt-2.5 text-fluid-lg">
                  <Link href={`/news-updates/${p.slug}`} className="after:absolute after:inset-0 hover:text-brand-600">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2.5 flex-1 text-[1rem] leading-relaxed text-ink-muted">{p.excerpt}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <time dateTime={p.date} className="text-[0.86rem] text-ink-muted">
                    {fmt(p.date)}
                  </time>
                  <Arrow className="h-[1.1rem] w-[1.1rem] text-brand-600 transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand source="blog-index" />
    </>
  );
}
