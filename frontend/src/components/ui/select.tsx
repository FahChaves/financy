import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const Select = SelectPrimitive.Root;

type SelectTriggerProps = ComponentProps<typeof SelectPrimitive.Trigger> & {
  placeholder?: string;
  invalid?: boolean;
};

export function SelectTrigger({ className, placeholder, invalid, ...props }: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      data-invalid={invalid || undefined}
      className={cn(
        'flex h-12 w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 text-left text-base text-gray-800 outline-none transition-colors',
        'focus:border-brand-base data-[state=open]:border-brand-base data-invalid:border-danger data-placeholder:text-gray-400',
        className,
      )}
      {...props}
    >
      <span className="truncate">
        <SelectPrimitive.Value placeholder={placeholder} />
      </span>
      <SelectPrimitive.Icon>
        <ChevronDown className="size-4 text-gray-500" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectContent({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position="popper"
        sideOffset={4}
        className={cn(
          'z-50 max-h-72 w-(--radix-select-trigger-width) overflow-hidden rounded-lg border border-gray-200 bg-white p-1 shadow-md',
          className,
        )}
        {...props}
      >
        <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'relative flex h-9 cursor-pointer items-center rounded-md pr-8 pl-3 text-base text-gray-800 outline-none select-none data-highlighted:bg-gray-100 data-[state=checked]:font-medium',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-2">
        <Check className="size-4 text-success" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
