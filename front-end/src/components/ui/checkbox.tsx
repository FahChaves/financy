import { Check } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Checkbox({ className, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <span className={cn('relative inline-flex size-4 shrink-0', className)}>
      <input
        type="checkbox"
        className="peer size-4 cursor-pointer appearance-none rounded border border-gray-300 bg-white transition-colors checked:border-brand-base checked:bg-brand-base focus-visible:ring-2 focus-visible:ring-brand-base/40 focus-visible:outline-none"
        {...props}
      />
      <Check className="pointer-events-none absolute inset-0 m-auto size-3 text-white opacity-0 peer-checked:opacity-100" />
    </span>
  );
}
