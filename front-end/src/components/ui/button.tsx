import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-base/40 disabled:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-brand-base text-white hover:bg-brand-dark disabled:opacity-50',
        outline:
          'border border-gray-300 bg-white text-gray-700 hover:bg-gray-200 disabled:text-gray-400 disabled:border-gray-200',
        link: 'h-auto! px-0! text-brand-base hover:underline',
      },
      size: {
        sm: 'h-9 px-3 text-sm [&_svg]:size-4',
        md: 'h-12 px-4 text-base [&_svg]:size-4',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

const iconButtonVariants = cva(
  'inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-gray-300 bg-white transition-colors outline-none hover:bg-gray-200 focus-visible:ring-2 focus-visible:ring-brand-base/40 disabled:pointer-events-none disabled:border-gray-200 disabled:opacity-50 [&_svg]:size-4',
  {
    variants: {
      variant: {
        default: 'text-gray-700',
        danger: 'text-danger',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

type IconButtonProps = ComponentProps<'button'> &
  VariantProps<typeof iconButtonVariants> & { 'aria-label': string };

export function IconButton({ className, variant, ...props }: IconButtonProps) {
  return (
    <button type="button" className={cn(iconButtonVariants({ variant }), className)} {...props} />
  );
}

/** Botão numérico da paginação (Default / Hover / Active / Disabled). */
export function PaginationButton({
  active,
  className,
  ...props
}: ComponentProps<'button'> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-lg border text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-base/40 disabled:pointer-events-none disabled:border-gray-200 disabled:text-gray-300 [&_svg]:size-4',
        active
          ? 'pointer-events-none border-brand-base bg-brand-base text-white'
          : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-200',
        className,
      )}
      {...props}
    />
  );
}
