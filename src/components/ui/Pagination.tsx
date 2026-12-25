import { Button } from './Button';

interface PaginationProps {
  /** Counts from 0. */
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, pageSize, total, onChange }: PaginationProps) {
  const pages = Math.ceil(total / pageSize);
  if (pages < 2) return null;

  return (
    <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-4">
      <Button variant="outline" disabled={page === 0} onClick={() => onChange(page - 1)}>
        Previous
      </Button>
      <span className="text-sm text-muted">
        Page {page + 1} of {pages}
      </span>
      <Button variant="outline" disabled={page + 1 >= pages} onClick={() => onChange(page + 1)}>
        Next
      </Button>
    </nav>
  );
}
