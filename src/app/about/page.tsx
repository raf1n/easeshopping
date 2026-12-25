import { ButtonLink } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { Picture } from '@/components/ui/Picture';
import { ServicePromises } from '@/features/home/components/ServicePromises';
import { pageMetadata } from '@/lib/pageMetadata';

export const generateMetadata = () => pageMetadata('About Us', { title: 'About us' });

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About us" />
      <div className="shell space-y-16">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <section className="space-y-5 text-lg leading-relaxed">
            <h2 className="display text-3xl md:text-4xl">Many sellers, one shop</h2>
            <p>
              EaseShopping brings products from different sellers together. You fill one cart, pay once, and follow
              everything from one account. Sellers get their own shop page, and tools for products, stock, orders and
              payments.
            </p>
            <p>
              It began as a project by a team of seven, and was later rebuilt by one of its members as a portfolio
              project.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="/products">See the products</ButtonLink>
              <ButtonLink href="/become-seller" variant="outline">
                Become a seller
              </ButtonLink>
            </div>
          </section>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-surface">
            <Picture
              src="/demo/slide_fashion.jpg"
              alt="Jamdani sarees in many colours, hung side by side in a shop"
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ServicePromises />
      </div>
    </>
  );
}
