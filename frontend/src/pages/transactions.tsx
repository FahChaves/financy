import {
  ChevronLeft,
  ChevronRight,
  Plus,
  ReceiptText,
  Search,
  SquarePen,
  Trash,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CategoryIcon } from '@/components/category-icon';
import { CategoryTag, UncategorizedTag } from '@/components/category-tag';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { EmptyState } from '@/components/empty-state';
import { Loading } from '@/components/loading';
import { PageHeader } from '@/components/page-header';
import { TransactionDialog } from '@/components/transaction-dialog';
import { TransactionAmount, TransactionTypeLabel } from '@/components/transaction-type';
import { Button, IconButton, PaginationButton } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import type { Transaction } from '@/graphql/types';
import { useCategories, useTransactions } from '@/hooks/use-data';
import { useDeleteTransaction } from '@/hooks/use-delete';
import { formatDate, formatMonthKey, monthKey } from '@/lib/format';

const PAGE_SIZE = 10;
const ALL = 'all';
const NONE = 'none';

export function TransactionsPage() {
  const { transactions, loading } = useTransactions();
  const { categories } = useCategories();
  const deleteTransaction = useDeleteTransaction();

  const [search, setSearch] = useState('');
  const [type, setType] = useState(ALL);
  const [categoryId, setCategoryId] = useState(ALL);
  const [period, setPeriod] = useState(ALL);
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleting, setDeleting] = useState<Transaction | null>(null);

  const periods = useMemo(
    () => [...new Set(transactions.map((t) => monthKey(t.date)))].sort().reverse(),
    [transactions],
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return transactions.filter((t) => {
      if (term && !t.description.toLowerCase().includes(term)) return false;
      if (type !== ALL && t.type !== type) return false;
      if (categoryId === NONE && t.category) return false;
      if (categoryId !== ALL && categoryId !== NONE && t.category?.id !== categoryId) return false;
      if (period !== ALL && monthKey(t.date) !== period) return false;
      return true;
    });
  }, [transactions, search, type, categoryId, period]);

  /** Altera um filtro e volta para a primeira página. */
  function withPageReset<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setPage(1);
    };
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const to = Math.min(currentPage * PAGE_SIZE, filtered.length);

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(transaction: Transaction) {
    setEditing(transaction);
    setDialogOpen(true);
  }

  return (
    <>
      <PageHeader
        title="Transações"
        description="Gerencie todas as suas transações financeiras"
        action={
          <Button size="sm" onClick={openCreate}>
            <Plus /> Nova transação
          </Button>
        }
      />

      <Card className="mb-8 grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Buscar" htmlFor="search">
          <Input
            id="search"
            placeholder="Buscar por descrição"
            icon={<Search />}
            value={search}
            onChange={(e) => withPageReset(setSearch)(e.target.value)}
          />
        </Field>
        <Field label="Tipo" htmlFor="type">
          <Select value={type} onValueChange={withPageReset(setType)}>
            <SelectTrigger id="type" />
            <SelectContent>
              <SelectItem value={ALL}>Todos</SelectItem>
              <SelectItem value="INCOME">Entrada</SelectItem>
              <SelectItem value="EXPENSE">Saída</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Categoria" htmlFor="category">
          <Select value={categoryId} onValueChange={withPageReset(setCategoryId)}>
            <SelectTrigger id="category" />
            <SelectContent>
              <SelectItem value={ALL}>Todas</SelectItem>
              <SelectItem value={NONE}>Sem categoria</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Período" htmlFor="period">
          <Select value={period} onValueChange={withPageReset(setPeriod)}>
            <SelectTrigger id="period" />
            <SelectContent>
              <SelectItem value={ALL}>Todos</SelectItem>
              {periods.map((p) => (
                <SelectItem key={p} value={p}>
                  {formatMonthKey(p)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </Card>

      <Card className="overflow-hidden">
        {loading ? (
          <Loading />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<ReceiptText />}
            title={
              transactions.length === 0 ? 'Nenhuma transação ainda' : 'Nenhuma transação encontrada'
            }
            description={
              transactions.length === 0
                ? 'Clique em “Nova transação” para começar.'
                : 'Tente ajustar os filtros.'
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-gray-200 text-xs font-medium tracking-wider text-gray-500 uppercase">
                  <th className="px-6 py-5 font-medium">Descrição</th>
                  <th className="px-6 py-5 text-center font-medium">Data</th>
                  <th className="px-6 py-5 text-center font-medium">Categoria</th>
                  <th className="px-6 py-5 text-center font-medium">Tipo</th>
                  <th className="px-6 py-5 text-right font-medium">Valor</th>
                  <th className="px-6 py-5 text-right font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((t) => (
                  <tr key={t.id} className="border-b border-gray-200 last:border-0">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <CategoryIcon category={t.category} />
                        <span className="font-medium text-gray-800">{t.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                      {formatDate(t.date)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {t.category ? <CategoryTag category={t.category} /> : <UncategorizedTag />}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <TransactionTypeLabel type={t.type} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <TransactionAmount type={t.type} amount={t.amount} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <IconButton
                          variant="danger"
                          aria-label={`Excluir ${t.description}`}
                          onClick={() => setDeleting(t)}
                        >
                          <Trash />
                        </IconButton>
                        <IconButton
                          aria-label={`Editar ${t.description}`}
                          onClick={() => openEdit(t)}
                        >
                          <SquarePen />
                        </IconButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 px-6 py-5">
            <span className="text-sm text-gray-700">
              <strong className="font-medium">{from}</strong> a{' '}
              <strong className="font-medium">{to}</strong> <span className="text-gray-300">|</span>{' '}
              <strong className="font-medium">{filtered.length}</strong> resultados
            </span>
            <div className="flex items-center gap-2">
              <PaginationButton
                aria-label="Página anterior"
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
              >
                <ChevronLeft />
              </PaginationButton>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <PaginationButton key={n} active={n === currentPage} onClick={() => setPage(n)}>
                  {n}
                </PaginationButton>
              ))}
              <PaginationButton
                aria-label="Próxima página"
                disabled={currentPage === totalPages}
                onClick={() => setPage(currentPage + 1)}
              >
                <ChevronRight />
              </PaginationButton>
            </div>
          </div>
        )}
      </Card>

      <TransactionDialog open={dialogOpen} onOpenChange={setDialogOpen} transaction={editing} />
      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Excluir transação"
        description={`Tem certeza que deseja excluir “${deleting?.description ?? ''}”? Essa ação não pode ser desfeita.`}
        onConfirm={async () => {
          if (deleting) await deleteTransaction(deleting.id);
        }}
      />
    </>
  );
}
