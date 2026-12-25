import Link from 'next/link';
import type { ComponentProps } from 'react';

const VARIANTS = {
  brand: 'bg-brand text-ink hover:bg-[#f5a911]',
  dark: 'bg-ink text-white hover:bg-[#3a3a35]',
  outline: 'border border-line bg-white text-ink hover:border-ink',
  danger: 'bg-danger text-white hover:bg-[#a31f15]',
};

interface Look {
  variant?: keyof typeof VARIANTS;
}

const look = (variant: keyof typeof VARIANTS, className = '') =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`;

export function Button({ variant = 'dark', className, type = 'button', ...props }: ComponentProps<'button'> & Look) {
  return <button type={type} className={look(variant, className)} {...props} />;
}

export function ButtonLink({ variant = 'brand', className, ...props }: ComponentProps<typeof Link> & Look) {
  return <Link className={look(variant, className)} {...props} />;
}
