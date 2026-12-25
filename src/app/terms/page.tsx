import type { Metadata } from 'next';
import { FixedText } from '@/components/ui/FixedText';

export const metadata: Metadata = { title: 'Terms' };

const SECTIONS = [
  { title: 'About this shop', text: 'EaseShopping is a portfolio project. It shows how a shop with many sellers works. Nothing you order here is delivered.' },
  { title: 'Your account', text: 'You need an account with a confirmed email address to order. Keep your password to yourself, and change it if someone else may know it.' },
  { title: 'Prices and orders', text: 'You pay the price shown at checkout. If a price or the stock changes before you order, we tell you and place no order until you agree.' },
  { title: 'Payment', text: 'You can pay on delivery, online, or with bKash. We check bKash payments by hand before we send an order.' },
  { title: 'Reviews and comments', text: 'You can review products that were delivered to you. We may hide reviews and comments that are offensive or false.' },
];

export default function TermsPage() {
  return <FixedText title="Terms" sections={SECTIONS} />;
}
