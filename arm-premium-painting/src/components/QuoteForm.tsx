'use client';

import { useState } from 'react';
import { services } from '@/data/services';
import { site } from '@/data/site';
import { Phone, Check, Arrow } from './Icons';

type Variant = 'compact' | 'full';

const inputBase =
  'w-full rounded-lg border-2 border-line bg-white px-4 py-3.5 text-fluid-base text-ink ' +
  'min-h-[3.25rem] placeholder:text-ink-muted/60 transition-colors duration-150 ' +
  'focus:border-brand focus:outline-none';

export default function QuoteForm({
  variant = 'compact',
  source = 'website',
  defaultService = '',
  defaultArea = '',
  onDark = false,
}: {
  variant?: Variant;
  source?: string;
  defaultService?: string;
  defaultArea?: string;
  onDark?: boolean;
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const labelCls = `mb-1.5 block font-display text-[0.92rem] font-semibold ${
    onDark ? 'text-white' : 'text-navy'
  }`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    setErrors({});

    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, source }),
      });
      const data = await res.json();
      if (!data.ok) {
        setErrors(data.errors ?? { form: 'Something went wrong. Please call us instead.' });
        setState('idle');
        return;
      }
      setState('done');
    } catch {
      setErrors({ form: 'We could not send that. Please call us on ' + site.phone + '.' });
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div
        role="status"
        className={`rounded-xl p-7 text-center ${onDark ? 'bg-white/10 ring-1 ring-white/20' : 'bg-white shadow-card'}`}
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-[#17110A]">
          <Check className="h-7 w-7" />
        </div>
        <h3 className={`text-fluid-xl ${onDark ? '!text-white' : ''}`}>Thank you — we have got it.</h3>
        <p className={`mx-auto mt-2.5 max-w-md text-fluid-base ${onDark ? 'text-white/80' : 'text-ink-muted'}`}>
          Cris or a member of the team will call you back, usually the same working day.
          Our hours are {site.hours.replace('Monday – Friday, ', 'Mon–Fri ')}.
        </p>
        <a href={site.phoneHref} className="btn-primary mt-5">
          <Phone /> Or call us now on {site.phone}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* Honeypot */}
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={variant === 'full' ? 'grid gap-4 sm:grid-cols-2' : 'space-y-4'}>
        <div>
          <label htmlFor="qf-name" className={labelCls}>
            Your name <span className="text-accent-600">*</span>
          </label>
          <input
            id="qf-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'qf-name-err' : undefined}
            className={`${inputBase} ${errors.name ? 'border-red-600' : ''}`}
          />
          {errors.name && (
            <p id="qf-name-err" className="mt-1.5 text-[0.9rem] font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="qf-phone" className={labelCls}>
            Phone number <span className="text-accent-600">*</span>
          </label>
          <input
            id="qf-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="(240) 555-0123"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'qf-phone-err' : undefined}
            className={`${inputBase} ${errors.phone ? 'border-red-600' : ''}`}
          />
          {errors.phone && (
            <p id="qf-phone-err" className="mt-1.5 text-[0.9rem] font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        {variant === 'full' && (
          <div>
            <label htmlFor="qf-email" className={labelCls}>
              Email <span className={onDark ? 'text-white/50' : 'text-ink-muted'}>(optional)</span>
            </label>
            <input
              id="qf-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              className={`${inputBase} ${errors.email ? 'border-red-600' : ''}`}
            />
            {errors.email && (
              <p className="mt-1.5 text-[0.9rem] font-medium text-red-700">{errors.email}</p>
            )}
          </div>
        )}

        <div>
          <label htmlFor="qf-service" className={labelCls}>
            What do you need?
          </label>
          <select
            id="qf-service"
            name="service"
            defaultValue={defaultService}
            className={`${inputBase} appearance-none truncate bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-11`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B2430' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug} value={s.ghlValue}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {variant === 'full' && (
        <div>
          <label htmlFor="qf-message" className={labelCls}>
            Tell us about the project{' '}
            <span className={onDark ? 'text-white/50' : 'text-ink-muted'}>(optional)</span>
          </label>
          <textarea
            id="qf-message"
            name="message"
            rows={5}
            placeholder="Rooms, rough square footage, colours you have in mind, when you would like it done — anything helps."
            className={`${inputBase} min-h-[8rem] resize-y`}
          />
        </div>
      )}

      <input type="hidden" name="area" value={defaultArea} />

      {errors.form && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 font-medium text-red-800">
          {errors.form}
        </p>
      )}

      <button type="submit" disabled={state === 'sending'} className="btn-primary w-full disabled:opacity-70">
        {state === 'sending' ? 'Sending…' : 'Get my free quote'}
        {state !== 'sending' && <Arrow />}
      </button>

      <p className={`text-center text-[0.86rem] ${onDark ? 'text-white/70' : 'text-ink-muted'}`}>
        No obligation, no pressure. We usually call back the same working day.
        <br className="hidden sm:block" /> Prefer to talk now?{' '}
        <a
          href={site.phoneHref}
          className={onDark ? 'font-semibold text-brand-400 underline underline-offset-4' : 'link-underline'}
        >
          Call {site.phone}
        </a>
      </p>
    </form>
  );
}
