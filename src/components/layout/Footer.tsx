import Link from 'next/link';
import { SubscribeForm } from '@/features/newsletter/components/SubscribeForm';
import { Logo } from './Logo';
import { FOOTER_LINKS } from './navigation';

export function Footer() {
  return (
    <footer className="mt-16 bg-white print:hidden">
      <div className="bg-ink text-white">
        <div className="shell flex flex-col items-center justify-between gap-6 py-12 lg:flex-row">
          <div>
            <h2 className="text-2xl font-semibold">Get our latest offers</h2>
            <p className="mt-1 text-white/70">New products and discounts by email. Unsubscribe at any time.</p>
          </div>
          <SubscribeForm />
        </div>
      </div>
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
            One shop for products from many sellers, with one cart and one checkout.
          </p>
        </div>
        {FOOTER_LINKS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="mb-4 font-medium">{title}</p>
            <ul className="space-y-3 text-sm text-muted">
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
      <p className="shell border-t border-line py-6 text-sm text-muted">© {new Date().getFullYear()} EaseShopping</p>
    </footer>
  );
}
