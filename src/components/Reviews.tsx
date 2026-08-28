import { reviews, reviewStats } from '@/data/reviews';
import { Star, GoogleG } from './Icons';
import Reveal from './Reveal';

export function ReviewStrip({ onDark = false }: { onDark?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl px-5 py-3.5 ${
        onDark ? 'bg-white/10 ring-1 ring-white/20' : 'bg-white shadow-card'
      }`}
    >
      <GoogleG className="h-6 w-6" />
      <span className="flex items-center gap-0.5 text-accent" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-[1.15rem] w-[1.15rem]" />
        ))}
      </span>
      <span className={`font-display font-bold ${onDark ? 'text-white' : 'text-navy'}`}>
        {reviewStats.rating.toFixed(1)}
      </span>
      <span className={onDark ? 'text-white/75' : 'text-ink-muted'}>
        from {reviewStats.count} Google reviews
      </span>
    </div>
  );
}

export default function Reviews({ limit = 3 }: { limit?: number }) {
  const shown = reviews.slice(0, limit);
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {shown.map((r, i) => (
        <Reveal key={r.name} delay={i * 60}>
          <figure className="card flex h-full flex-col p-6">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-0.5 text-accent" aria-hidden>
                {Array.from({ length: r.stars }).map((_, k) => (
                  <Star key={k} className="h-[1.05rem] w-[1.05rem]" />
                ))}
              </span>
              <span className="sr-only">{r.stars} out of 5 stars</span>
              <GoogleG className="ml-auto h-5 w-5" />
            </div>
            <blockquote className="mt-3.5 flex-1 text-[1.02rem] leading-relaxed text-ink">
              “{r.body}”
            </blockquote>
            <figcaption className="mt-5 border-t border-line pt-4">
              <span className="block font-display font-semibold text-navy">{r.name}</span>
              <span className="block text-[0.88rem] text-ink-muted">
                {r.service ? `${r.service} · ` : ''}
                {r.when}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
