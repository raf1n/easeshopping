import Link from 'next/link';
import { SubscribeForm } from '@/features/newsletter/components/SubscribeForm';
import { LargeLogo } from './Logo';
import { FOOTER_LINKS } from './navigation';

export function Footer() {
  return (
    <footer className="mt-24 bg-surface print:hidden">
      <div className="border-b border-line">
        <div className="shell flex flex-col justify-between gap-6 py-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="display text-3xl">Get our latest offers</h2>
            <p className="mt-2 text-muted">New products and discounts by email. Unsubscribe at any time.</p>
          </div>
          <SubscribeForm />
        </div>
      </div>
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <LargeLogo />
          <p className="mt-4 max-w-xs leading-6 text-muted">
            One shop for products from many sellers, with one cart and one checkout.
          </p>
        </div>
        {FOOTER_LINKS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="mb-4 font-semibold">{title}</p>
            <ul className="space-y-2.5 text-muted">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-ink hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="shell pb-10 text-sm text-muted">© {new Date().getFullYear()} EaseShopping</p>
    </footer>
  );
}
