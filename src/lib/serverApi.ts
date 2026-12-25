import 'server-only';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { API_URL } from './config';

/** Loads public data while the page is made on the server, so that search engines see it. Null when it does not exist. */
export async function fetchFromApi<Data>(path: string, revalidateSeconds = 60): Promise<Data | null> {
  try {
    return await load<Data>(path, revalidateSeconds);
  } catch (error) {
    if (canDoWithoutApi()) return null;
    throw error;
  }
}

async function load<Data>(path: string, revalidateSeconds: number): Promise<Data | null> {
  const response = await fetch(API_URL + path, { next: { revalidate: revalidateSeconds } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`The API answered ${response.status} for ${path}`);
  // The API answers an empty body for "nothing found" on a few routes.
  const text = await response.text();
  return text ? (JSON.parse(text) as Data) : null;
}

/** A build needs no running API, except for the live site. Its first visitors would get empty pages. */
const canDoWithoutApi = () =>
  process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD && process.env.VERCEL_ENV !== 'production';
