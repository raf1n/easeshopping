import type { OrderStatus } from '@/types/api';
import { ORDER_STATUS_LABELS } from '../orderLabels';

const COLORS: Record<OrderStatus, string> = {
  pending: 'bg-amber-100 text-amber-900',
  in_progress: 'bg-sky-100 text-sky-900',
  delivered: 'bg-green-100 text-green-900',
  completed: 'bg-green-100 text-green-900',
  declined: 'bg-red-100 text-red-900',
  cancelled: 'bg-red-100 text-red-900',
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${COLORS[status]}`}>
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
