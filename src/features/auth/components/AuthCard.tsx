import type { ReactNode } from 'react';

export function AuthCard({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <div className="shell py-14">
      <div className="mx-auto max-w-lg bg-white p-8 sm:p-12">
        <h1 className="text-center text-3xl font-bold">{title}</h1>
        {text && <p className="mt-3 text-center text-muted">{text}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
