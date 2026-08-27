import { Chevron } from './Icons';

/**
 * Native <details> rather than a JS accordion: it is keyboard accessible and
 * screen-reader correct with no work, it is findable with browser find-in-page,
 * and it works before hydration. All three matter more here than a custom
 * animation would.
 */
export default function FAQ({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <div className="mt-9 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-display text-fluid-lg font-semibold text-navy transition-colors duration-150 hover:bg-brand-100/40 sm:px-7">
            <span>{f.q}</span>
            <Chevron className="h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200 ease-out-strong group-open:rotate-180" />
          </summary>
          <div className="px-5 pb-6 sm:px-7">
            <p className="max-w-prose text-fluid-base text-ink-muted">{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
