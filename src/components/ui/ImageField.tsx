'use client';

import { useId, useState } from 'react';
import toast from 'react-hot-toast';
import { canUploadImages, MAX_IMAGE_MB, uploadImage } from '@/lib/uploadImage';
import { Picture } from './Picture';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
}

export function ImageField({ label, value, onChange }: ImageFieldProps) {
  const id = useId();
  const [isUploading, setIsUploading] = useState(false);
  if (!canUploadImages) return null;

  const upload = async (file?: File) => {
    if (!file) return;
    setIsUploading(true);
    try {
      onChange(await uploadImage(file));
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-muted">
        {label}
      </label>
      <div className="flex items-center gap-4">
        <span className="relative block size-20 shrink-0 overflow-hidden rounded-lg bg-surface">
          <Picture src={value} alt="" fill sizes="80px" className="object-cover" />
        </span>
        <div>
          <input
            id={id}
            type="file"
            accept="image/*"
            disabled={isUploading}
            onChange={(event) => upload(event.target.files?.[0])}
            className="text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-ink file:px-4 file:py-2 file:text-white"
          />
          <p aria-live="polite" className="mt-1 text-sm text-muted">
            {isUploading ? 'Uploading…' : `Up to ${MAX_IMAGE_MB} MB`}
          </p>
        </div>
      </div>
    </div>
  );
}
