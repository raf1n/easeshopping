import { useId, type ComponentProps, type ReactNode } from 'react';

const CONTROL =
  'w-full rounded-lg border border-line bg-white px-4 text-base outline-none focus:border-ink disabled:bg-surface disabled:text-muted';

interface FieldProps {
  label: string;
  hint?: string;
}

function Labelled({ id, label, hint, required, children }: FieldProps & { id: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="mb-2 block text-sm text-muted">
        {label}
        {required && <span aria-hidden> *</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}

export function TextField({ label, hint, className = '', ...props }: FieldProps & ComponentProps<'input'>) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} required={props.required}>
      <input id={id} className={`${CONTROL} h-12 ${className}`} {...props} />
    </Labelled>
  );
}

export function TextArea({ label, hint, className = '', ...props }: FieldProps & ComponentProps<'textarea'>) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} required={props.required}>
      <textarea id={id} rows={4} className={`${CONTROL} py-3 ${className}`} {...props} />
    </Labelled>
  );
}

export function SelectField({ label, hint, className = '', ...props }: FieldProps & ComponentProps<'select'>) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} required={props.required}>
      <select id={id} className={`${CONTROL} h-12 pr-10 ${className}`} {...props} />
    </Labelled>
  );
}
