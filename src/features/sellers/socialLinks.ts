interface SocialLink {
  name: string;
  url: string;
}

/** The seller's links to other sites. Anything that is not a web address is left out. */
export const socialLinks = (saved: unknown): SocialLink[] =>
  Array.isArray(saved) ? saved.filter((link: Partial<SocialLink>) => link.name && /^https?:\/\//i.test(link.url ?? '')) : [];
