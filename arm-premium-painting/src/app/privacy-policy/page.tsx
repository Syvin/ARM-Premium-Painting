import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section } from '@/components/Section';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy | ARM Premium Painting',
  description: 'How ARM Premium Painting collects, uses and protects the information you share with us.',
  alternates: { canonical: '/privacy-policy' },
  robots: { index: true, follow: true },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Privacy policy', href: '/privacy-policy' },
];

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs trail={trail} />
      <Section tone="cream">
        <div className="max-w-prose">
          <h1 className="text-fluid-3xl">Privacy policy</h1>
          <p className="mt-3 text-[0.92rem] text-ink-muted">Last updated: August 2026</p>

          <div className="prose-body mt-8 space-y-6">
            <section>
              <h2 className="text-fluid-xl">What we collect</h2>
              <p>
                When you request a quote we collect the details you give us — your name, phone number,
                email address, project address and anything you tell us about the work. We collect
                nothing else, and we do not ask for payment details through this website.
              </p>
            </section>

            <section>
              <h2 className="text-fluid-xl">How we use it</h2>
              <p>
                We use your details to contact you about your enquiry, arrange a walkthrough, prepare a
                quote and carry out work if you go ahead. If you have separately consented to marketing
                messages, we may send occasional seasonal tips and offers — and you can stop those at any
                time by replying STOP or telling us.
              </p>
            </section>

            <section>
              <h2 className="text-fluid-xl">Who we share it with</h2>
              <p>
                We do not sell your information. We share it only with the service providers who help us
                run the business — for example, our customer-management system and email provider — and
                only so they can perform that service for us.
              </p>
            </section>

            <section>
              <h2 className="text-fluid-xl">Text messages</h2>
              <p>
                If you consent to text messages, message frequency varies and message and data rates may
                apply. Reply STOP to opt out or HELP for assistance. Consent to marketing messages is not
                a condition of any purchase.
              </p>
            </section>

            <section>
              <h2 className="text-fluid-xl">Your choices</h2>
              <p>
                You can ask us at any time what information we hold about you, ask us to correct it, or
                ask us to delete it. Contact us on {site.phone} or at {site.email} and we will action it.
              </p>
            </section>

            <section>
              <h2 className="text-fluid-xl">Contact</h2>
              <p>
                {site.name}, {site.city}, {site.state} {site.zip}.<br />
                Phone {site.phone} · Email {site.email}
              </p>
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}
