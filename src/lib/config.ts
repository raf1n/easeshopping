export const API_URL = process.env.NEXT_PUBLIC_API_ENDPOINT || 'http://localhost:8000';
export const SITE_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:3000';
export const IMGBB_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
export const PAGE_SIZE = 12;
/** Must match SHIPPING_FLAT_RATE in the backend. */
export const SHIPPING_COST = Number(process.env.NEXT_PUBLIC_SHIPPING_FLAT_RATE || 50);
/** Shown on the contact page when it is set. */
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
