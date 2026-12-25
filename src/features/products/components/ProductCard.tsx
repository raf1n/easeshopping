'use client';

import Link from 'next/link';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { FiCheck, FiShoppingCart } from 'react-icons/fi';
import { Picture } from '@/components/ui/Picture';
import { Rating } from '@/components/ui/Stars';
import { useCart } from '@/features/cart/useCart';
import { useWishlist } from '@/features/wishlist/useWishlist';
import type { Product } from '@/types/api';
import { DiscountTag, ProductPrice } from './ProductPrice';

export function ProductCard({ product }: { product: Product }) {
  const { slug, productName, imageURL, rating, stock } = product;
  const cart = useCart();
  const wishlist = useWishlist();
  const isInCart = Boolean(cart.find(slug));
  const isWished = wishlist.has(slug);
  const isSoldOut = stock < 1;

  return (
    <article className="relative flex h-full flex-col">
      <Link href={`/products/${slug}`} className="relative block aspect-square overflow-hidden rounded-xl bg-surface">
        <Picture
          src={imageURL[0]}
          alt=""
          fill
          sizes="(min-width: 1024px) 290px, 50vw"
          className={`object-contain mix-blend-multiply ${isSoldOut ? 'opacity-50' : ''}`}
        />
      </Link>
      <DiscountTag product={product} className="absolute top-3 left-3" />
      <button
        type="button"
        aria-label={`Save ${productName} to your wishlist`}
        aria-pressed={isWished}
        disabled={wishlist.isBusy}
        onClick={() => wishlist.toggle(slug)}
        className="absolute top-2 right-2 grid size-10 place-items-center rounded-lg bg-white/90 hover:bg-white"
      >
        {isWished ? <FaHeart className="text-danger" /> : <FaRegHeart />}
      </button>
      <div className="flex flex-1 items-end justify-between gap-3 pt-3">
        <div className="min-w-0 self-start">
          <h3 className="line-clamp-2 leading-snug">
            <Link href={`/products/${slug}`} className="hover:underline">
              {productName}
            </Link>
          </h3>
          <ProductPrice product={product} />
          <div className="mt-0.5 text-muted">{isSoldOut ? <p className="text-sm">Sold out</p> : <Rating value={rating} />}</div>
        </div>
        {(isInCart || !isSoldOut) && (
          <button
            type="button"
            aria-label={isInCart ? `Remove ${productName} from your cart` : `Add ${productName} to your cart`}
            aria-pressed={isInCart}
            disabled={cart.isBusy}
            onClick={() => (isInCart ? cart.remove(slug) : cart.add(slug))}
            className="grid size-11 shrink-0 place-items-center self-start rounded-lg border border-line transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {isInCart ? <FiCheck size={18} /> : <FiShoppingCart size={18} />}
          </button>
        )}
      </div>
    </article>
  );
}
