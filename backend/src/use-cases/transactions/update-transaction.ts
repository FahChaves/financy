import { prisma } from '../../lib/prisma';
import { badInput } from '../shared/errors';
import { findOwnedCategory, findOwnedTransaction } from '../shared/ownership';
import { parseDate } from '../shared/parse-date';
import type { TransactionUpdateInput } from './types';

export async function updateTransaction(userId: string, id: string, input: TransactionUpdateInput) {
  await findOwnedTransaction(userId, id);

  if (input.description != null && !input.description.trim()) {
    throw badInput('A descrição não pode ser vazia');
  }
  if (input.amount != null && !(input.amount > 0)) {
    throw badInput('O valor deve ser maior que zero');
  }
  if (input.categoryId) await findOwnedCategory(userId, input.categoryId);

  return prisma.transaction.update({
    where: { id },
    data: {
      description: input.description?.trim(),
      amount: input.amount ?? undefined,
      type: input.type ?? undefined,
      date: input.date ? parseDate(input.date) : undefined,
      // undefined = não altera, null = remove a categoria
      categoryId: input.categoryId,
    },
  });
}
