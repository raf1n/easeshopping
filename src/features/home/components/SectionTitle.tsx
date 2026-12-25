import Link from 'next/link';
import { HIGHLIGHTS, type Highlight } from '@/features/products/productFilters';

export function SectionTitle({ highlight }: { highlight: Highlight }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 className="display text-3xl">{HIGHLIGHTS[highlight]}</h2>
      <Link
        href={`/products?highlight=${highlight}`}
        aria-label={`See all: ${HIGHLIGHTS[highlight]}`}
        className="shrink-0 font-medium text-muted hover:text-ink hover:underline"
      >
        See all
      </Link>
    </div>
  );
}
