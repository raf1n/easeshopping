import { expect, it, vi } from 'vitest';
import { pageMetadata } from './pageMetadata';
import { fetchFromApi } from './serverApi';

vi.mock('./serverApi', () => ({ fetchFromApi: vi.fn() }));

it('uses the title and description that an admin wrote', async () => {
  vi.mocked(fetchFromApi).mockResolvedValue({ seoTitle: 'Best shop', seoDescription: 'Buy here' });
  expect(await pageMetadata('Flash Sale', { title: 'Flash sale' })).toEqual({ title: 'Best shop', description: 'Buy here' });
  expect(fetchFromApi).toHaveBeenCalledWith('/seo/Flash%20Sale');
});

it('keeps the usual title when nothing was written, or the API is down', async () => {
  vi.mocked(fetchFromApi).mockResolvedValue({ seoTitle: '', seoDescription: null });
  expect(await pageMetadata('Blog', { title: 'Blog' })).toEqual({ title: 'Blog' });
  vi.mocked(fetchFromApi).mockRejectedValue(new Error('down'));
  expect(await pageMetadata('Blog', { title: 'Blog' })).toEqual({ title: 'Blog' });
});
