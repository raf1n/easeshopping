import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import { bannerHref } from '@/lib/links';
import type { Advertisement } from '@/types/api';

/** `wide` fills a row, with the words beside the picture. `half` shares a row, with the words below it. */
export function AdBanner({ ad, shape = 'wide' }: { ad: Advertisement; shape?: 'wide' | 'half' }) {
  const isWide = shape === 'wide';
  return (
    <Link
      href={bannerHref(ad.categoryLink)}
      className={`group ${isWide ? 'grid overflow-hidden rounded-2xl bg-surface md:grid-cols-[5fr_7fr]' : 'block'}`}
    >
      <span
        className={`relative block ${isWide ? 'min-h-[220px] md:order-1 md:min-h-[340px]' : 'aspect-3/2 overflow-hidden rounded-2xl bg-surface'}`}
      >
        <Picture src={ad.adImage} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </span>
      <span className={`flex flex-col items-start justify-center gap-2 ${isWide ? 'p-7 md:p-12' : 'pt-4'}`}>
        <span className={`display ${isWide ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{ad.titleTwo || ad.title}</span>
        {(ad.titleOne || ad.badge) && <span className="text-lg text-muted">{ad.titleOne || ad.badge}</span>}
        <span className="font-semibold underline decoration-line decoration-2 underline-offset-4 group-hover:decoration-ink">
          Shop now
        </span>
      </span>
    </Link>
  );
}
