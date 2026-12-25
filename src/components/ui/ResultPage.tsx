import type { ReactNode } from 'react';
import { FiAlertCircle, FiCheckCircle, FiClock } from 'react-icons/fi';
import { ButtonLink } from './Button';

const ICONS = { good: FiCheckCircle, wait: FiClock, bad: FiAlertCircle };

interface ResultPageProps {
  tone: keyof typeof ICONS;
  title: string;
  text: string;
  link: { href: string; label: string };
  children?: ReactNode;
}

/** Tells how something ended, with one next step. */
export function ResultPage({ tone, title, text, link, children }: ResultPageProps) {
  const Icon = ICONS[tone];
  return (
    <div className="shell py-20">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 bg-white p-10 text-center">
        <Icon size={52} aria-hidden className={tone === 'bad' ? 'text-danger' : 'text-brand'} />
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="leading-7 text-muted">{text}</p>
        <ButtonLink href={link.href}>{link.label}</ButtonLink>
        {children}
      </div>
    </div>
  );
}
