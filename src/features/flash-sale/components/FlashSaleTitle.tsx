import type { ReactNode } from 'react';
import type { FlashSale } from '@/types/api';
import { CountDown } from './CountDown';

export function FlashSaleTitle({ sale, children }: { sale: FlashSale; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <h2 className="display text-4xl md:text-5xl">{sale.title || 'Flash sale'}</h2>
      {sale.offer && <p className="text-lg">Up to {sale.offer}% off</p>}
      {sale.time && <CountDown lastDay={sale.time} />}
      {children}
    </div>
  );
}
