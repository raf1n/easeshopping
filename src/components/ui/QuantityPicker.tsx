import { FiMinus, FiPlus } from 'react-icons/fi';

interface QuantityPickerProps {
  value: number;
  max: number;
  disabled?: boolean;
  onChange: (quantity: number) => void;
}

export function QuantityPicker({ value, max, disabled, onChange }: QuantityPickerProps) {
  return (
    <div role="group" aria-label="Quantity" className="flex h-12 w-32 items-center justify-between rounded-lg border border-line bg-white">
      <button
        type="button"
        aria-label="One less"
        disabled={disabled || value <= 1}
        onClick={() => onChange(value - 1)}
        className="grid h-full w-10 place-items-center disabled:opacity-30"
      >
        <FiMinus />
      </button>
      <span aria-live="polite" className="tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="One more"
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
        className="grid h-full w-10 place-items-center disabled:opacity-30"
      >
        <FiPlus />
      </button>
    </div>
  );
}
