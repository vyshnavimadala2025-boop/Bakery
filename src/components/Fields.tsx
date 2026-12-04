import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/utils/format';

interface Wrap {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  className?: string;
  optional?: boolean;
}

function FieldShell({ label, name, error, hint, className, optional, children }: Wrap & { children: ReactNode }) {
  return (
    <div className={cn('flex flex-col', className)}>
      <label htmlFor={name} className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-charcoal/60">
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal text-charcoal/40">(optional)</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="e"
            id={`${name}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-xs text-red-800"
          >
            {error}
          </motion.p>
        ) : hint ? (
          <p className="mt-2 text-xs text-charcoal/45">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function TextField({ label, name, error, hint, className, optional, ...rest }: Wrap & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell {...{ label, name, error, hint, className, optional }}>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn('field', error && 'field-error')}
        {...rest}
      />
    </FieldShell>
  );
}

export function SelectField({
  label, name, error, hint, className, optional, options, placeholder = 'Select', ...rest
}: Wrap & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[]; placeholder?: string }) {
  return (
    <FieldShell {...{ label, name, error, hint, className, optional }}>
      <select
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn('field cursor-pointer appearance-none bg-[length:12px] bg-[right_2px_center] bg-no-repeat pr-6', error && 'field-error')}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23302A26' stroke-opacity='.5' stroke-width='1.2'/%3E%3C/svg%3E\")",
        }}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </FieldShell>
  );
}

export function TextAreaField({ label, name, error, hint, className, optional, ...rest }: Wrap & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell {...{ label, name, error, hint, className, optional }}>
      <textarea
        id={name}
        name={name}
        rows={3}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn('field resize-none', error && 'field-error')}
        {...rest}
      />
    </FieldShell>
  );
}
