import type { Metadata } from 'next';
import { FixedText } from '@/components/ui/FixedText';

export const metadata: Metadata = { title: 'Privacy' };

const SECTIONS = [
  { title: 'What we store', text: 'Your name, email address, phone number, addresses, orders, reviews and comments. Your password is stored only in a form that nobody can read.' },
  { title: 'What sellers see', text: 'A seller sees your name, contact details and delivery address for orders that contain their products, and nothing else.' },
  { title: 'Payments', text: 'Online payments happen on the SSLCommerz page. We never see or store your card number.' },
  { title: 'In your browser', text: 'We save your login in this browser, so that you stay logged in. We use no advertising or tracking cookies.' },
  { title: 'Newsletter', text: 'Every newsletter has a link to unsubscribe, which works without logging in.' },
];

export default function PrivacyPage() {
  return <FixedText title="Privacy" sections={SECTIONS} />;
}
