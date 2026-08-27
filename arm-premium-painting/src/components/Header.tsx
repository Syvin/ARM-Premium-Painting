'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import TextSize from './TextSize';
import { Phone, Chevron, Menu, Close, Shield } from './Icons';
import { primaryNav } from '@/lib/nav';
import { site } from '@/data/site';

export default function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Close everything on navigation.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSub(null);
  }, [pathname]);

  // Escape closes; click outside closes. Both expected behaviours — their absence
  // is the kind of thing nobody praises and everybody notices.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to main content
      </a>

      {/* Utility strip — credentials and hours, above the fold on every page */}
      <div className="bg-navy text-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
          <p className="flex items-center gap-2 text-[0.78rem] font-medium text-white/85 sm:text-[0.82rem]">
            <Shield className="h-4 w-4 shrink-0 text-brand-400" />
            <span>
              Licensed &amp; insured · {site.license}
              <span className="hidden sm:inline"> · {site.warranty}</span>
            </span>
          </p>
          <div className="flex items-center gap-4">
            <p className="hidden text-[0.82rem] text-white/70 md:block">{site.hours}</p>
            <TextSize />
          </div>
        </div>
      </div>

      <header
        className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85"
        ref={navRef}
      >
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <Logo priority />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0">
              {primaryNav.map((item) => {
                const children = 'children' in item ? item.children : undefined;
                const open = openMenu === item.href;
                return (
                  <li key={item.href} className="relative">
                    {children ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setOpenMenu(open ? null : item.href)}
                          aria-expanded={open}
                          aria-haspopup="true"
                          className={`flex min-h-[2.9rem] items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 font-display text-[0.95rem] font-semibold transition-colors duration-150 ${
                            isActive(item.href) ? 'text-brand-600' : 'text-navy hover:text-brand-600'
                          }`}
                        >
                          {item.label}
                          <Chevron
                            className={`h-4 w-4 transition-transform duration-200 ease-out-strong ${open ? 'rotate-180' : ''}`}
                          />
                        </button>
                        {open && (
                          <div
                            className="absolute left-0 top-full z-50 mt-1 w-[30rem] origin-top-left rounded-xl border border-line bg-white p-2.5 shadow-lift"
                            style={{ animation: 'dropIn 170ms cubic-bezier(0.23,1,0.32,1) both' }}
                          >
                            <ul className="grid grid-cols-2 gap-1">
                              {children.map((c) => (
                                <li key={c.href}>
                                  <Link
                                    href={c.href}
                                    className="block rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-brand-100"
                                  >
                                    <span className="block font-display text-[0.95rem] font-semibold text-navy">
                                      {c.label}
                                    </span>
                                    <span className="mt-0.5 line-clamp-1 block text-[0.8rem] text-ink-muted">
                                      {c.note}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link
                              href={item.href}
                              className="mt-1.5 block rounded-lg bg-navy/5 px-3 py-2.5 text-center font-display text-[0.9rem] font-semibold text-navy transition-colors duration-150 hover:bg-navy/10"
                            >
                              View all {item.label.toLowerCase()}
                            </Link>
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? 'page' : undefined}
                        className={`flex min-h-[2.9rem] items-center whitespace-nowrap rounded-lg px-2.5 py-2 font-display text-[0.95rem] font-semibold transition-colors duration-150 ${
                          isActive(item.href) ? 'text-brand-600' : 'text-navy hover:text-brand-600'
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a href={site.phoneHref} className="btn-phone hidden !px-5 !py-3 !text-[0.95rem] sm:inline-flex">
              <Phone className="h-[1.05rem] w-[1.05rem]" />
              <span className="whitespace-nowrap">{site.phone}</span>
            </a>
            <Link href="/contact-us" className="btn-primary hidden !px-5 !py-3 !text-[0.95rem] lg:inline-flex">
              <span className="whitespace-nowrap">Get a free quote</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-navy/20 text-navy transition-colors duration-150 hover:border-navy/40 xl:hidden"
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile panel */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] xl:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-navy/50"
            style={{ animation: 'fadeIn 180ms ease-out both' }}
          />
          <div
            className="absolute inset-y-0 right-0 flex w-full max-w-[26rem] flex-col bg-cream shadow-lift"
            style={{ animation: 'slideIn 240ms cubic-bezier(0.32,0.72,0,1) both' }}
          >
            <div className="flex items-center justify-between border-b border-line bg-white px-5 py-3">
              <Logo className="h-10 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-navy/20 text-navy"
              >
                <Close />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
              <ul className="space-y-1.5">
                {primaryNav.map((item) => {
                  const children = 'children' in item ? item.children : undefined;
                  const open = mobileSub === item.href;
                  return (
                    <li key={item.href}>
                      {children ? (
                        <>
                          <div className="flex items-stretch gap-1.5">
                            <Link
                              href={item.href}
                              className="flex min-h-[3.25rem] flex-1 items-center rounded-lg bg-white px-4 font-display text-fluid-base font-semibold text-navy shadow-card"
                            >
                              {item.label}
                            </Link>
                            <button
                              type="button"
                              onClick={() => setMobileSub(open ? null : item.href)}
                              aria-expanded={open}
                              aria-label={`${open ? 'Hide' : 'Show'} ${item.label}`}
                              className="flex min-h-[3.25rem] w-14 items-center justify-center rounded-lg bg-white text-navy shadow-card"
                            >
                              <Chevron
                                className={`h-5 w-5 transition-transform duration-200 ease-out-strong ${open ? 'rotate-180' : ''}`}
                              />
                            </button>
                          </div>
                          {open && (
                            <ul className="mt-1.5 space-y-1 border-l-2 border-brand-400 pl-3">
                              {children.map((c) => (
                                <li key={c.href}>
                                  <Link
                                    href={c.href}
                                    className="flex min-h-[3rem] items-center rounded-lg px-4 text-fluid-base text-ink hover:bg-white"
                                  >
                                    {c.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          className="flex min-h-[3.25rem] items-center rounded-lg bg-white px-4 font-display text-fluid-base font-semibold text-navy shadow-card"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-2.5 border-t border-line bg-white px-4 py-4">
              <a href={site.phoneHref} className="btn-phone w-full">
                <Phone /> Call {site.phone}
              </a>
              <Link href="/contact-us" className="btn-primary w-full">
                Get a free quote
              </Link>
              <p className="pt-1 text-center text-[0.8rem] text-ink-muted">{site.hours}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
