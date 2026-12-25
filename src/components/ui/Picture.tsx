import Image, { type ImageProps } from 'next/image';
import { SITE_URL } from '@/lib/config';
import { IMAGE_HOSTS } from '@/lib/imageHosts';

type PictureProps = Omit<ImageProps, 'src'> & { src: string | null | undefined };

/** Products and shops can hold picture addresses from anywhere, or none at all. */
export function Picture({ src, alt, className = '', ...props }: PictureProps) {
  if (!src || !/^(https:\/\/|http:\/\/|\/)/.test(src)) {
    return <span aria-hidden className={`absolute inset-0 bg-line ${className}`} />;
  }
  const address = src.startsWith(`${SITE_URL}/`) ? src.slice(SITE_URL.length) : src;
  return <Image src={address} alt={alt} unoptimized={!isResizable(address)} className={className} {...props} />;
}

function isResizable(src: string): boolean {
  if (src.startsWith('/')) return true;
  return URL.canParse(src) && src.startsWith('https:') && IMAGE_HOSTS.includes(new URL(src).hostname);
}
