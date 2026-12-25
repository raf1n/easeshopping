import type { Metadata } from 'next';
import { FixedText } from '@/components/ui/FixedText';

export const metadata: Metadata = { title: 'Seller terms' };

const SECTIONS = [
  { title: 'Applying', text: 'Anyone with a customer account can apply. We look at every application before a shop opens.' },
  { title: 'Your products', text: 'We check each new product before customers see it. A change to its name, description, pictures or category is checked again.' },
  { title: 'Orders', text: 'You see the orders that contain your products, and what you need to deliver them.' },
  { title: 'Getting paid', text: 'Money from completed orders is added to your balance. You can withdraw it with any method on offer. Each method shows its charge and its limits.' },
  { title: 'Closing a shop', text: 'We may block a shop that breaks these terms. Its products are then hidden from customers.' },
];

export default function SellerTermsPage() {
  return <FixedText title="Seller terms" sections={SECTIONS} />;
}
