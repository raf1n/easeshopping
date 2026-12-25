import sanitizeHtml from 'sanitize-html';

/** Blog posts are written as HTML in the admin panel. Scripts and event handlers are removed before they are shown. */
export const cleanHtml = (html: string | null | undefined) =>
  sanitizeHtml(html ?? '', { allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img'] });
