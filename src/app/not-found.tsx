import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="shell flex flex-col items-center gap-5 py-24 text-center">
      <h1 className="text-3xl font-semibold">This page does not exist</h1>
      <p className="text-muted">It may have been moved, or the product is no longer sold.</p>
      <ButtonLink href="/products">See all products</ButtonLink>
    </div>
  );
}
