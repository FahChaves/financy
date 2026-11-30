import { CircleDashed } from 'lucide-react';
import { type CategoryStyleSource, getCategoryColor, getCategoryIcon } from '@/lib/category-style';
import { cn } from '@/lib/utils';

export function CategoryIcon({
  category,
  className,
}: {
  category?: CategoryStyleSource | null;
  className?: string;
}) {
  const box = 'flex size-10 shrink-0 items-center justify-center rounded-lg [&_svg]:size-4';

  if (!category) {
    return (
      <span className={cn(box, 'bg-gray-200 text-gray-500', className)}>
        <CircleDashed />
      </span>
    );
  }

  const Icon = getCategoryIcon(category.icon);
  const color = getCategoryColor(category.color);
  return (
    <span className={cn(box, color.bg, color.base, className)}>
      <Icon />
    </span>
  );
}
