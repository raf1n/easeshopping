import type { Metadata } from 'next';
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
        <div className="mx-auto max-w-3xl space-y-3">
          {QUESTIONS.map(({ question, answer }) => (
            <details key={question} className="bg-white">
              <summary className="p-5 font-medium">{question}</summary>
              <p className="px-5 pb-5 leading-7 text-muted">{answer}</p>
            </details>
          ))}
          <p className="pt-6 text-center">
            <ButtonLink href="/contact">Ask something else</ButtonLink>
          </p>
        </div>
      </div>
    </>
  );
}
