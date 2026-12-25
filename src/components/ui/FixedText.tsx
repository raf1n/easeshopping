import type { ReactNode } from 'react';
import { PageHeader } from './PageHeader';

export interface TextSection {
  title: string;
  text: ReactNode;
}

export function FixedText({ title, sections }: { title: string; sections: TextSection[] }) {
  return (
    <>
      <PageHeader title={title} />
      <div className="shell">
        <dl className="divide-y divide-line border-t border-line">
          {sections.map((section) => (
            <div key={section.title} className="grid gap-x-10 gap-y-2 py-7 md:grid-cols-[280px_1fr]">
              <dt className="display text-2xl">{section.title}</dt>
              <dd className="max-w-[65ch] text-lg leading-relaxed">{section.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
