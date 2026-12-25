'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { errorMessage } from '@/lib/errorMessage';
import type { Coupon } from '@/types/api';
import { useLazyFindCouponQuery } from '../checkoutApi';
import { couponProblem } from '../couponProblem';

interface CouponFormProps {
  coupon: Coupon | null;
  subTotal: number;
  onChange: (coupon: Coupon | null) => void;
}

/** Not a form element, because it sits inside the checkout form. */
export function CouponForm({ coupon, subTotal, onChange }: CouponFormProps) {
  const [code, setCode] = useState('');
  const [problem, setProblem] = useState<string | null>(null);
  const [findCoupon, { isFetching }] = useLazyFindCouponQuery();

  const apply = async () => {
    if (!code.trim()) return;
    try {
      const found = await findCoupon(code.trim()).unwrap();
      const reason = found ? couponProblem(found, subTotal) : 'This coupon does not exist';
      setProblem(reason);
      if (!reason) onChange(found);
    } catch (error) {
      setProblem(errorMessage(error));
    }
  };

  if (coupon) {
    return (
      <p className="flex items-center justify-between rounded-lg bg-white px-4 py-3">
        Coupon {coupon.code}
        <button type="button" onClick={() => onChange(null)} className="font-semibold underline">
          Remove
        </button>
      </p>
    );
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          aria-label="Coupon code"
          placeholder="Coupon code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            apply();
          }}
          className="h-11 min-w-0 flex-1 rounded-lg border border-line bg-white px-4"
        />
        <Button onClick={apply} disabled={isFetching}>
          Apply
        </Button>
      </div>
      {problem && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {problem}
        </p>
      )}
    </div>
  );
}
