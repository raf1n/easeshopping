'use client';

import type { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { useGetSiteDataQuery } from '@/features/site/siteApi';
import { toggle, type ProductFilters } from '../productFilters';

interface FilterPanelProps {
  filters: ProductFilters;
  onChange: (change: Partial<ProductFilters>) => void;
  onClear: () => void;
}

export function FilterPanel({ filters, onChange, onClear }: FilterPanelProps) {
  const { data } = useGetSiteDataQuery();

  const applyPrices = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onChange({ min: Number(form.get('min')) || undefined, max: Number(form.get('max')) || undefined });
  };

  return (
    <div className="space-y-8 max-lg:p-5">
      <CheckList
        title="Categories"
        options={data?.categories.map(({ catSlug, catName }) => ({ value: catSlug, label: catName })) ?? []}
        selected={filters.categories}
        onToggle={(slug) => onChange({ categories: toggle(filters.categories, slug), subCategory: undefined })}
      />
      <form key={`${filters.min}-${filters.max}`} onSubmit={applyPrices}>
        <fieldset>
          <legend className="mb-3 font-semibold">Price</legend>
          <div className="flex items-center gap-2 text-sm">
            <PriceInput name="min" label="Lowest price" value={filters.min} />
            <span aria-hidden>–</span>
            <PriceInput name="max" label="Highest price" value={filters.max} />
          </div>
          <Button type="submit" variant="outline" className="mt-3 w-full">
            Apply
          </Button>
        </fieldset>
      </form>
      <CheckList
        title="Brands"
        options={data?.brands.map(({ slug, name }) => ({ value: slug, label: name })) ?? []}
        selected={filters.brands}
        onToggle={(slug) => onChange({ brands: toggle(filters.brands, slug) })}
      />
      <button type="button" onClick={onClear} className="font-medium underline underline-offset-4">
        Clear all filters
      </button>
    </div>
  );
}

function PriceInput({ name, label, value }: { name: string; label: string; value?: number }) {
  return (
    <input
      type="number"
      name={name}
      min={0}
      step="any"
      aria-label={label}
      placeholder={name === 'min' ? 'From' : 'To'}
      defaultValue={value}
      className="h-10 w-full min-w-0 rounded-lg border border-line px-3 text-base"
    />
  );
}

interface CheckListProps {
  title: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}

function CheckList({ title, options, selected, onToggle }: CheckListProps) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">{title}</legend>
      <ul className="max-h-60 space-y-2 overflow-y-auto">
        {options.map(({ value, label }) => (
          <li key={value}>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={selected.includes(value)}
                onChange={() => onToggle(value)}
                className="size-4 accent-ink"
              />
              {label}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
