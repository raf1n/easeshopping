import type { OrderStatus } from '@/types/api';

const STEPS = ['Ordered', 'On its way', 'Delivered'];

/** The last step an order has reached. A declined or cancelled order has no steps. */
const REACHED: Partial<Record<OrderStatus, number>> = { pending: 0, in_progress: 1, delivered: 2, completed: 2 };

export function OrderProgress({ status }: { status: OrderStatus }) {
  const reached = REACHED[status];
  if (reached === undefined) return null;
  return (
    <ol aria-label="Progress of the order" className="grid grid-cols-3 gap-1.5 print:hidden">
      {STEPS.map((step, index) => (
        <li key={step} aria-current={index === reached ? 'step' : undefined} className="group">
          <span aria-hidden className={`block h-1.5 rounded-full ${index <= reached ? 'bg-brand' : 'bg-line'}`} />
          <span className="mt-2 block text-sm text-muted group-aria-[current]:font-semibold group-aria-[current]:text-ink">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
