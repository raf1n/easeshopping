import type { Metadata } from 'next';
import { FiPlus } from 'react-icons/fi';
import { ButtonLink } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';

export const metadata: Metadata = { title: 'Questions and answers' };

const QUESTIONS = [
  { question: 'How can I pay?', answer: 'With cash on delivery, online by card or mobile banking, or with bKash.' },
  { question: 'What does delivery cost?', answer: 'There is one price for each order, however many products or sellers it has. You see it at checkout.' },
  { question: 'Where is my order?', answer: 'Open your account and choose orders. Each order shows whether it is pending, on its way or delivered.' },
  { question: 'How do I use a coupon?', answer: 'Enter its code at checkout. Some coupons need a smallest order amount.' },
  { question: 'Why can I not write a review?', answer: 'You can review a product after it was delivered to you. The button is on the order’s page.' },
  { question: 'I did not get the email to confirm my address.', answer: 'Look in your spam folder. If it is not there, try to log in, and we offer to send the link again.' },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader title="Questions and answers" />
      <div className="shell">
        <div className="max-w-3xl">
          {QUESTIONS.map(({ question, answer }) => (
            <details key={question} className="group border-t border-line">
              <summary className="flex list-none items-center justify-between gap-6 py-5 text-xl font-medium [&::-webkit-details-marker]:hidden">
                {question}
                <FiPlus aria-hidden className="shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-[65ch] pb-6 text-lg leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
          <p className="border-t border-line pt-8">
            <ButtonLink href="/contact" variant="outline">Ask something else</ButtonLink>
          </p>
        </div>
      </div>
    </>
  );
}
