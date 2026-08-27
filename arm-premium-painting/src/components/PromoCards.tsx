import Link from 'next/link';
import Reveal from './Reveal';
import { Arrow, Check, Clock, Phone } from './Icons';
import { promoEnds, type Promotion } from '@/data/promotions';
import { site } from '@/data/site';

export function PromoCard({ promo, index = 0 }: { promo: Promotion; index?: number }) {
  const ends = promoEnds(promo);
  return (
    <Reveal delay={index * 60}>
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
        <div className="flex items-center gap-3 border-b border-line bg-accent-100 px-6 py-3">
          <span className="rounded bg-accent px-2.5 py-1 font-display text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#17110A]">
            {promo.badge}
          </span>
          {ends ? (
            <span className="inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-accent-600">
              <Clock className="h-[0.95rem] w-[0.95rem]" />
              Until {ends}
            </span>
          ) : (
            <span className="text-[0.85rem] font-medium text-accent-600">Ongoing</span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="text-fluid-xl">{promo.title}</h3>
          <p className="mt-3 text-fluid-base leading-relaxed text-ink-muted">{promo.body}</p>

          <div className="mt-5 rounded-lg bg-cream p-4">
            <p className="font-display text-[0.8rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
              The details
            </p>
            <ul className="mt-2.5 space-y-2">
              {promo.terms.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink-muted">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-600" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact-us" className="btn-primary flex-1">
              {promo.ctaLabel}
              <Arrow />
            </Link>
            {promo.service && (
              <Link href={`/${promo.service}`} className="btn-ghost flex-1">
                Read about the work
              </Link>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/**
 * Shown when nothing is running. An empty promotions page should still be
 * worth landing on — the honest answer is that the pricing is the same either
 * way, which is a better message than a page saying "no offers".
 */
export function NoPromotions() {
  return (
    <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-line bg-white p-8 text-center shadow-card">
      <h2 className="text-fluid-xl">Nothing running at the moment</h2>
      <p className="mx-auto mt-3 max-w-prose text-fluid-base text-ink-muted">
        We do not run permanent discounts. We would rather quote the job honestly the
        first time than mark a price up so we can take something off it. What you get
        as standard does not change: a free written quote, a licensed and insured crew,
        and a {site.warranty.toLowerCase()} behind the work.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={site.phoneHref} className="btn-phone">
          <Phone /> Call {site.phone}
        </a>
        <Link href="/contact-us" className="btn-primary">
          Get a free quote <Arrow />
        </Link>
      </div>
    </div>
  );
}
