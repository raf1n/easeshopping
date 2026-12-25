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
    <section aria-label="Offers" className="relative overflow-hidden rounded-2xl bg-brand">
      <ul
        ref={track}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) => setCurrent(Math.round(scrollLeft / clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
      >
        {slides.map((slide, index) => (
          <li key={slide.slug} className="grid w-full shrink-0 snap-start md:min-h-[500px] md:grid-cols-[5fr_6fr]">
            <div className="flex flex-col items-start justify-center gap-5 px-6 pt-8 pb-16 max-md:order-1 md:p-14">
              <h2 className="display text-5xl md:text-7xl">{slide.titleOne}</h2>
              <p className="max-w-sm text-xl leading-snug">{slide.titleTwo}</p>
              <ButtonLink href={bannerHref(slide.productLink)} variant="dark" className="min-h-12">
                Shop now
              </ButtonLink>
            </div>
            <div className="relative min-h-[260px]">
              <Picture src={slide.image} alt="" fill priority={index === 0} sizes="(min-width: 768px) 660px, 100vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ul>
      {slides.length > 1 && (
        <div className="absolute bottom-5 left-5 flex md:left-13">
          {slides.map(({ slug }, index) => (
            <button
              key={slug}
              type="button"
              aria-label={`Offer ${index + 1}`}
              aria-current={index === current}
              onClick={() => show(index)}
              className="group grid h-6 w-10 place-items-center px-1"
            >
              <span className="h-0.5 w-full bg-ink/25 group-aria-[current=true]:bg-ink" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
