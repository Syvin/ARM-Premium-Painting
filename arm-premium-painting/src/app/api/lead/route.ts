import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * GoHighLevel custom-field IDs, read from the live ARM Premium Painting
 * location (KbVxA0r69r6gSI8E6hTj) on 24 Aug 2026. The inbound-webhook workflow
 * maps these straight onto the contact — see GHL-SETUP.md.
 */
const GHL_FIELDS = {
  service: 'pEh6hgWwSs7LGrR0Je5p',      // "What service do you need?"        SINGLE_OPTIONS
  projectDetails: 'OwUG85pRFGE37eVyHTp7', // "Tell us about your project"      LARGE_TEXT
  heardAboutUs: 'QYfPIW6X6kkStKOxuDkz',  // "How did you hear about us?"       SINGLE_OPTIONS
  houseAddress: 'xoV4ZO0Af1XiFxKlc3k9',  // "House Address"                    TEXT
  leadDetails: 'fBIPwWC4LdxE4Fi7nbyK',   // "Lead Details"                     LARGE_TEXT
} as const;

type Payload = Record<string, unknown>;

const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const digits = (v: string) => v.replace(/\D/g, '');

/** US 10-digit → E.164, which is what GHL stores. */
function toE164(raw: string): string {
  const d = digits(raw);
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith('1')) return `+${d}`;
  return raw;
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot — real people never fill this in.
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const service = clean(body.service, 120);
  const area = clean(body.area, 120);
  const message = clean(body.message, 4000);
  const source = clean(body.source, 200) || 'website';

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = 'Please tell us your name.';
  if (digits(phone).length < 10) errors.phone = 'Please enter a 10-digit phone number.';
  if (email && !isEmail(email)) errors.email = 'That email address does not look right.';
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const [firstName, ...rest] = name.split(/\s+/);
  const lastName = rest.join(' ');

  const leadDetails = [
    `Submitted from: ${source}`,
    area ? `Page area: ${area}` : null,
    service ? `Service requested: ${service}` : null,
    message ? `Message: ${message}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const lead = {
    // Standard contact fields — map these directly in the workflow
    firstName,
    lastName,
    name,
    phone: toE164(phone),
    email,
    source: 'Website',

    // Convenience copies for anyone reading the raw webhook payload
    service,
    area,
    message,
    submittedFrom: source,
    submittedAt: new Date().toISOString(),
    tags: ['website-lead', service ? `service: ${service}` : 'service: unspecified'],

    // Keyed by GHL custom-field id so the workflow mapping is unambiguous
    customField: {
      [GHL_FIELDS.service]: service,
      [GHL_FIELDS.projectDetails]: message,
      [GHL_FIELDS.heardAboutUs]: 'Website',
      [GHL_FIELDS.houseAddress]: area,
      [GHL_FIELDS.leadDetails]: leadDetails,
    },
  };

  const webhook = process.env.GHL_WEBHOOK_URL;

  if (!webhook) {
    // Not wired yet — log it so nothing is silently lost, and still thank the
    // visitor rather than showing them an error they cannot act on.
    console.warn('[lead] GHL_WEBHOOK_URL is not set. Lead captured in logs only:', lead);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error('[lead] Delivery failed:', err, lead);
    // The visitor did their part. Never show a failure that makes them retype.
    return NextResponse.json({ ok: true, delivered: false });
  }
}
