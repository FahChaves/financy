import { type CategoryStyleSource, getCategoryColor } from '@/lib/category-style';
import { cn } from '@/lib/utils';

const tagBase = 'inline-flex max-w-full items-center rounded-full px-3 py-1 text-sm font-medium';

export function CategoryTag({
  category,
  className,
}: {
  category: CategoryStyleSource & { name: string };
  className?: string;
}) {
  const color = getCategoryColor(category.color);
  return (
    <span className={cn(tagBase, color.bg, color.text, className)}>
      <span className="truncate">{category.name}</span>
    </span>
  );
}

export function UncategorizedTag({ className }: { className?: string }) {
  return <span className={cn(tagBase, 'bg-gray-200 text-gray-700', className)}>Sem categoria</span>;
}
