import Link from 'next/link';

export default function Breadcrumbs({ trail }: { trail: { name: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-line bg-white">
      <div className="container-x">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 py-3 text-[0.88rem]">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="font-medium text-ink-muted">{c.name}</span>
                ) : (
                  <>
                    <Link href={c.href} className="rounded text-brand-600 underline decoration-1 underline-offset-4 hover:text-navy">
                      {c.name}
                    </Link>
                    <span aria-hidden className="text-ink-muted/50">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
