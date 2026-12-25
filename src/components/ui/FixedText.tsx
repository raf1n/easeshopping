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
        <div className="mx-auto max-w-3xl space-y-8 bg-white p-6 md:p-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-2 text-lg font-semibold">{section.title}</h2>
              <p className="leading-7 text-muted">{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
