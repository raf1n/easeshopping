import { skipToken } from '@reduxjs/toolkit/query';
import { useLoginRedirect } from '@/features/auth/useLoginRedirect';
import { useUser } from '@/features/auth/useUser';
import { notify } from '@/lib/notify';
import { useAddToCartMutation, useGetCartQuery, useRemoveFromCartMutation } from './cartApi';

/** The signed-in customer's cart. It is empty for visitors, who are asked to log in before adding something. */
export function useCart() {
  const user = useUser();
  const askToLogIn = useLoginRedirect();
  const cart = useGetCartQuery(user?.slug ?? skipToken);
  const [addToCart, adding] = useAddToCartMutation();
  const [removeFromCart, removing] = useRemoveFromCartMutation();
  const items = (user && cart.data) || [];

  return {
    items,
    isBusy: adding.isLoading || removing.isLoading,
    find: (productSlug: string) => items.find((item) => item.slug === productSlug),
    add: async (productSlug: string, quantity = 1) => {
      if (!user) return askToLogIn('Log in to add products to your cart');
      await notify(addToCart({ productSlug, quantity }).unwrap(), 'Added to your cart');
    },
    remove: async (productSlug: string) => {
      if (!user) return;
      await notify(removeFromCart({ userSlug: user.slug, productSlug }).unwrap(), 'Removed from your cart');
    },
  };
}
