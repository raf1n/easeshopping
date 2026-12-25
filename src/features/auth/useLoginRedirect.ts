import { usePathname, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import toast from 'react-hot-toast';

/** Sends a visitor to the login page, and back here afterwards. */
export function useLoginRedirect() {
  const router = useRouter();
  const pathname = usePathname();
  return useCallback(
    (message: string) => {
      toast(message);
      router.push(`/login?next=${encodeURIComponent(pathname)}`);
    },
    [router, pathname],
  );
}
