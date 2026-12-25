import { describe, expect, it } from 'vitest';
import { filtersFromUrl, filtersToUrl, toggle } from './productFilters';

describe('product filters in the address bar', () => {
  it('reads every filter', () => {
    const params = new URLSearchParams(
      'categories=phones+laptops&brands=acme&subCategory=mini&highlight=isTopProduct&search=pro&min=10&max=90&page=3&sort=priceLow',
    );
    expect(filtersFromUrl(params)).toEqual({
      categories: ['phones', 'laptops'],
      brands: ['acme'],
      subCategory: 'mini',
      highlight: 'isTopProduct',
      search: 'pro',
      min: 10,
      max: 90,
      page: 2,
      sort: 'priceLow',
    });
  });

  it('ignores values that make no sense', () => {
    const filters = filtersFromUrl(new URLSearchParams('page=-4&min=abc&highlight=nope&sort=nope'));
    expect(filters).toMatchObject({ page: 0, min: undefined, highlight: undefined, sort: 'newest' });
  });

  it('writes back the same address', () => {
    const url = 'categories=phones+laptops&search=pro&min=10&page=3';
    expect(filtersToUrl(filtersFromUrl(new URLSearchParams(url)))).toBe(url);
  });

  it('leaves out filters that are not set', () => {
    expect(filtersToUrl(filtersFromUrl(new URLSearchParams()))).toBe('');
  });
});

describe('toggle', () => {
  it('adds a missing value and removes a present one', () => {
    expect(toggle(['a'], 'b')).toEqual(['a', 'b']);
    expect(toggle(['a', 'b'], 'a')).toEqual(['b']);
  });
});
