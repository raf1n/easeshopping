import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import { ProductPrice } from '@/features/products/components/ProductPrice';
import type { Suggestion } from '../useSuggestions';

export const optionId = (listId: string, index: number) => `${listId}-${index}`;
const scrollIntoView = (option: HTMLElement | null) => option?.scrollIntoView({ block: 'nearest' });

interface SuggestionListProps {
  id: string;
  suggestions: Suggestion[];
  activeIndex: number;
  isUpdating: boolean;
  onChoose: () => void;
}

/** The focus stays in the search field, which says with `aria-activedescendant` which option is chosen. */
export function SuggestionList({ id, suggestions, activeIndex, isUpdating, onChoose }: SuggestionListProps) {
  return (
    <ul id={id} role="listbox" aria-label="Suggestions" aria-busy={isUpdating} className="p-2">
      {suggestions.map(({ href, label, kind, product }, index) => (
        <li key={href} role="presentation">
          <Link
            ref={index === activeIndex ? scrollIntoView : undefined}
            id={optionId(id, index)}
            role="option"
            aria-selected={index === activeIndex}
            tabIndex={-1}
            href={href}
            onClick={onChoose}
            className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-1.5 hover:bg-surface aria-selected:bg-surface"
          >
            {product && (
              <span className="relative size-12 shrink-0 overflow-hidden rounded-md bg-surface">
                <Picture src={product.imageURL[0]} alt="" fill sizes="48px" className="object-contain mix-blend-multiply" />
              </span>
            )}
            <span className={`line-clamp-2 leading-snug ${product || kind ? '' : 'font-semibold'}`}>{label}</span>
            {kind && <span className="shrink-0 text-sm text-muted">{kind}</span>}
            {product && (
              <span className="ml-auto shrink-0">
                <ProductPrice product={product} />
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
