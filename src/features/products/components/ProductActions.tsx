'use client';

import { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Button } from '@/components/ui/Button';
import { QuantityPicker } from '@/components/ui/QuantityPicker';
import { useCart } from '@/features/cart/useCart';
import { useWishlist } from '@/features/wishlist/useWishlist';
import type { Product } from '@/types/api';

/** From here on, the stock itself is worth telling. */
const FEW_LEFT = 5;

export function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const cart = useCart();
  const wishlist = useWishlist();
  const inCart = cart.find(product.slug);
  const isWished = wishlist.has(product.slug);

  if (product.stock < 1) return <p className="font-semibold text-danger">Sold out</p>;

  return (
    <div className="space-y-3">
      <p className={product.stock <= FEW_LEFT ? 'font-semibold' : 'text-muted'}>
        {product.stock <= FEW_LEFT ? `Only ${product.stock} left` : 'In stock'}
      </p>
      <div className="flex flex-wrap gap-3">
        {!inCart && <QuantityPicker value={quantity} max={product.stock} onChange={setQuantity} />}
        <Button
          variant={inCart ? 'outline' : 'brand'}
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
          className="grid size-12 place-items-center rounded-lg border border-line hover:border-ink"
        >
          {isWished ? <FaHeart size={20} className="text-danger" /> : <FaRegHeart size={20} />}
        </button>
      </div>
    </div>
  );
}
