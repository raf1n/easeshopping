'use client';

import { useState } from 'react';
import { Picture } from '@/components/ui/Picture';

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
        <Picture
          src={images[selected]}
          alt={name}
          fill
          priority
          sizes="(min-width: 1024px) 680px, 100vw"
          className="object-contain mix-blend-multiply"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-4 flex flex-wrap gap-3">
          {images.map((image, index) => (
            <li key={image + index}>
              <button
                type="button"
                aria-label={`Picture ${index + 1}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className="relative block size-20 overflow-hidden rounded-lg bg-surface aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-ink"
              >
                <Picture src={image} alt="" fill sizes="80px" className="object-contain mix-blend-multiply" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
