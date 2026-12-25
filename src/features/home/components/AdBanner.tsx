import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import { bannerHref } from '@/lib/links';
import type { Advertisement } from '@/types/api';

export function AdBanner({ ad, className = '' }: { ad: Advertisement; className?: string }) {
  return (
    <Link href={bannerHref(ad.categoryLink)} className={`group relative flex items-center overflow-hidden bg-line p-8 ${className}`}>
      <Picture src={ad.adImage} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
      <span aria-hidden className="absolute inset-0 bg-linear-to-r from-white/90 to-white/20" />
      <span className="relative flex max-w-xs flex-col gap-2">
        {ad.badge && <span className="w-fit bg-brand px-2 py-0.5 text-xs font-semibold">{ad.badge}</span>}
        <span className="text-sm text-muted">{ad.titleOne || ad.title}</span>
        <span className="text-2xl font-semibold">{ad.titleTwo}</span>
        <span className="mt-2 text-sm font-semibold underline-offset-4 group-hover:underline">Shop now</span>
      </span>
    </Link>
  );
}
