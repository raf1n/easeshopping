'use client';

import Link from 'next/link';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { FiShoppingCart } from 'react-icons/fi';
import { Picture } from '@/components/ui/Picture';
import { Stars } from '@/components/ui/Stars';
import { useCart } from '@/features/cart/useCart';
import { useWishlist } from '@/features/wishlist/useWishlist';
import type { Product } from '@/types/api';
import { ProductPrice } from './ProductPrice';

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const wishlist = useWishlist();
  const isInCart = Boolean(cart.find(product.slug));
  const isWished = wishlist.has(product.slug);
  const isSoldOut = product.stock < 1;

  return (
    <article className="group relative flex h-full flex-col bg-white shadow-card">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden">
        <Picture
          src={product.imageURL[0]}
          alt=""
          fill
          sizes="(min-width: 1024px) 290px, 50vw"
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <button
        type="button"
        aria-label={`Save ${product.productName} to your wishlist`}
        aria-pressed={isWished}
        disabled={wishlist.isBusy}
        onClick={() => wishlist.toggle(product.slug)}
        className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white shadow"
      >
        {isWished ? <FaHeart className="text-danger" /> : <FaRegHeart />}
      </button>
      <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
        <Stars rating={product.rating} />
        <h3 className="line-clamp-2 text-[15px] font-semibold">
          <Link href={`/products/${product.slug}`} className="hover:underline">
            {product.productName}
          </Link>
        </h3>
        <ProductPrice product={product} />
        <button
          type="button"
          disabled={cart.isBusy || (isSoldOut && !isInCart)}
          onClick={() => (isInCart ? cart.remove(product.slug) : cart.add(product.slug))}
          className="mt-auto flex h-11 items-center justify-center gap-2 bg-brand text-sm font-semibold transition-colors hover:bg-ink hover:text-white disabled:bg-line disabled:text-muted"
        >
          <FiShoppingCart aria-hidden />
          {isInCart ? 'Remove' : isSoldOut ? 'Sold out' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}
