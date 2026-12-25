'use client';

import { Failed } from '@/components/ui/Status';

export default function ErrorPage({ error, retry }: { error: Error; retry: () => void }) {
  return (
    <div className="shell py-16">
      <Failed error={error} onRetry={retry} />
    </div>
  );
}
