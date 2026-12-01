import { getCategory } from '../../../use-cases/categories/get-category';
import { createTransaction } from '../../../use-cases/transactions/create-transaction';
import { deleteTransaction } from '../../../use-cases/transactions/delete-transaction';
import { listTransactions } from '../../../use-cases/transactions/list-transactions';
import type {
  TransactionFilter,
  TransactionInput,
  TransactionUpdateInput,
} from '../../../use-cases/transactions/types';
import { updateTransaction } from '../../../use-cases/transactions/update-transaction';
import { type Context, requireUser } from '../../context';

export const transactionsResolvers = {
  Query: {
    transactions: (_: unknown, { filter }: { filter?: TransactionFilter | null }, ctx: Context) =>
      listTransactions(requireUser(ctx), filter),
  },

  Mutation: {
    createTransaction: (_: unknown, { input }: { input: TransactionInput }, ctx: Context) =>
      createTransaction(requireUser(ctx), input),

    updateTransaction: (
      _: unknown,
      { id, input }: { id: string; input: TransactionUpdateInput },
      ctx: Context,
    ) => updateTransaction(requireUser(ctx), id, input),

    deleteTransaction: (_: unknown, { id }: { id: string }, ctx: Context) =>
      deleteTransaction(requireUser(ctx), id),
  },

  Transaction: {
    date: (parent: { date: Date }) => parent.date.toISOString(),
    category: (parent: { categoryId: string | null }, _: unknown, ctx: Context) =>
      parent.categoryId ? getCategory(requireUser(ctx), parent.categoryId) : null,
  },
};
