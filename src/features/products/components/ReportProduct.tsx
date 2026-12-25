'use client';

import { useState, type FormEvent } from 'react';
import { FaFlag } from 'react-icons/fa';
import { Button } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { useLoginRedirect } from '@/features/auth/useLoginRedirect';
import { useUser } from '@/features/auth/useUser';
import { notify } from '@/lib/notify';
import { useReportProductMutation } from '../productsApi';

export function ReportProduct({ productSlug }: { productSlug: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [report, { isLoading }] = useReportProductMutation();
  const askToLogIn = useLoginRedirect();
  const user = useUser();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const request = report({ productSlug, title: String(form.get('title')), note: String(form.get('note')) }).unwrap();
    if (await notify(request, 'Thank you. We will look at this product')) setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => (user ? setIsOpen(true) : askToLogIn('Log in to report a product'))}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink hover:underline"
      >
        <FaFlag aria-hidden /> Report this product
      </button>
      {isOpen && (
        <Modal title="Report this product" onClose={() => setIsOpen(false)}>
          <form onSubmit={submit} className="space-y-4">
            <TextField label="What is wrong?" name="title" required maxLength={200} />
            <TextArea label="Details" name="note" required maxLength={2000} />
            <Button type="submit" disabled={isLoading} className="w-full">
              Send report
            </Button>
          </form>
        </Modal>
      )}
    </>
  );
}
