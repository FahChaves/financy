import { initials } from '@/lib/format';
import { cn } from '@/lib/utils';

export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-300 text-sm text-gray-800',
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
