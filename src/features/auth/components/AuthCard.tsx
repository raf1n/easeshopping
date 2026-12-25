import type { ReactNode } from 'react';

export function AuthCard({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <div className="shell py-12 md:py-20">
      <div className="mx-auto max-w-md">
        <h1 className="display text-4xl md:text-5xl">{title}</h1>
        {text && <p className="mt-3 text-lg text-muted">{text}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
