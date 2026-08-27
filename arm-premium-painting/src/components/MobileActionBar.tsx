'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';
import { Phone, Brush } from './Icons';

/**
 * Always-reachable call and quote actions on small screens. The original site
 * pushed the phone number into a hero button that clipped mid-number; this keeps
 * it thumb-reachable on every page and never truncates.
 */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === '/contact-us') return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(11,39,64,0.10)] backdrop-blur xl:hidden">
      <div className="grid grid-cols-2 gap-2.5 px-4 py-2.5">
        <a href={site.phoneHref} className="btn-phone !py-3 !text-[0.95rem]">
          <Phone className="h-[1.1rem] w-[1.1rem]" />
          <span className="whitespace-nowrap">Call now</span>
        </a>
        <Link href="/contact-us" className="btn-primary !py-3 !text-[0.95rem]">
          <Brush className="h-[1.1rem] w-[1.1rem]" />
          <span className="whitespace-nowrap">Free quote</span>
        </Link>
      </div>
    </div>
  );
}
