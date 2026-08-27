'use client';

import { useState } from 'react';

const badges = [
  { src: 'https://armpremiumpainting.com/wp-content/uploads/2025/05/PCA-Accredited-Contractor-Logo-RGB.webp', alt: 'PCA Accredited Contractor', short: 'PCA' },
  { src: 'https://armpremiumpainting.com/wp-content/uploads/2025/05/google-guarantee-badge.webp', alt: 'Google Guaranteed', short: 'Google Guaranteed' },
  { src: 'https://armpremiumpainting.com/wp-content/uploads/2025/05/angi-certified-badge-copy.webp', alt: 'Angi Certified painting contractor', short: 'Angi Certified' },
  { src: 'https://armpremiumpainting.com/wp-content/uploads/2025/07/Neighborhood-Faves-2023.jpg', alt: 'Nextdoor Neighborhood Faves 2023 winner', short: 'Nextdoor Faves 2023' },
];

export default function Badges() {
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  return (
    <ul className="flex flex-wrap items-center gap-3">
      {badges.map((b) =>
        broken[b.src] ? (
          <li
            key={b.src}
            className="rounded border border-white/25 px-2.5 py-1.5 text-center font-display text-[0.66rem] font-bold uppercase leading-tight tracking-wider text-white/70"
          >
            {b.short}
          </li>
        ) : (
          <li key={b.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={b.src}
              alt={b.alt}
              width={56}
              height={56}
              loading="lazy"
              decoding="async"
              onError={() => setBroken((s) => ({ ...s, [b.src]: true }))}
              className="h-14 w-14 rounded bg-white/95 object-contain p-1"
            />
          </li>
        ),
      )}
    </ul>
  );
}
