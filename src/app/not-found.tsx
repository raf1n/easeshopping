import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="shell flex flex-col items-start gap-5 py-20 md:py-28">
      <h1 className="display text-4xl md:text-6xl">This page does not exist</h1>
      <p className="text-lg text-muted">It may have been moved, or the product is no longer sold.</p>
      <ButtonLink href="/products">See all products</ButtonLink>
    </div>
  );
}
