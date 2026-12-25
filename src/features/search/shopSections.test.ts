import { describe, expect, it } from 'vitest';
import type { SiteData } from '@/types/api';
import { findShopSections } from './shopSections';

const siteData = {
  categories: [
    { catSlug: 'home', catName: 'Home and Kitchen' },
    { catSlug: 'electronics', catName: 'Electronics' },
  ],
  subCategories: [
    { slug: 'phones', catSlug: 'electronics', subcatName: 'Phones' },
    { slug: 'headphones', catSlug: 'electronics', subcatName: 'Headphones' },
  ],
  brands: [{ slug: 'hearth', name: 'Hearth' }],
} as SiteData;

const labels = (text: string) => findShopSections(text, siteData).map(({ label }) => label);

describe('findShopSections', () => {
  it('finds categories, subcategories and brands, and links to their products', () => {
    expect(findShopSections('electro', siteData)).toEqual([
      { href: '/products?categories=electronics', label: 'Electronics', kind: 'Category' },
    ]);
    expect(findShopSections('hearth', siteData)).toEqual([
      { href: '/products?brands=hearth', label: 'Hearth', kind: 'Brand' },
    ]);
  });

  it('names the category a subcategory belongs to', () => {
    expect(findShopSections('headph', siteData)).toEqual([
      { href: '/products?subCategory=headphones', label: 'Headphones', kind: 'in Electronics' },
    ]);
  });

  it('puts names that start with the text first, whatever the capitals', () => {
    expect(labels('PHONES')).toEqual(['Phones', 'Headphones']);
  });

  it('gives at most three', () => {
    expect(labels('h')).toHaveLength(3);
  });

  it('finds nothing before the data has arrived', () => {
    expect(findShopSections('phones', undefined)).toEqual([]);
  });
});
