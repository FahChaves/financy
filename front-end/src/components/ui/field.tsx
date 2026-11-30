import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Label } from './label';

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  helper?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Label + controle + helper. O label acompanha o estado do controle, como no Style Guide:
 * verde quando focado, vermelho com erro.
 */
export function Field({ label, htmlFor, error, helper, className, children }: FieldProps) {
  return (
    <div
      data-invalid={error ? true : undefined}
      className={cn('group/field flex flex-col gap-2', className)}
    >
      <Label
        htmlFor={htmlFor}
        className="group-focus-within/field:text-brand-base group-data-invalid/field:text-danger"
      >
        {label}
      </Label>
      {children}
      {error ? (
        <span className="text-xs text-danger">{error}</span>
      ) : (
        helper && <span className="text-xs text-gray-500">{helper}</span>
      )}
    </div>
  );
}
