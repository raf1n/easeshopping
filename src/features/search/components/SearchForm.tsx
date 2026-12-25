'use client';

import { useRouter } from 'next/navigation';
import { useId, useState, type FormEvent, type KeyboardEvent } from 'react';
import { FiSearch } from 'react-icons/fi';
import { useGetSiteDataQuery } from '@/features/site/siteApi';
import { searchHref, useSuggestions } from '../useSuggestions';
import { optionId, SuggestionList } from './SuggestionList';

const NONE = -1;

export function SearchForm({ className = '' }: { className?: string }) {
  const router = useRouter();
  const listId = useId();
  const { data } = useGetSiteDataQuery();
  const [text, setText] = useState('');
  const [category, setCategory] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>();
  const search = text.trim();
  const { suggestions, isUpdating, hasNoProducts } = useSuggestions(search, category);
  const activeIndex = suggestions.findIndex(({ href }) => href === activeHref);
  const hasList = isOpen && suggestions.length > 0;

  const close = () => {
    setIsOpen(false);
    setActiveHref(undefined);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    router.push(suggestions[activeIndex]?.href ?? searchHref(search, category));
    close();
  };

  const chooseWithKeys = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      close();
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setIsOpen(true);
      const next = nextIndex(activeIndex, event.key === 'ArrowDown' ? 1 : -1, suggestions.length);
      setActiveHref(suggestions[next]?.href);
    }
  };

  return (
    <form
      role="search"
      onSubmit={submit}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
      className={`control relative flex h-11 ${className}`}
    >
      <input
        type="search"
        role="combobox"
        aria-label="Search products"
        aria-autocomplete="list"
        aria-expanded={hasList}
        aria-controls={listId}
        aria-activedescendant={hasList && activeIndex !== NONE ? optionId(listId, activeIndex) : undefined}
        autoComplete="off"
        placeholder="Search products"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setIsOpen(true);
          setActiveHref(undefined);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={chooseWithKeys}
        className="min-w-0 flex-1 bg-transparent px-4 outline-none"
      />
      <select
        aria-label="Category"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        className="hidden w-44 pl-3 text-sm text-muted sm:block"
      >
        <option value="">All categories</option>
        {data?.categories.map(({ catSlug, catName }) => (
          <option key={catSlug} value={catSlug}>
            {catName}
          </option>
        ))}
      </select>
      <button type="submit" aria-label="Search" className="grid w-12 shrink-0 place-items-center">
        <FiSearch size={18} aria-hidden />
      </button>
      {isOpen && (suggestions.length > 0 || hasNoProducts) && (
        // Keeps the focus in the field during a click, because leaving the form closes the list.
        <div
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-50 mt-1.5 max-h-[70vh] overflow-y-auto rounded-xl bg-white shadow-menu"
        >
          {hasNoProducts && (
            <p role="status" className="px-5 pt-4 pb-3 text-muted">
              No products match “{search}”
            </p>
          )}
          {hasList && (
            <SuggestionList
              id={listId}
              suggestions={suggestions}
              activeIndex={activeIndex}
              isUpdating={isUpdating}
              onChoose={close}
            />
          )}
        </div>
      )}
    </form>
  );
}

/** Goes around at both ends. In between lies "none", where Enter shows all results. */
function nextIndex(current: number, step: 1 | -1, count: number): number {
  const next = current + step;
  if (next >= count) return NONE;
  return next < NONE ? count - 1 : next;
}
