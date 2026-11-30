import { createCategory } from '../../../use-cases/categories/create-category';
import { deleteCategory } from '../../../use-cases/categories/delete-category';
import { listCategories } from '../../../use-cases/categories/list-categories';
import type { CategoryInput } from '../../../use-cases/categories/types';
import { updateCategory } from '../../../use-cases/categories/update-category';
import { listTransactions } from '../../../use-cases/transactions/list-transactions';
import { type Context, requireUser } from '../../context';

export const categoriesResolvers = {
  Query: {
    categories: (_: unknown, __: unknown, ctx: Context) => listCategories(requireUser(ctx)),
  },

  Mutation: {
    createCategory: (_: unknown, { input }: { input: CategoryInput }, ctx: Context) =>
      createCategory(requireUser(ctx), input),

    updateCategory: (
      _: unknown,
      { id, input }: { id: string; input: CategoryInput },
      ctx: Context,
    ) => updateCategory(requireUser(ctx), id, input),

    deleteCategory: (_: unknown, { id }: { id: string }, ctx: Context) =>
      deleteCategory(requireUser(ctx), id),
  },

  Category: {
    transactions: (parent: { id: string }, _: unknown, ctx: Context) =>
      listTransactions(requireUser(ctx), { categoryId: parent.id }),
  },
};
