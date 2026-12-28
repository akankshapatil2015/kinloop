import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';

type FieldOptions = {
  label: string;
  /** Shown under the control and linked to it, so screen readers read it too. */
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
};

/**
 * Wires a label, hint and error to one control: the label's `htmlFor`, plus
 * `aria-invalid` and `aria-describedby` on the control. An id is generated
 * when none is given, so a label can never end up pointing at nothing.
 */
function useField({ id, error, hint, optional }: FieldOptions & { id?: string }) {
  const generated = useId();
  const fieldId = id ?? generated;
  const errorId = error ? `${fieldId}-error` : undefined;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return {
    fieldId,
    errorId,
    hintId,
    controlProps: {
      id: fieldId,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': describedBy,
      'aria-required': optional ? undefined : true,
    },
  };
}

function FieldShell({
  fieldId,
  errorId,
  hintId,
  label,
  error,
  hint,
  optional,
  children,
}: FieldOptions & { fieldId: string; errorId?: string; hintId?: string; children: ReactNode }) {
  return (
    <div className='space-y-2'>
      <label htmlFor={fieldId} className='block text-sm font-semibold text-white/90'>
        {label}
        {optional && <span className='font-normal text-white/70'> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={errorId} className='text-sm text-danger'>
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className='text-xs text-white/70'>
          {hint}
        </p>
      )}
    </div>
  );
}

const controlClass = (error?: string, extra = '') =>
  `input-base ${error ? 'input-error' : ''} ${extra}`.trim();

export function Input({
  label,
  error,
  hint,
  optional,
  id,
  className,
  ...props
}: FieldOptions & InputHTMLAttributes<HTMLInputElement>) {
  const field = useField({ id, label, error, hint, optional });
  return (
    <FieldShell {...field} label={label} error={error} hint={hint} optional={optional}>
      <input {...props} {...field.controlProps} className={controlClass(error, className)} />
    </FieldShell>
  );
}

export function Select({
  label,
  error,
  hint,
  optional,
  id,
  className,
  children,
  ...props
}: FieldOptions & SelectHTMLAttributes<HTMLSelectElement>) {
  const field = useField({ id, label, error, hint, optional });
  return (
    <FieldShell {...field} label={label} error={error} hint={hint} optional={optional}>
      <select {...props} {...field.controlProps} className={controlClass(error, className)}>
        {children}
      </select>
    </FieldShell>
  );
}

export function TextArea({
  label,
  error,
  hint,
  optional,
  id,
  className,
  ...props
}: FieldOptions & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const field = useField({ id, label, error, hint, optional });
  return (
    <FieldShell {...field} label={label} error={error} hint={hint} optional={optional}>
      <textarea
        {...props}
        {...field.controlProps}
        className={controlClass(error, `resize-none ${className ?? ''}`)}
      />
    </FieldShell>
  );
}
