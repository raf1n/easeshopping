import { ButtonLink } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { ServicePromises } from '@/features/home/components/ServicePromises';
import { pageMetadata } from '@/lib/pageMetadata';

export const generateMetadata = () => pageMetadata('About Us', { title: 'About us' });

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About us" />
      <div className="shell space-y-10">
        <section className="mx-auto max-w-3xl space-y-5 text-center leading-8 text-muted">
          <h2 className="text-2xl font-semibold text-ink">Many sellers, one shop</h2>
          <p>
            EaseShopping brings products from different sellers together. You fill one cart, pay once, and follow
            everything from one account. Sellers get their own shop page, and tools for products, stock, orders and
            payments.
          </p>
          <p>
            It began as a project by a team of seven, and was later rebuilt by one of its members as a portfolio project.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/products">See the products</ButtonLink>
            <ButtonLink href="/become-seller" variant="outline">
              Become a seller
            </ButtonLink>
          </div>
        </section>
        <ServicePromises />
      </div>
    </>
  );
}
