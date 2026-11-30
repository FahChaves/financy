import { ArrowUpDown, Plus, SquarePen, Tag, Tags, Trash } from 'lucide-react';
import { type ReactNode, useMemo, useState } from 'react';
import { CategoryDialog } from '@/components/category-dialog';
import { CategoryIcon } from '@/components/category-icon';
import { CategoryTag } from '@/components/category-tag';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { EmptyState } from '@/components/empty-state';
import { Loading } from '@/components/loading';
import { PageHeader } from '@/components/page-header';
import { Button, IconButton } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Category } from '@/graphql/types';
import { useCategories } from '@/hooks/use-data';
import { useDeleteCategory } from '@/hooks/use-delete';
import { getCategoryColor, getCategoryIcon } from '@/lib/category-style';

export function CategoriesPage() {
  const { categories, loading } = useCategories();
  const deleteCategory = useDeleteCategory();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);

  const stats = useMemo(() => {
    const totalTransactions = categories.reduce((sum, c) => sum + c.transactions.length, 0);
    const mostUsed = categories.reduce<Category | null>(
      (best, c) =>
        c.transactions.length > 0 && (!best || c.transactions.length > best.transactions.length)
          ? c
          : best,
      null,
    );
    return { totalTransactions, mostUsed };
  }, [categories]);

  const MostUsedIcon = stats.mostUsed ? getCategoryIcon(stats.mostUsed.icon) : Tag;
  const mostUsedColor = stats.mostUsed
    ? getCategoryColor(stats.mostUsed.color).base
    : 'text-gray-400';

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(category: Category) {
    setEditing(category);
    setDialogOpen(true);
  }

  return (
    <>
      <PageHeader
        title="Categorias"
        description="Organize suas transações por categorias"
        action={
          <Button size="sm" onClick={openCreate}>
            <Plus /> Nova categoria
          </Button>
        }
      />

      <div className="mb-8 grid gap-6 md:grid-cols-3">
        <StatCard
          icon={<Tag className="text-gray-700" />}
          value={categories.length}
          label="Total de categorias"
        />
        <StatCard
          icon={<ArrowUpDown className="text-purple-base" />}
          value={stats.totalTransactions}
          label="Total de transações"
        />
        <StatCard
          icon={<MostUsedIcon className={mostUsedColor} />}
          value={stats.mostUsed?.name ?? '—'}
          label="Categoria mais utilizada"
        />
      </div>

      {loading ? (
        <Loading />
      ) : categories.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Tags />}
            title="Nenhuma categoria ainda"
            description="Clique em “Nova categoria” para começar."
          />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Card key={category.id} className="flex flex-col gap-5 p-6">
              <div className="flex items-start justify-between">
                <CategoryIcon category={category} />
                <div className="flex gap-2">
                  <IconButton
                    variant="danger"
                    aria-label={`Excluir ${category.name}`}
                    onClick={() => setDeleting(category)}
                  >
                    <Trash />
                  </IconButton>
                  <IconButton
                    aria-label={`Editar ${category.name}`}
                    onClick={() => openEdit(category)}
                  >
                    <SquarePen />
                  </IconButton>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="truncate text-base font-semibold text-gray-800">{category.name}</h3>
                {category.description && (
                  <p className="line-clamp-2 text-sm text-gray-600">{category.description}</p>
                )}
              </div>

              <div className="mt-auto flex items-center justify-between gap-2">
                <CategoryTag category={category} className="min-w-0" />
                <span className="text-sm whitespace-nowrap text-gray-600">
                  {category.transactions.length}{' '}
                  {category.transactions.length === 1 ? 'item' : 'itens'}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <CategoryDialog open={dialogOpen} onOpenChange={setDialogOpen} category={editing} />
      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Excluir categoria"
        description={`Tem certeza que deseja excluir “${deleting?.name ?? ''}”? As transações dessa categoria não serão apagadas, apenas ficarão sem categoria.`}
        onConfirm={async () => {
          if (deleting) await deleteCategory(deleting.id);
        }}
      />
    </>
  );
}

function StatCard({ icon, value, label }: { icon: ReactNode; value: ReactNode; label: string }) {
  return (
    <Card className="flex items-start gap-4 p-6">
      <span className="pt-1 [&_svg]:size-6">{icon}</span>
      <div className="flex min-w-0 flex-col gap-2">
        <strong className="truncate text-[28px] leading-8 font-bold text-gray-800">{value}</strong>
        <span className="text-xs font-medium tracking-wider text-gray-500 uppercase">{label}</span>
      </div>
    </Card>
  );
}
