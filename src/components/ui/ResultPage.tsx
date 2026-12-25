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
    <div className="shell py-12 md:py-20">
      <div className="mx-auto flex max-w-xl flex-col items-start gap-5">
        <Icon size={36} aria-hidden className={tone === 'bad' ? 'text-danger' : 'text-ink'} />
        <h1 className="display text-4xl md:text-5xl">{title}</h1>
        <p className="text-lg text-muted">{text}</p>
        <ButtonLink href={link.href}>{link.label}</ButtonLink>
        {children}
      </div>
    </div>
  );
}
