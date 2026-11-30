import { CircleArrowDown, CircleArrowUp } from 'lucide-react';
import type { TransactionType } from '@/graphql/types';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';

/** Componente "Type" do Style Guide: Entrada / Saída. */
export function TransactionTypeLabel({ type }: { type: TransactionType }) {
  const income = type === 'INCOME';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-sm font-medium',
        income ? 'text-success' : 'text-danger',
      )}
    >
      {income ? <CircleArrowUp className="size-4" /> : <CircleArrowDown className="size-4" />}
      {income ? 'Entrada' : 'Saída'}
    </span>
  );
}

export function TransactionAmount({
  type,
  amount,
  withIcon = false,
  className,
}: {
  type: TransactionType;
  amount: number;
  withIcon?: boolean;
  className?: string;
}) {
  const income = type === 'INCOME';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-gray-800',
        className,
      )}
    >
      {income ? '+ ' : '- '}
      {formatCurrency(amount)}
      {withIcon &&
        (income ? (
          <CircleArrowUp className="size-4 text-brand-base" />
        ) : (
          <CircleArrowDown className="size-4 text-red-base" />
        ))}
    </span>
  );
}
