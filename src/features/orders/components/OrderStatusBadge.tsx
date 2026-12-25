import type { OrderStatus } from '@/types/api';
import { ORDER_STATUS_LABELS } from '../orderLabels';

const DOTS: Record<OrderStatus, string> = {
  pending: 'bg-brand',
  in_progress: 'bg-sky-600',
  delivered: 'bg-green-700',
  completed: 'bg-green-700',
  declined: 'bg-danger',
  cancelled: 'bg-danger',
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className="inline-flex items-center gap-2 font-medium whitespace-nowrap">
      <span aria-hidden className={`size-2 rounded-full ${DOTS[status]}`} />
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
