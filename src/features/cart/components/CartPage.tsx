'use client';

import { RequireLogin } from '@/features/auth/components/RequireLogin';
import { CartView } from './CartView';

export function CartPage() {
  return <RequireLogin>{(user) => <CartView userSlug={user.slug} />}</RequireLogin>;
}
