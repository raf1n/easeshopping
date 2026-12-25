import { OrderPage } from '@/features/orders/components/OrderPage';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <OrderPage slug={decodeURIComponent((await params).slug)} />;
}
