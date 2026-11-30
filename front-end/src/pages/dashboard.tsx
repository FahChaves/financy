import {
  ChevronRight,
  CircleArrowDown,
  CircleArrowUp,
  Plus,
  ReceiptText,
  Tags,
  Wallet,
} from 'lucide-react';
import { type ReactNode, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CategoryIcon } from '@/components/category-icon';
import { CategoryTag, UncategorizedTag } from '@/components/category-tag';
import { EmptyState } from '@/components/empty-state';
import { Loading } from '@/components/loading';
import { SummaryCard } from '@/components/summary-card';
import { TransactionDialog } from '@/components/transaction-dialog';
import { TransactionAmount } from '@/components/transaction-type';
import { Card } from '@/components/ui/card';
import { useCategories, useTransactions } from '@/hooks/use-data';
import { formatCurrency, formatDate } from '@/lib/format';
import { categoryTotal, summarize } from '@/lib/summary';

const RECENT_LIMIT = 5;
const CATEGORY_LIMIT = 5;

export function DashboardPage() {
  const { transactions, loading: loadingTransactions } = useTransactions();
  const { categories, loading: loadingCategories } = useCategories();
  const [dialogOpen, setDialogOpen] = useState(false);

  const summary = useMemo(() => summarize(transactions), [transactions]);
  const recent = transactions.slice(0, RECENT_LIMIT);
  const topCategories = useMemo(
    () =>
      [...categories]
        .sort((a, b) => b.transactions.length - a.transactions.length)
        .slice(0, CATEGORY_LIMIT),
    [categories],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <SummaryCard
        icon={<Wallet className="text-purple-base" />}
        label="Saldo total"
        value={formatCurrency(summary.balance)}
      />
      <SummaryCard
        icon={<CircleArrowUp className="text-brand-base" />}
        label="Receitas do mês"
        value={formatCurrency(summary.monthIncome)}
      />
      <SummaryCard
        icon={<CircleArrowDown className="text-red-base" />}
        label="Despesas do mês"
        value={formatCurrency(summary.monthExpense)}
      />

      {/* Transações recentes */}
      <Card className="self-start overflow-hidden lg:col-span-2">
        <CardHeader title="Transações recentes" linkTo="/transactions" linkLabel="Ver todas" />

        {loadingTransactions ? (
          <Loading />
        ) : recent.length === 0 ? (
          <EmptyState
            icon={<ReceiptText />}
            title="Nenhuma transação ainda"
            description="Registre sua primeira receita ou despesa."
          />
        ) : (
          <ul>
            {recent.map((t) => (
              <li key={t.id} className="flex items-center gap-4 border-b border-gray-200 px-6 py-4">
                <CategoryIcon category={t.category} />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-base font-medium text-gray-800">
                    {t.description}
                  </span>
                  <span className="text-sm text-gray-600">{formatDate(t.date)}</span>
                </div>
                <div className="hidden w-40 justify-center sm:flex">
                  {t.category ? <CategoryTag category={t.category} /> : <UncategorizedTag />}
                </div>
                <TransactionAmount
                  type={t.type}
                  amount={t.amount}
                  withIcon
                  className="w-36 justify-end"
                />
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={() => setDialogOpen(true)}
          className="flex w-full items-center justify-center gap-2 px-6 py-5 text-sm font-medium text-brand-base hover:bg-gray-100"
        >
          <Plus className="size-4" /> Nova transação
        </button>
      </Card>

      {/* Categorias */}
      <Card className="self-start overflow-hidden">
        <CardHeader title="Categorias" linkTo="/categories" linkLabel="Gerenciar" />

        {loadingCategories ? (
          <Loading />
        ) : topCategories.length === 0 ? (
          <EmptyState icon={<Tags />} title="Nenhuma categoria ainda" />
        ) : (
          <ul className="flex flex-col gap-5 p-6">
            {topCategories.map((c) => (
              <li key={c.id} className="flex items-center gap-3">
                <CategoryTag category={c} className="min-w-0" />
                <span className="ml-auto text-sm whitespace-nowrap text-gray-600">
                  {c.transactions.length} {c.transactions.length === 1 ? 'item' : 'itens'}
                </span>
                <span className="w-24 text-right text-sm font-semibold whitespace-nowrap text-gray-800">
                  {formatCurrency(categoryTotal(c))}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <TransactionDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}

function CardHeader({
  title,
  linkTo,
  linkLabel,
}: {
  title: string;
  linkTo: string;
  linkLabel: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
      <h2 className="text-xs font-medium tracking-wider text-gray-500 uppercase">{title}</h2>
      <Link
        to={linkTo}
        className="flex items-center gap-1 text-sm font-medium text-brand-base hover:underline"
      >
        {linkLabel} <ChevronRight className="size-4" />
      </Link>
    </div>
  );
}
