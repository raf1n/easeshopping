import type { OrderDetails, OrderStatus } from '@/types/api';

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending',
  in_progress: 'On its way',
  delivered: 'Delivered',
  completed: 'Completed',
  declined: 'Declined',
  cancelled: 'Cancelled',
};

export const PAYMENT_METHOD_LABELS: Record<OrderDetails['paymentMethod'], string> = {
  cod: 'Cash on delivery',
  ssl: 'Online payment',
  bKash: 'bKash',
};

/** A product can be reviewed once it has arrived. */
export const canReview = (status: OrderStatus) => status === 'delivered' || status === 'completed';
