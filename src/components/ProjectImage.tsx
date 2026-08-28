'use client';

import { useState } from 'react';
import { Roller } from './Icons';

/**
 * Renders a real project photo when one exists, and a deliberate, branded
 * placeholder when it does not — so an unfinished photo library reads as
 * "shot pending" rather than as a broken page. Drop files into
 * /public/projects/ and pass `src` to swap one in.
 */
export default function ProjectImage({
  src,
  alt,
  shot,
  ratio = '4/3',
  className = '',
  priority = false,
}: {
  src?: string;
  alt: string;
  shot?: string;
  ratio?: '4/3' | '3/2' | '16/9' | '1/1' | '3/4';
  className?: string;
  priority?: boolean;
}) {
  const ratioCls = {
    '4/3': 'aspect-[4/3]',
    '3/2': 'aspect-[3/2]',
    '16/9': 'aspect-[16/9]',
    '1/1': 'aspect-square',
    '3/4': 'aspect-[3/4]',
  }[ratio];

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onError={() => setFailed(true)}
        className={`${ratioCls} w-full rounded-xl object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${shot ?? alt}`}
      className={`${ratioCls} relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-line bg-gradient-to-br from-navy via-navy-600 to-brand-600 p-6 text-center ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(255,255,255,.9) 0 1px, transparent 1px 26px), repeating-linear-gradient(-115deg, rgba(255,255,255,.55) 0 1px, transparent 1px 42px)',
        }}
      />
      <Roller className="relative h-9 w-9 text-brand-400" />
      <p className="relative mt-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.16em] text-brand-400">
        Project photo
      </p>
      {shot && <p className="relative mt-1.5 max-w-[22rem] text-[0.92rem] leading-snug text-white/80">{shot}</p>}
    </div>
  );
}
