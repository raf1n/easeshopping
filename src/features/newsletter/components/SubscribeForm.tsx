'use client';

import type { FormEvent } from 'react';
import { notify } from '@/lib/notify';
import { useSubscribeMutation } from '../newsletterApi';

export function SubscribeForm() {
  const [subscribe, { isLoading }] = useSubscribeMutation();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get('email'));
    if (await notify(subscribe({ email }).unwrap(), 'You are subscribed')) form.reset();
  };

  return (
    <form onSubmit={submit} className="flex w-full max-w-[480px] gap-2">
      <input
        type="email"
        name="email"
        required
        aria-label="Email address"
        placeholder="Email address"
        className="h-12 min-w-0 flex-1 rounded-lg border border-line bg-white px-4"
      />
      <button type="submit" disabled={isLoading} className="rounded-lg bg-ink px-6 font-semibold text-white hover:bg-[#3a3a35] disabled:opacity-60">
        Subscribe
      </button>
    </form>
  );
}
