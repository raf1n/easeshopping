import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { filtersFromUrl, filtersToUrl, type ProductFilters } from './productFilters';

/** Keeps the filters in the address bar, so that a filtered list can be shared and the back button works. */
export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const filters = filtersFromUrl(useSearchParams());

  return {
    filters,
    /** Every change starts again at the first page, except a change of page. */
    change: (change: Partial<ProductFilters>) =>
      router.push(`${pathname}?${filtersToUrl({ ...filters, page: 0, ...change })}`),
    clear: () => router.push(pathname),
  };
}
