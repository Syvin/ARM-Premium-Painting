import Link from 'next/link';
import { services } from '@/data/services';
import { areas, cityAreas, countyAreas } from '@/data/areas';
import { valueProps, processSteps, site } from '@/data/site';
import { Arrow, Brush, Calendar, Shield, Chat, Check, Phone, Pin } from './Icons';
import Reveal from './Reveal';
import ProjectImage from './ProjectImage';
import QuoteForm from './QuoteForm';
import { ReviewStrip } from './Reviews';

const iconFor = { brush: Brush, calendar: Calendar, shield: Shield, chat: Chat } as const;

/* ---------------------------------------------------------------- services */

export function ServiceGrid({ only, heading }: { only?: string[]; heading?: string }) {
  const list = only ? services.filter((s) => only.includes(s.slug)) : services;
  return (
    <>
      {heading && <h3 className="sr-only">{heading}</h3>}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <Reveal key={s.slug} delay={i * 50}>
            <Link
              href={`/${s.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card transition-[transform,box-shadow] duration-200 ease-out-strong hover:shadow-lift motion-safe:hover:-translate-y-0.5"
            >
              <ProjectImage alt={s.name} shot={s.shots[0]} ratio="3/2" className="!rounded-none" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-fluid-lg">{s.name}</h3>
                <p className="mt-2.5 flex-1 text-[1rem] leading-relaxed text-ink-muted">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-display font-semibold text-brand-600">
                  Learn more
                  <Arrow className="h-[1.1rem] w-[1.1rem] transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------- areas */

export function AreaGrid({ currentSlug }: { currentSlug?: string }) {
  return (
    <div className="mt-10 space-y-8">
      <div>
        <h3 className="font-display text-[0.82rem] font-bold uppercase tracking-[0.14em] text-brand-600">
          Towns &amp; communities
        </h3>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {cityAreas.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/${a.slug}`}
                aria-current={a.slug === currentSlug ? 'page' : undefined}
                className={`flex min-h-[3.25rem] items-center gap-3 rounded-lg border px-4 py-3 transition-colors duration-150 ${
                  a.slug === currentSlug
                    ? 'border-brand bg-brand-100 font-semibold text-navy'
                    : 'border-line bg-white hover:border-brand/50 hover:bg-brand-100/50'
                }`}
              >
                <Pin className="h-[1.15rem] w-[1.15rem] shrink-0 text-brand-600" />
                <span className="font-display font-semibold text-navy">{a.name}</span>
                <span className="ml-auto text-[0.8rem] text-ink-muted">{a.zips[0]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-display text-[0.82rem] font-bold uppercase tracking-[0.14em] text-brand-600">
          Whole counties
        </h3>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {countyAreas.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/${a.slug}`}
                aria-current={a.slug === currentSlug ? 'page' : undefined}
                className={`flex min-h-[3.25rem] items-center gap-3 rounded-lg border px-4 py-3 transition-colors duration-150 ${
                  a.slug === currentSlug
                    ? 'border-brand bg-brand-100 font-semibold text-navy'
                    : 'border-line bg-white hover:border-brand/50 hover:bg-brand-100/50'
                }`}
              >
                <Pin className="h-[1.15rem] w-[1.15rem] shrink-0 text-brand-600" />
                <span className="font-display font-semibold text-navy">{a.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- value props */

export function ValueProps({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2">
      {valueProps.map((v, i) => {
        const Icon = iconFor[v.icon as keyof typeof iconFor];
        return (
          <Reveal key={v.title} delay={i * 50}>
            <div
              className={`flex h-full gap-4 rounded-xl p-6 ${
                onDark ? 'bg-white/[0.07] ring-1 ring-white/15' : 'bg-white shadow-card'
              }`}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${
                  onDark ? 'bg-brand-400/15 text-brand-400' : 'bg-accent-100 text-accent-600'
                }`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className={`text-fluid-lg ${onDark ? '!text-white' : ''}`}>{v.title}</h3>
                <p className={`mt-1.5 text-[1rem] leading-relaxed ${onDark ? 'text-white/70' : 'text-ink-muted'}`}>
                  {v.body}
                </p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------- process */

export function ProcessSteps() {
  return (
    <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-2">
      {processSteps.map((s, i) => (
        <Reveal key={s.n} delay={Math.min(i, 6) * 40}>
          <li className="flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy font-display text-[1.05rem] font-bold text-white">
              {s.n}
            </span>
            <div>
              <h3 className="text-fluid-lg">{s.title}</h3>
              <p className="mt-1 text-[1rem] leading-relaxed text-ink-muted">{s.body}</p>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

/* --------------------------------------------------------------- CTA bands */

export function CTABand({
  title = 'Ready for a space you are proud of?',
  lead = 'Tell us what you have in mind and we will come and look at it. Free quote, written scope, no pressure and no obligation.',
  source = 'cta-band',
  service,
  area,
}: {
  title?: string;
  lead?: string;
  source?: string;
  service?: string;
  area?: string;
}) {
  return (
    <section className="bg-navy py-16 sm:py-20">
      <div className="container-x grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="eyebrow !text-brand-400">Free quote</p>
          <h2 className="mt-3 text-fluid-3xl !text-white">{title}</h2>
          <p className="mt-4 max-w-prose text-fluid-lg text-white/75">{lead}</p>

          <ul className="mt-7 space-y-3">
            {[
              'Free, no-obligation written quote',
              'Licensed & insured — ' + site.license,
              site.warranty + ' on every job',
              'Same-day callback, Mon–Fri 8am–6pm',
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-white/85">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[#17110A]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-[1.02rem]">{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary">
              <Phone /> Call {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="btn-onDark">
              Email us
            </a>
          </div>

          <div className="mt-8 max-w-md">
            <ReviewStrip onDark />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-2xl bg-white p-6 shadow-lift sm:p-8">
            <h3 className="text-fluid-xl">Request your free quote</h3>
            <p className="mt-1.5 text-[0.98rem] text-ink-muted">
              Three quick details is all we need to get started.
            </p>
            <div className="mt-6">
              <QuoteForm variant="compact" source={source} defaultService={service ?? ''} defaultArea={area ?? ''} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- related services */

export function RelatedServices({ slugs, title = 'You might also need' }: { slugs: string[]; title?: string }) {
  const list = services.filter((s) => slugs.includes(s.slug));
  if (!list.length) return null;
  return (
    <div className="mt-12 border-t border-line pt-10">
      <h2 className="text-fluid-xl">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {list.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/${s.slug}`}
              className="group flex min-h-[3.5rem] items-center justify-between gap-3 rounded-lg border border-line bg-white px-5 py-3.5 transition-colors duration-150 hover:border-brand/50 hover:bg-brand-100/40"
            >
              <span className="font-display font-semibold text-navy">{s.navLabel}</span>
              <Arrow className="h-[1.1rem] w-[1.1rem] text-brand-600 transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ----------------------------------------------------- nearby areas module */

export function NearbyAreas({ currentSlug }: { currentSlug: string }) {
  const others = areas.filter((a) => a.slug !== currentSlug && a.kind === 'city').slice(0, 8);
  return (
    <div className="mt-12 border-t border-line pt-10">
      <h2 className="text-fluid-xl">We also serve nearby</h2>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {others.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/${a.slug}`}
              className="inline-flex min-h-[2.9rem] items-center rounded-full border border-line bg-white px-5 py-2 font-display text-[0.95rem] font-semibold text-navy transition-colors duration-150 hover:border-brand/50 hover:bg-brand-100/50"
            >
              {a.name}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/service-areas"
            className="inline-flex min-h-[2.9rem] items-center gap-2 rounded-full border border-brand/40 bg-brand-100 px-5 py-2 font-display text-[0.95rem] font-semibold text-brand-600"
          >
            See all areas <Arrow className="h-4 w-4" />
          </Link>
        </li>
      </ul>
    </div>
  );
}
