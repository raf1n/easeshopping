import { ButtonLink } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { SUPPORT_EMAIL } from '@/lib/config';
import { pageMetadata } from '@/lib/pageMetadata';

export const generateMetadata = () => pageMetadata('Contact Us', { title: 'Contact' });

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" />
      <div className="shell">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-5 bg-white p-10 text-center">
          <h2 className="text-xl font-semibold">How can we help?</h2>
          <p className="leading-7 text-muted">
            Many answers are on the questions page. For an order, please have its number ready. You find it in your
            account.
          </p>
          {SUPPORT_EMAIL && (
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline">
              {SUPPORT_EMAIL}
            </a>
          )}
          <ButtonLink href="/faq">Questions and answers</ButtonLink>
        </div>
      </div>
    </>
  );
}
