'use client';

import { ConfirmWithToken } from '@/components/ui/ConfirmWithToken';
import { useUnsubscribeMutation } from '../newsletterApi';

export function Unsubscribe({ token }: { token: string }) {
  const [unsubscribe, request] = useUnsubscribeMutation();
  return (
    <ConfirmWithToken
      label="Unsubscribe"
      doneText="You will not get our newsletter any more."
      next={{ href: '/', label: 'Go to the shop' }}
      request={request}
      onConfirm={() => unsubscribe({ token })}
    />
  );
}
