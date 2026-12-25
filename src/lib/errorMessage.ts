const FALLBACK = 'Something went wrong. Try again';

/** Turns a failed request into a sentence for the customer. */
export function errorMessage(error: unknown): string {
  const { status, data } = (error ?? {}) as { status?: number | string; data?: { message?: string | string[] } };

  if (status === 'FETCH_ERROR') return 'The shop cannot be reached. Check your connection and try again';
  if (status === 429) return 'Too many attempts. Wait a few minutes and try again';

  // 502 is the only server error with a message for the customer: the payment page is down.
  const isForCustomer = typeof status === 'number' && (status < 500 || status === 502);
  const message = data?.message;
  if (!isForCustomer || !message) return FALLBACK;
  return Array.isArray(message) ? message.join('. ') : message;
}
