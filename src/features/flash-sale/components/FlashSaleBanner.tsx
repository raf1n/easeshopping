import type { ReactNode } from 'react';
import { Picture } from '@/components/ui/Picture';
import type { FlashSale } from '@/types/api';
import { CountDown } from './CountDown';

interface FlashSaleBannerProps {
  sale: FlashSale;
  image: string;
  children?: ReactNode;
}

export function FlashSaleBanner({ sale, image, children }: FlashSaleBannerProps) {
  return (
    <section className="relative flex min-h-[320px] flex-col items-start justify-center gap-5 overflow-hidden bg-brand p-8 md:p-12">
      <Picture src={image} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
      <span aria-hidden className="absolute inset-0 bg-linear-to-r from-brand to-brand/30" />
      <div className="relative flex flex-col items-start gap-5">
        <h2 className="text-3xl font-semibold md:text-4xl">{sale.title || 'Flash sale'}</h2>
        {sale.offer && <p className="font-medium">Up to {sale.offer}% off</p>}
        {sale.time && <CountDown lastDay={sale.time} />}
        {children}
      </div>
    </section>
  );
}
