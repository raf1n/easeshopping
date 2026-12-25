import 'server-only';
import { API_URL } from './config';

/** Loads public data while the page is made on the server, so that search engines see it. Null when it does not exist. */
export async function fetchFromApi<Data>(path: string, revalidateSeconds = 60): Promise<Data | null> {
  const response = await fetch(API_URL + path, { next: { revalidate: revalidateSeconds } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`The API answered ${response.status} for ${path}`);
  // The API answers an empty body for "nothing found" on a few routes.
  const text = await response.text();
  return text ? (JSON.parse(text) as Data) : null;
}
