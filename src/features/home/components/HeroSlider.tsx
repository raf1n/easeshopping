'use client';

import { useRef, useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { bannerHref } from '@/lib/links';
import type { Slider } from '@/types/api';

export function HeroSlider({ slides }: { slides: Slider[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const show = (index: number) =>
    track.current?.scrollTo({ left: index * track.current.clientWidth, behavior: 'smooth' });

  return (
    <section aria-label="Offers" className="relative h-full min-h-[260px] overflow-hidden bg-line md:min-h-[460px]">
      <ul
        ref={track}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) => setCurrent(Math.round(scrollLeft / clientWidth))}
        className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
      >
        {slides.map((slide, index) => (
          <li key={slide.slug} className="relative flex w-full shrink-0 snap-start items-center px-6 md:px-12">
            <Picture src={slide.image} alt="" fill priority={index === 0} sizes="(min-width: 1280px) 740px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-r from-black/60 to-transparent" />
            <div className="relative text-white">
              {slide.badge && (
                <p className="mb-4 w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">{slide.badge}</p>
              )}
              <p className="text-xl md:text-4xl">{slide.titleOne}</p>
              <h2 className="mb-6 max-w-md text-2xl font-bold md:text-5xl md:leading-[1.2]">{slide.titleTwo}</h2>
              <ButtonLink href={bannerHref(slide.productLink)}>Shop now</ButtonLink>
            </div>
          </li>
        ))}
      </ul>
      {slides.length > 1 && (
        <div className="absolute right-5 bottom-5 flex gap-2">
          {slides.map(({ slug }, index) => (
            <button
              key={slug}
              type="button"
              aria-label={`Offer ${index + 1}`}
              aria-current={index === current}
              onClick={() => show(index)}
              className="grid h-6 w-8 place-items-center"
            >
              <span className={`h-1 w-full rounded-full ${index === current ? 'bg-white' : 'bg-white/40'}`} />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
