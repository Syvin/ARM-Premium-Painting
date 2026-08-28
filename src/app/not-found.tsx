import Link from 'next/link';
import { Section } from '@/components/Section';
import { services } from '@/data/services';
import { cityAreas } from '@/data/areas';
import { site } from '@/data/site';
import { Phone, Arrow } from '@/components/Icons';

export const metadata = { title: 'Page not found | ARM Premium Painting' };

export default function NotFound() {
  return (
    <Section tone="cream">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-fluid-3xl">We could not find that page</h1>
        <p className="mt-4 text-fluid-lg text-ink-muted">
          It may have moved. Here is where most people are heading — or just call us and we will help.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={site.phoneHref} className="btn-phone">
            <Phone /> Call {site.phone}
          </a>
          <Link href="/contact-us" className="btn-primary">
            Get a free quote <Arrow />
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-fluid-lg">Our services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="link-underline">
                  {s.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-fluid-lg">Areas we serve</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {cityAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`} className="link-underline">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
