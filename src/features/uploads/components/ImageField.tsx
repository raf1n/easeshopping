'use client';

import { useId } from 'react';
import { Picture } from '@/components/ui/Picture';
import { notify } from '@/lib/notify';
import { ACCEPTED_IMAGES, MAX_IMAGE_MB, useUploadImageMutation } from '../uploadsApi';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
}

export function ImageField({ label, value, onChange }: ImageFieldProps) {
  const id = useId();
  const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();

  const upload = async (file?: File) => {
    if (!file) return;
    await notify(uploadImage(file).unwrap().then(onChange));
  };

  return (
    <div>
      <p className="mb-2 text-sm text-muted">{label}</p>
      <div className="flex items-center gap-4">
        <span className="relative block size-20 shrink-0 overflow-hidden rounded-lg bg-surface">
          <Picture src={value} alt="" fill sizes="80px" className="object-cover" />
        </span>
        <div>
          <input
            id={id}
            type="file"
            accept={ACCEPTED_IMAGES}
            disabled={isUploading}
            onChange={(event) => upload(event.target.files?.[0])}
            className="peer sr-only"
          />
          <label
            htmlFor={id}
            className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-line px-4 font-semibold transition-colors peer-disabled:opacity-50 peer-focus-visible:outline-2 hover:border-ink"
          >
            {value ? 'Change' : 'Choose'}
            <span className="sr-only">: {label}</span>
          </label>
          <p aria-live="polite" className="mt-1 text-sm text-muted">
            {isUploading ? 'Uploading…' : `Up to ${MAX_IMAGE_MB} MB`}
          </p>
        </div>
      </div>
    </div>
  );
}
