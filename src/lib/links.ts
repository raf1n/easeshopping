/** Banners hold either a path, a full address, or only a product's slug. */
export function bannerHref(link: string | null | undefined): string {
  if (!link) return '/products';
  return /^(\/|https?:\/\/)/.test(link) ? link : `/products/${link}`;
}
