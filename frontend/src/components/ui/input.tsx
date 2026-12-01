import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type InputProps = ComponentProps<'input'> & {
  icon?: ReactNode;
  prefix?: string;
  rightSlot?: ReactNode;
  invalid?: boolean;
};

/**
 * Estados (Style Guide): Empty (ícone cinza claro), Active (borda e ícone verdes),
 * Filled (ícone escuro), Error (ícone vermelho) e Disabled.
 */
export function Input({ className, icon, prefix, rightSlot, invalid, ...props }: InputProps) {
  return (
    <div
      data-invalid={invalid || undefined}
      className={cn(
        'group flex h-12 w-full items-center gap-3 rounded-lg border border-gray-300 bg-white px-3 transition-colors',
        'focus-within:border-brand-base data-invalid:border-danger',
        'has-disabled:border-gray-200 has-disabled:bg-white',
        className,
      )}
    >
      {icon && (
        <span
          className={cn(
            'text-gray-400 [&_svg]:size-4',
            'group-has-[input:not(:placeholder-shown)]:text-gray-800',
            'group-focus-within:text-brand-base! group-data-invalid:text-danger!',
            'group-has-disabled:text-gray-400!',
          )}
        >
          {icon}
        </span>
      )}
      {prefix && <span className="text-base text-gray-800">{prefix}</span>}
      <input
        className="h-full min-w-0 flex-1 bg-transparent text-base text-gray-800 outline-none placeholder:text-gray-400 disabled:cursor-not-allowed disabled:text-gray-500"
        aria-invalid={invalid || undefined}
        {...props}
      />
      {rightSlot}
    </div>
  );
}
