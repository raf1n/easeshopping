'use client';

import { FiChevronDown, FiSliders } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { PAGE_SIZE } from '@/lib/config';
import { countProducts } from '@/lib/format';
import type { Page, Product } from '@/types/api';
import { HIGHLIGHTS, SORTS, type ProductFilters, type Sort } from '../productFilters';
import { FilterPanel } from './FilterPanel';
import { ProductGrid } from './ProductGrid';

interface ProductBrowserProps {
  request: { data?: Page<Product>; error?: unknown; isFetching: boolean; refetch: () => unknown };
  filters: ProductFilters;
  onChange: (change: Partial<ProductFilters>) => void;
  onClear: () => void;
}

/** A filterable list of products. Used for the whole shop and for one seller. */
export function ProductBrowser({ request, filters, onChange, onClear }: ProductBrowserProps) {
  const panel = <FilterPanel filters={filters} onChange={onChange} onClear={onClear} />;
  const title = filters.search ? `Results for “${filters.search}”` : filters.highlight && HIGHLIGHTS[filters.highlight];

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[230px_1fr] lg:gap-12">
      <details className="group rounded-xl border border-line lg:hidden">
        <summary className="flex list-none items-center gap-3 p-4 font-semibold [&::-webkit-details-marker]:hidden">
          <FiSliders aria-hidden /> Filters
          <FiChevronDown aria-hidden className="ml-auto text-muted transition-transform group-open:rotate-180" />
        </summary>
        {panel}
      </details>
      <aside aria-label="Filters" className="hidden lg:block">
        {panel}
      </aside>
      <section aria-label="Products">
        {title && <h2 className="display mb-4 text-2xl">{title}</h2>}
        <div className="mb-6 flex items-center justify-between gap-4">
          <p aria-live="polite">{request.data ? countProducts(request.data.total) : 'Loading products'}</p>
          <select
            aria-label="Sort by"
            value={filters.sort}
            onChange={(event) => onChange({ sort: event.target.value as Sort })}
            className="control h-11 pl-4 font-medium"
          >
            {Object.entries(SORTS).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <Query of={request}>
          {({ items, total }) =>
            items.length === 0 ? (
              <Empty title="No products match these filters">
                <Button onClick={onClear}>Clear filters</Button>
              </Empty>
            ) : (
              <>
                <ProductGrid products={items} columns={3} />
                <Pagination
                  page={filters.page}
                  pageSize={PAGE_SIZE}
                  total={total}
                  onChange={(page) => onChange({ page })}
                />
              </>
            )
          }
        </Query>
      </section>
    </div>
  );
}
