import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Section } from '@/components/Section';
import { CTABand } from '@/components/Blocks';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import ProjectImage from '@/components/ProjectImage';
import { postBySlug, postSlugs, sortedPosts } from '@/data/posts';
import { serviceBySlug } from '@/data/services';
import { areaBySlug } from '@/data/areas';
import { site } from '@/data/site';
import { graph, breadcrumbSchema } from '@/lib/schema';
import { Arrow, Phone } from '@/components/Icons';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: `/news-updates/${slug}` },
    openGraph: {
      type: 'article',
      title: p.metaTitle,
      description: p.metaDescription,
      url: `${site.url}/news-updates/${slug}`,
      publishedTime: p.date,
      modifiedTime: p.updated,
    },
  };
}

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();

  const service = p.service ? serviceBySlug(p.service) : undefined;
  const area = p.area ? areaBySlug(p.area) : undefined;
  const more = sortedPosts.filter((o) => o.slug !== p.slug).slice(0, 3);

  const trail = [
    { name: 'Home', href: '/' },
    { name: 'News & updates', href: '/news-updates' },
    { name: p.title, href: `/news-updates/${p.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(trail),
          {
            '@type': 'BlogPosting',
            '@id': `${site.url}/news-updates/${p.slug}#post`,
            headline: p.title,
            description: p.metaDescription,
            datePublished: p.date,
            dateModified: p.updated,
            inLanguage: 'en-US',
            author: { '@type': 'Person', name: site.owner },
            publisher: { '@id': `${site.url}/#business` },
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${site.url}/news-updates/${p.slug}` },
            articleSection: p.category,
          },
        ])}
      />
      <Breadcrumbs trail={trail} />

      <article>
        <header className="bg-cream">
          <div className="container-x max-w-3xl py-12 lg:py-16">
            <p className="eyebrow">{p.category}</p>
            <h1 className="mt-3 text-fluid-3xl">{p.title}</h1>
            <p className="mt-4 text-fluid-lg text-ink-muted">{p.excerpt}</p>
            <p className="mt-5 text-[0.9rem] text-ink-muted">
              Published <time dateTime={p.date}>{fmt(p.date)}</time>
              {p.updated !== p.date && (
                <>
                  {' · Updated '}
                  <time dateTime={p.updated}>{fmt(p.updated)}</time>
                </>
              )}
              {' · By '}
              {site.owner}, {site.name}
            </p>
          </div>
        </header>

        <Section tone="white" className="!pt-10">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
            <div className="max-w-prose">
              {p.body.map((sec) => (
                <section key={sec.h2} className="mt-9 first:mt-0">
                  <h2 className="text-fluid-xl">{sec.h2}</h2>
                  {sec.paras.map((para) => (
                    <p key={para.slice(0, 24)} className="mt-4 text-fluid-base text-ink-muted">
                      {para}
                    </p>
                  ))}
                </section>
              ))}

              <div className="mt-12 rounded-xl border-l-4 border-accent bg-cream p-6">
                <h2 className="text-fluid-lg">Need this doing?</h2>
                <p className="mt-2 text-[1.02rem] text-ink-muted">
                  We give free written quotes across Upper Marlboro and Southern Maryland — scope,
                  materials and timeline set out clearly, no obligation.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a href={site.phoneHref} className="btn-phone">
                    <Phone /> Call {site.phone}
                  </a>
                  <Link href="/contact-us" className="btn-primary">
                    Get a free quote
                  </Link>
                </div>
              </div>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              {service && (
                <div className="rounded-xl border border-line bg-white p-6 shadow-card">
                  <p className="eyebrow">Related service</p>
                  <h2 className="mt-2 text-fluid-lg">{service.name}</h2>
                  <p className="mt-2 text-[0.98rem] text-ink-muted">{service.summary}</p>
                  <Link href={`/${service.slug}`} className="mt-4 inline-flex items-center gap-2 font-display font-semibold text-brand-600">
                    Learn more <Arrow className="h-[1.05rem] w-[1.05rem]" />
                  </Link>
                </div>
              )}
              {area && (
                <div className="rounded-xl border border-line bg-white p-6 shadow-card">
                  <p className="eyebrow">Service area</p>
                  <h2 className="mt-2 text-fluid-lg">{area.name}, MD</h2>
                  <p className="mt-2 text-[0.98rem] text-ink-muted">{area.summary}</p>
                  <Link href={`/${area.slug}`} className="mt-4 inline-flex items-center gap-2 font-display font-semibold text-brand-600">
                    Painters in {area.name} <Arrow className="h-[1.05rem] w-[1.05rem]" />
                  </Link>
                </div>
              )}
              <ProjectImage
                alt={p.title}
                shot={`Photo for “${p.title}”`}
                ratio="4/3"
              />
            </aside>
          </div>
        </Section>

        <Section tone="cream">
          <h2 className="text-fluid-2xl">More from our team</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/news-updates/${o.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-card transition-shadow duration-200 hover:shadow-lift"
                >
                  <span className="eyebrow">{o.category}</span>
                  <span className="mt-2 block font-display text-fluid-lg font-semibold text-navy">{o.title}</span>
                  <span className="mt-2.5 flex-1 text-[0.98rem] text-ink-muted">{o.excerpt}</span>
                  <span className="mt-4 inline-flex items-center gap-2 font-display font-semibold text-brand-600">
                    Read <Arrow className="h-[1.05rem] w-[1.05rem] transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </article>

      <CTABand source={`blog-${p.slug}`} />
    </>
  );
}
