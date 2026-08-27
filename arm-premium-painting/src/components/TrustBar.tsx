import { credentials } from '@/data/site';
import { Check } from './Icons';

export default function TrustBar({ tone = 'white' }: { tone?: 'white' | 'navy' }) {
  const dark = tone === 'navy';
  return (
    <div className={dark ? 'bg-navy-600' : 'border-y border-line bg-white'}>
      <div className="container-x py-5">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {credentials.map((c) => (
            <li key={c.label} className="flex items-start gap-2.5">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  dark ? 'bg-brand-400/20 text-brand-400' : 'bg-accent-100 text-accent-600'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>
                <span className={`block font-display text-[0.92rem] font-bold leading-tight ${dark ? 'text-white' : 'text-navy'}`}>
                  {c.label}
                </span>
                <span className={`block text-[0.82rem] leading-snug ${dark ? 'text-white/65' : 'text-ink-muted'}`}>
                  {c.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
