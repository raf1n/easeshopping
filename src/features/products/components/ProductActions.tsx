'use client';

import { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Button } from '@/components/ui/Button';
import { QuantityPicker } from '@/components/ui/QuantityPicker';
import { useCart } from '@/features/cart/useCart';
import { useWishlist } from '@/features/wishlist/useWishlist';
import type { Product } from '@/types/api';

export function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const cart = useCart();
  const wishlist = useWishlist();
  const inCart = cart.find(product.slug);
  const isWished = wishlist.has(product.slug);

  if (product.stock < 1) return <p className="font-semibold text-danger">Sold out</p>;

  return (
    <div className="flex flex-wrap gap-3">
      {!inCart && <QuantityPicker value={quantity} max={product.stock} onChange={setQuantity} />}
      <Button
        className="h-12 flex-1"
        disabled={cart.isBusy}
        onClick={() => (inCart ? cart.remove(product.slug) : cart.add(product.slug, quantity))}
      >
        {inCart ? `Remove from cart (${inCart.quantity})` : 'Add to cart'}
      </Button>
      <button
        type="button"
        aria-label="Save to your wishlist"
        aria-pressed={isWished}
        disabled={wishlist.isBusy}
        onClick={() => wishlist.toggle(product.slug)}
        className="grid size-12 place-items-center border border-line"
      >
        {isWished ? <FaHeart size={20} className="text-danger" /> : <FaRegHeart size={20} />}
      </button>
    </div>
  );
}
