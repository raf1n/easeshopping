/** The page in the address bar counts from 1. Requests count from 0. */
export function pageFromUrl(params: Pick<URLSearchParams, 'get'>): number {
  const page = Number(params.get('page'));
  return Number.isInteger(page) && page > 1 ? page - 1 : 0;
}
