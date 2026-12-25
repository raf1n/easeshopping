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
    <form onSubmit={submit} className="flex w-full max-w-[540px]">
      <input
        type="email"
        name="email"
        required
        aria-label="Email address"
        placeholder="Email address"
        className="h-14 min-w-0 flex-1 bg-white px-5 text-sm text-ink"
      />
      <button type="submit" disabled={isLoading} className="bg-brand px-6 text-sm font-semibold text-ink disabled:opacity-60">
        Subscribe
      </button>
    </form>
  );
}
