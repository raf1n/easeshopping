'use client';

import { RequireLogin } from '@/features/auth/components/RequireLogin';
import { OrderView } from './OrderView';

export function OrderPage({ slug }: { slug: string }) {
  return <RequireLogin>{() => <OrderView slug={slug} />}</RequireLogin>;
}
