import { expect, it } from 'vitest';
import { socialLinks } from './socialLinks';

it('shows only complete links to web pages', () => {
  const saved = [
    { name: 'Facebook', url: 'https://facebook.com/shop' },
    { name: 'Bad', url: 'javascript:alert(1)' },
    { url: 'https://x.com/shop' },
  ];
  expect(socialLinks(saved)).toEqual([{ name: 'Facebook', url: 'https://facebook.com/shop' }]);
  expect(socialLinks(null)).toEqual([]);
});
