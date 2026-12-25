'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { Loading } from '@/components/ui/Status';
import { useAppSelector } from '@/store/hooks';
import { selectIsSessionReady, type SessionUser } from '../sessionSlice';
import { useUser } from '../useUser';

/** Shows its content to signed-in customers only. Everyone else goes to the login page. */
export function RequireLogin({ children }: { children: (user: SessionUser) => ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useUser();
  const isReady = useAppSelector(selectIsSessionReady);

  useEffect(() => {
    if (isReady && !user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [isReady, user, router, pathname]);

  return user ? children(user) : <Loading />;
}
