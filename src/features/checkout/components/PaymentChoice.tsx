import Image from 'next/image';
import { TextField } from '@/components/ui/Field';
import type { NewOrder } from '@/types/api';

export type PaymentMethod = NewOrder['paymentMethod'];

const METHODS: { value: PaymentMethod; label: string; image?: string }[] = [
  { value: 'cod', label: 'Cash on delivery' },
  { value: 'ssl', label: 'Card or mobile banking', image: '/images/sslcommerze.png' },
  { value: 'bKash', label: 'bKash', image: '/images/bkash_logo.png' },
];

interface PaymentChoiceProps {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

/** Form fields: `paymentMethod`, and `transactionId` for bKash. */
export function PaymentChoice({ value, onChange }: PaymentChoiceProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="mb-3 font-semibold">Payment</legend>
      {METHODS.map((method) => (
        <label
          key={method.value}
          className="flex min-h-14 cursor-pointer items-center gap-3 border border-line px-4 py-2 text-sm font-medium has-checked:border-brand has-checked:bg-surface"
        >
          <input
            type="radio"
            name="paymentMethod"
            value={method.value}
            checked={value === method.value}
            onChange={() => onChange(method.value)}
            className="size-4 accent-ink"
          />
          {method.label}
          {method.image && <Image src={method.image} alt="" width={90} height={28} className="ml-auto h-7 w-auto object-contain" />}
        </label>
      ))}
      {value === 'bKash' && (
        <TextField
          label="bKash transaction ID"
          name="transactionId"
          hint="Send the total with bKash first, then enter its transaction ID here. We check it by hand."
          maxLength={100}
          required
        />
      )}
    </fieldset>
  );
}
