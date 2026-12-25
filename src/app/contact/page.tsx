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
        <div className="flex max-w-xl flex-col items-start gap-5">
          <h2 className="display text-2xl">How can we help?</h2>
          <p className="text-lg leading-relaxed text-muted">
            Many answers are on the questions page. For an order, please have its number ready. You find it in your
            account.
          </p>
          {SUPPORT_EMAIL && (
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-xl font-semibold underline underline-offset-4">
              {SUPPORT_EMAIL}
            </a>
          )}
          <ButtonLink href="/faq" variant="dark">Questions and answers</ButtonLink>
        </div>
      </div>
    </>
  );
}
