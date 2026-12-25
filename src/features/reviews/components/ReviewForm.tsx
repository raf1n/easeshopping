'use client';

import type { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextArea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { StarsInput } from '@/components/ui/Stars';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import type { OrderedProduct } from '@/types/api';
import { useAddReviewMutation } from '../reviewsApi';

interface ReviewFormProps {
  product: Pick<OrderedProduct, 'slug' | 'productName'>;
  orderSlug: string;
  onClose: () => void;
}

export function ReviewForm({ product, orderSlug, onClose }: ReviewFormProps) {
  const [addReview, { isLoading }] = useAddReviewMutation();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { rating, message = '' } = formValues(event.currentTarget);
    const review = { productSlug: product.slug, orderSlug, message, rating: Number(rating) };
    if (await notify(addReview(review).unwrap(), 'Thank you for your review')) onClose();
  };

  return (
    <Modal title={`Review ${product.productName}`} onClose={onClose}>
      <form onSubmit={submit} className="space-y-5">
        <StarsInput name="rating" />
        <TextArea label="Your review" name="message" maxLength={2000} required />
        <Button type="submit" disabled={isLoading} className="w-full">
          Send review
        </Button>
      </form>
    </Modal>
  );
}
