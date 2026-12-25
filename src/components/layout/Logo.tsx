import Image from 'next/image';
import Link from 'next/link';

const PICTURE = { src: '/images/logo.png', width: 411, height: 344 };

/** The cart beside the name. The words in the picture are too small to read at this size. */
export function Logo() {
  return (
    <Link href="/" className="display inline-flex shrink-0 items-center gap-2 text-[22px] font-bold sm:text-[26px]">
      <Image {...PICTURE} alt="" loading="eager" className="h-10 w-auto lg:h-12" />
      EaseShopping
    </Link>
  );
}

/** The whole logo, large enough to read. */
export function LargeLogo() {
  return (
    <Link href="/" className="inline-block">
      <Image {...PICTURE} alt="EaseShopping" className="h-28 w-auto" />
    </Link>
  );
}
