import { prisma } from '../../lib/prisma';
import type { TransactionFilter } from './types';

export function listTransactions(userId: string, filter?: TransactionFilter | null) {
  return prisma.transaction.findMany({
    where: {
      userId,
      ...(filter?.type ? { type: filter.type } : {}),
      ...(filter?.categoryId ? { categoryId: filter.categoryId } : {}),
    },
    orderBy: { date: 'desc' },
  });
}
