import Link from 'next/link';

export interface Crumb {
  label: string;
  href: string;
}

export function Breadcrumbs({ trail = [], current }: { trail?: Crumb[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="py-4 text-[13px]">
      <ol className="flex flex-wrap gap-2">
        {[{ label: 'Home', href: '/' }, ...trail].map(({ label, href }) => (
          <li key={href} className="flex gap-2 text-muted">
            <Link href={href} className="hover:text-ink">
              {label}
            </Link>
            <span aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page" className="line-clamp-1">
          {current}
        </li>
      </ol>
    </nav>
  );
}

export function PageHeader({ title, trail }: { title: string; trail?: Crumb[] }) {
  return (
    <div className="mb-8 bg-cream">
      <div className="shell pb-8">
        <Breadcrumbs trail={trail} current={title} />
        <h1 className="text-center text-3xl font-semibold">{title}</h1>
      </div>
    </div>
  );
}
