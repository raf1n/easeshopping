import Link from 'next/link';
import type { ComponentProps } from 'react';

const VARIANTS = {
  brand: 'bg-brand text-ink hover:bg-ink hover:text-white',
  dark: 'bg-ink text-white hover:bg-brand hover:text-ink',
  outline: 'border border-line bg-white text-ink hover:border-ink',
  danger: 'bg-danger text-white hover:bg-ink',
};

interface Look {
  variant?: keyof typeof VARIANTS;
}

const look = (variant: keyof typeof VARIANTS, className = '') =>
  `inline-flex min-h-11 items-center justify-center gap-2 px-6 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`;

export function Button({ variant = 'dark', className, type = 'button', ...props }: ComponentProps<'button'> & Look) {
  return <button type={type} className={look(variant, className)} {...props} />;
}

export function ButtonLink({ variant = 'brand', className, ...props }: ComponentProps<typeof Link> & Look) {
  return <Link className={look(variant, className)} {...props} />;
}
