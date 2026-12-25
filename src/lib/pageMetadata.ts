import type { Metadata } from 'next';
import type { Seo } from '@/types/api';
import { fetchFromApi } from './serverApi';

/** The title and description that an admin wrote for one of the main pages. What is missing keeps its usual text. */
export async function pageMetadata(topic: string, usual: Metadata): Promise<Metadata> {
  const seo = await fetchFromApi<Seo>(`/seo/${encodeURIComponent(topic)}`).catch(() => null);
  return {
    ...usual,
    ...(seo?.seoTitle && { title: seo.seoTitle }),
    ...(seo?.seoDescription && { description: seo.seoDescription }),
  };
}
