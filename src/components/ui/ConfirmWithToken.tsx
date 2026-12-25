import { errorMessage } from '@/lib/errorMessage';
import { Button, ButtonLink } from './Button';

interface ConfirmWithTokenProps {
  label: string;
  doneText: string;
  next: { href: string; label: string };
  request: { isLoading: boolean; isSuccess: boolean; error?: unknown };
  onConfirm: () => void;
}

/** One button for an emailed link. Mail programs open links by themselves, so nothing happens before the click. */
export function ConfirmWithToken({ label, doneText, next, request, onConfirm }: ConfirmWithTokenProps) {
  if (request.isSuccess) {
    return (
      <div role="status" className="flex flex-col items-center gap-6 text-center">
        <p>{doneText}</p>
        <ButtonLink href={next.href}>{next.label}</ButtonLink>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-center">
      <Button onClick={onConfirm} disabled={request.isLoading} className="h-12 w-full">
        {label}
      </Button>
      {Boolean(request.error) && (
        <p role="alert" className="text-sm text-danger">
          {errorMessage(request.error)}
        </p>
      )}
    </div>
  );
}
