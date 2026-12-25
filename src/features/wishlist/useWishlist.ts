import { skipToken } from '@reduxjs/toolkit/query';
import { useLoginRedirect } from '@/features/auth/useLoginRedirect';
import { useUser } from '@/features/auth/useUser';
import { notify } from '@/lib/notify';
import { useAddToWishlistMutation, useGetWishlistQuery, useRemoveFromWishlistMutation } from './wishlistApi';

export function useWishlist() {
  const user = useUser();
  const askToLogIn = useLoginRedirect();
  const wishlist = useGetWishlistQuery(user?.slug ?? skipToken);
  const [addToWishlist, adding] = useAddToWishlistMutation();
  const [removeFromWishlist, removing] = useRemoveFromWishlistMutation();
  const items = (user && wishlist.data) || [];
  const has = (productSlug: string) => items.some((item) => item.slug === productSlug);

  return {
    items,
    has,
    isBusy: adding.isLoading || removing.isLoading,
    toggle: async (productSlug: string) => {
      if (!user) return askToLogIn('Log in to save products to your wishlist');
      if (has(productSlug)) {
        const request = removeFromWishlist({ userSlug: user.slug, productSlug }).unwrap();
        await notify(request, 'Removed from your wishlist');
      } else {
        await notify(addToWishlist(productSlug).unwrap(), 'Saved to your wishlist');
      }
    },
  };
}
