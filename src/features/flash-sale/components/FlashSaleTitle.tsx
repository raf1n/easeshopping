import type { ReactNode } from 'react';
import type { FlashSale } from '@/types/api';
import { CountDown } from './CountDown';

interface FlashSaleTitleProps {
  sale: FlashSale;
  heading?: 'h1' | 'h2';
  children?: ReactNode;
}

export function FlashSaleTitle({ sale, heading: Heading = 'h2', children }: FlashSaleTitleProps) {
  return (
    <div className="flex flex-col items-start gap-2">
      <Heading className="display text-4xl md:text-5xl">{sale.title || 'Flash sale'}</Heading>
      {sale.offer && <p className="text-lg">Up to {sale.offer}% off</p>}
      {sale.time && <CountDown lastDay={sale.time} />}
      {children}
    </div>
  );
}
