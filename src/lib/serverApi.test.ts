import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchFromApi } from './serverApi';

const answer = (response: Response | Error) =>
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => {
      if (response instanceof Error) throw response;
      return response;
    }),
  );

describe('fetchFromApi', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('answers the data', async () => {
    answer(new Response('{"name":"Lamp"}'));
    expect(await fetchFromApi('/products/lamp')).toEqual({ name: 'Lamp' });
  });

  it('answers null for what does not exist', async () => {
    answer(new Response('', { status: 404 }));
    expect(await fetchFromApi('/products/none')).toBeNull();
  });

  it.each([
    ['cannot be reached', new TypeError('fetch failed')],
    ['fails', new Response('', { status: 500 })],
  ])('throws when the API %s, so that visitors keep the last good page', async (_what, response) => {
    answer(response);
    await expect(fetchFromApi('/home')).rejects.toThrow();
  });

  describe('during a build', () => {
    it('does without the API', async () => {
      vi.stubEnv('NEXT_PHASE', 'phase-production-build');
      answer(new TypeError('fetch failed'));
      expect(await fetchFromApi('/home')).toBeNull();
    });

    it('stops a release to the live site, which would start with empty pages', async () => {
      vi.stubEnv('NEXT_PHASE', 'phase-production-build');
      vi.stubEnv('VERCEL_ENV', 'production');
      answer(new TypeError('fetch failed'));
      await expect(fetchFromApi('/home')).rejects.toThrow();
    });
  });
});
