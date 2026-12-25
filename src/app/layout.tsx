import type { Metadata } from 'next';
import { Anek_Bangla } from 'next/font/google';
import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SITE_URL } from '@/lib/config';
import { StoreProvider } from '@/store/StoreProvider';
import './globals.css';

/** Drawn for Bangla and Latin together, so that the taka sign belongs to the font. */
const anek = Anek_Bangla({ subsets: ['latin', 'bengali'], axes: ['wdth'], variable: '--font-anek' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'EaseShopping', template: '%s | EaseShopping' },
  description: 'One shop for products from many sellers, with one cart and one checkout.',
  openGraph: { siteName: 'EaseShopping', type: 'website' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={anek.variable}>
      {/* Browser extensions add attributes to the body before React starts. This ignores them on this tag only. */}
      <body suppressHydrationWarning>
        <StoreProvider>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <Toaster containerStyle={{ top: 84 }} toastOptions={{ style: { background: 'var(--color-ink)', color: 'white' } }} />
        </StoreProvider>
      </body>
    </html>
  );
}
