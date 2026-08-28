'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Close, Arrow } from './Icons';
import type { Promotion } from '@/data/promotions';

/**
 * A single line above the header when a promotion is running.
 *
 * Dismissal is keyed to the promo's slug, so hiding this one does not hide the
 * next one. No animation: a bar people see on every page visit should appear
 * and disappear instantly, not perform.
 */
export default function PromoBar({ promo }: { promo: Promotion }) {
  const key = `arm-promo-dismissed:${promo.slug}`;
  // Start hidden and reveal after the storage check, so a dismissed bar never
  // flashes on screen before it disappears.
  const [state, setState] = useState<'checking' | 'shown' | 'hidden'>('checking');

  useEffect(() => {
    try {
      setState(window.localStorage.getItem(key) === '1' ? 'hidden' : 'shown');
    } catch {
      setState('shown');
    }
  }, [key]);

  if (state !== 'shown') return null;

  return (
    <div className="relative bg-accent text-[#17110A]">
      <div className="container-x flex items-center justify-center gap-3 py-2 pr-10 text-center">
        <p className="text-[0.9rem] font-medium leading-snug">
          <span className="mr-2 hidden rounded bg-[#17110A]/10 px-2 py-0.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.1em] sm:inline">
            {promo.badge}
          </span>
          {promo.title}{' '}
          <Link
            href="/promotions"
            className="inline-flex items-center gap-1 font-semibold underline decoration-2 underline-offset-2"
          >
            See details
            <Arrow className="h-[0.9rem] w-[0.9rem]" />
          </Link>
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          setState('hidden');
          try {
            window.localStorage.setItem(key, '1');
          } catch {
            /* storage unavailable — it will simply reappear next visit */
          }
        }}
        aria-label="Dismiss this announcement"
        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-[#17110A]/70 transition-colors duration-150 hover:bg-[#17110A]/10 hover:text-[#17110A]"
      >
        <Close className="h-5 w-5" />
      </button>
    </div>
  );
}
