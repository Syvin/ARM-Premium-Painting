import Reveal from './Reveal';

export function Section({
  children,
  tone = 'cream',
  id,
  className = '',
}: {
  children: React.ReactNode;
  tone?: 'cream' | 'white' | 'navy' | 'tint';
  id?: string;
  className?: string;
}) {
  const tones = {
    cream: 'bg-cream text-ink',
    white: 'bg-white text-ink',
    tint: 'bg-brand-100/45 text-ink',
    navy: 'bg-navy text-white/85',
  } as const;
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-20 lg:py-24 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = 'left',
  onDark = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
  onDark?: boolean;
}) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className={`eyebrow ${onDark ? '!text-brand-400' : ''}`}>{eyebrow}</p>
      )}
      <h2 className={`mt-3 text-fluid-3xl ${onDark ? '!text-white' : ''}`}>{title}</h2>
      {lead && (
        <p
          className={`mt-4 text-fluid-lg ${align === 'center' ? 'mx-auto' : ''} ${
            onDark ? 'text-white/75' : 'text-ink-muted'
          }`}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
