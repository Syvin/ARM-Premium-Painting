import Link from 'next/link';
import Logo from './Logo';
import Badges from './Badges';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { cityAreas, countyAreas } from '@/data/areas';
import { Phone, Mail, Pin, Clock, Shield } from './Icons';

export default function Footer() {
  return (
    <footer className="mt-24 bg-navy text-white/80">
      <div className="paint-edge h-8 w-full bg-accent" aria-hidden />

      <div className="container-x grid gap-10 py-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo variant="white" className="h-12 w-auto" />
          <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed">
            Delivering premium painting and remodeling with care, precision and integrity.
            Proudly serving Upper Marlboro and Southern Maryland with trusted local expertise.
          </p>

          <ul className="mt-6 space-y-3 text-[0.98rem]">
            <li>
              <a href={site.phoneHref} className="inline-flex min-h-[2.75rem] items-center gap-3 rounded-md font-semibold text-white transition-colors duration-150 hover:text-brand-400">
                <Phone className="h-5 w-5 text-brand-400" />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-[2.75rem] items-center gap-3 rounded-md transition-colors duration-150 hover:text-brand-400">
                <Mail className="h-5 w-5 shrink-0 text-brand-400" />
                <span className="break-all">{site.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-3 py-1">
              <Pin className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
              <span>{site.city}, {site.state} {site.zip}</span>
            </li>
            <li className="flex items-start gap-3 py-1">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
              <span>{site.hours}</span>
            </li>
            <li className="flex items-start gap-3 py-1">
              <Shield className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
              <span>Licensed &amp; insured — {site.license}</span>
            </li>
          </ul>
        </div>

        <nav aria-label="Services" className="lg:col-span-3">
          <p className="font-display text-[0.82rem] font-bold uppercase tracking-[0.14em] text-accent">Services</p>
          <ul className="mt-3 text-[0.98rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="inline-flex min-h-[2.75rem] items-center rounded-md transition-colors duration-150 hover:text-brand-400">
                  {s.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Areas we serve" className="lg:col-span-3">
          <p className="font-display text-[0.82rem] font-bold uppercase tracking-[0.14em] text-accent">Areas we serve</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 text-[0.98rem] lg:grid-cols-1">
            {cityAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`} className="inline-flex min-h-[2.75rem] items-center rounded-md transition-colors duration-150 hover:text-brand-400">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-2 border-t border-white/15 pt-2 text-[0.98rem]">
            {countyAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`} className="inline-flex min-h-[2.75rem] items-center rounded-md transition-colors duration-150 hover:text-brand-400">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <p className="font-display text-[0.82rem] font-bold uppercase tracking-[0.14em] text-accent">Company</p>
          <ul className="mt-3 text-[0.98rem]">
            {[
              ['/about', 'About us'],
              ['/promotions', 'Offers'],
              ['/news-updates', 'News & updates'],
              ['/our-process', 'Our process'],
              ['/warranty', 'Warranty'],
              ['/reviews', 'Reviews'],
              ['/gallery', 'Our work'],
              ['/our-services', 'All services'],
              ['/service-areas', 'All areas'],
              ['/contact-us', 'Get a free quote'],
              ['/privacy-policy', 'Privacy policy'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-[2.75rem] items-center rounded-md transition-colors duration-150 hover:text-brand-400">
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <Badges />
          </div>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-[0.86rem] text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.license} · Upper Marlboro, Maryland</p>
        </div>
      </div>
    </footer>
  );
}
