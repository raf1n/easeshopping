import Link from 'next/link';
import { FiShoppingBag } from 'react-icons/fi';

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight">
      <span className="grid size-9 place-items-center rounded-full bg-brand">
        <FiShoppingBag size={18} aria-hidden />
      </span>
      EaseShopping
    </Link>
  );
}
