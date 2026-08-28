'use client';

import { useEffect, useState } from 'react';

const STEPS = [
  { id: 'base', label: 'A', scale: 1, title: 'Normal text size' },
  { id: 'large', label: 'A', scale: 1.14, title: 'Larger text' },
  { id: 'xl', label: 'A', scale: 1.28, title: 'Largest text' },
] as const;

const KEY = 'arm-type-scale';

/**
 * Reader-controlled type size. A large share of repaint customers are 50+;
 * giving them a one-tap way to enlarge the whole page beats hoping they know
 * about browser zoom.
 */
export default function TextSize() {
  const [i, setI] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(KEY));
      if (Number.isFinite(saved) && saved >= 0 && saved < STEPS.length) setI(saved);
    } catch {
      /* storage unavailable — stay at default */
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--type-scale', String(STEPS[i].scale));
    try {
      window.localStorage.setItem(KEY, String(i));
    } catch {
      /* ignore */
    }
  }, [i]);

  return (
    <div className="flex items-center gap-1.5" role="group" aria-label="Text size">
      <span className="hidden text-[0.78rem] font-medium text-white/70 lg:inline">Text size</span>
      {STEPS.map((s, idx) => (
        <button
          key={s.id}
          type="button"
          onClick={() => setI(idx)}
          aria-pressed={i === idx}
          title={s.title}
          className={[
            'flex h-11 w-11 items-center justify-center rounded-md font-display font-bold leading-none',
            'transition-colors duration-150',
            idx === 0 ? 'text-[0.8rem]' : idx === 1 ? 'text-[0.95rem]' : 'text-[1.1rem]',
            i === idx
              ? 'bg-brand-400 text-navy'
              : 'bg-white/10 text-white hover:bg-white/20',
          ].join(' ')}
        >
          {s.label}
          <span className="sr-only">{s.title}</span>
        </button>
      ))}
    </div>
  );
}
