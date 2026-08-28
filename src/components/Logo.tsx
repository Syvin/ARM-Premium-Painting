'use client';

import Link from 'next/link';
import { useState } from 'react';

/**
 * The wordmark is still served from the existing WordPress media library so the
 * revamp shows the real brand mark immediately. Move these files into /public
 * before launch (see HANDOFF.md) — until then, if the asset ever fails to load
 * we fall back to a typographic wordmark rather than a broken image.
 */
const SRC = {
  blue: 'https://armpremiumpainting.com/wp-content/uploads/2026/08/arm-premium-painting-logo-blue.webp',
  white: 'https://armpremiumpainting.com/wp-content/uploads/2026/08/arm-premium-painting-logo-white.webp',
};

export default function Logo({
  variant = 'blue',
  className = 'h-11 w-auto sm:h-12',
  priority = false,
}: {
  variant?: 'blue' | 'white';
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const dark = variant === 'white';

  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center rounded-md"
      aria-label="ARM Premium Painting — home"
    >
      {failed ? (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[1.65rem] font-bold tracking-tight ${dark ? 'text-white' : 'text-brand-600'}`}
          >
            ARM
          </span>
          <span
            className={`font-display text-[0.62rem] font-bold uppercase tracking-[0.22em] ${
              dark ? 'text-white/75' : 'text-navy'
            }`}
          >
            Premium Painting
          </span>
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={SRC[variant]}
          alt="ARM Premium Painting"
          width={564}
          height={184}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
          className={className}
        />
      )}
    </Link>
  );
}
