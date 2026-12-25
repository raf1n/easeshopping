import type { NextConfig } from 'next';
import { IMAGE_HOSTS } from './src/lib/imageHosts';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({ protocol: 'https', hostname })),
  },
  /** Addresses of the first version of this shop. */
  redirects: async () => [
    {
      source: '/single_product',
      has: [{ type: 'query', key: 'slug', value: '(?<slug>.+)' }],
      destination: '/products/:slug',
      permanent: true,
    },
    {
      source: '/blogs/blog',
      has: [{ type: 'query', key: 'slug', value: '(?<slug>.+)' }],
      destination: '/blogs/:slug',
      permanent: true,
    },
    { source: '/order/:slug', destination: '/account/orders/:slug', permanent: true },
    { source: '/profile', destination: '/account', permanent: true },
    { source: '/become_seller', destination: '/become-seller', permanent: true },
    { source: '/flash_sale', destination: '/flash-sale', permanent: true },
    { source: '/forgot_password', destination: '/forgot-password', permanent: true },
    { source: '/track_order', destination: '/track-order', permanent: true },
    { source: '/shopbybrand', destination: '/brands', permanent: true },
    { source: '/privacy_policy', destination: '/privacy', permanent: true },
    { source: '/terms_condition', destination: '/terms', permanent: true },
    { source: '/seller_terms_condition', destination: '/seller-terms', permanent: true },
  ],
};

export default nextConfig;
