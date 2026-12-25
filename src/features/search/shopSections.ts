import type { SiteData } from '@/types/api';

const MOST_SECTIONS = 3;

export interface ShopSection {
  href: string;
  label: string;
  /** Says what the name stands for, such as "Brand" or "in Electronics". */
  kind: string;
}

/** The categories, subcategories and brands whose names contain the text. */
export function findShopSections(text: string, siteData: SiteData | undefined): ShopSection[] {
  if (!siteData) return [];
  const { categories, subCategories, brands } = siteData;
  const categoryNames = new Map(categories.map(({ catSlug, catName }) => [catSlug, catName]));

  const sections: ShopSection[] = [
    ...categories.map(({ catSlug, catName }) => ({
      href: `/products?categories=${catSlug}`,
      label: catName,
      kind: 'Category',
    })),
    ...subCategories.map(({ slug, catSlug, subcatName }) => ({
      href: `/products?subCategory=${slug}`,
      label: subcatName,
      kind: categoryNames.has(catSlug) ? `in ${categoryNames.get(catSlug)}` : 'Category',
    })),
    ...brands.map(({ slug, name }) => ({ href: `/products?brands=${slug}`, label: name, kind: 'Brand' })),
  ];

  const wanted = text.toLowerCase();
  const position = ({ label }: ShopSection) => label.toLowerCase().indexOf(wanted);
  return sections
    .filter((section) => position(section) >= 0)
    .sort((a, b) => Math.sign(position(a)) - Math.sign(position(b)))
    .slice(0, MOST_SECTIONS);
}
