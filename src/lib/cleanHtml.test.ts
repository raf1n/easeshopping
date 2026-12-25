import { describe, expect, it } from 'vitest';
import { cleanHtml } from './cleanHtml';

describe('cleanHtml', () => {
  it('keeps the formatting of a post', () => {
    const html = '<h2>Title</h2><p>Some <strong>bold</strong> text</p><img src="https://i.ibb.co/a.png" alt="A" />';
    expect(cleanHtml(html)).toBe(html);
  });

  it('removes anything that can run', () => {
    const html = '<p onclick="x()">Hi</p><script>x()</script><a href="javascript:x()">go</a>';
    expect(cleanHtml(html)).toBe('<p>Hi</p><a>go</a>');
  });

  it('is empty when there is no text', () => {
    expect(cleanHtml(null)).toBe('');
  });
});
