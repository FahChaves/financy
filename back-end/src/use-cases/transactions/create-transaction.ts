import { prisma } from '../../lib/prisma';
import { badInput } from '../shared/errors';
import { findOwnedCategory } from '../shared/ownership';
import { parseDate } from '../shared/parse-date';
import type { TransactionInput } from './types';

export async function createTransaction(userId: string, input: TransactionInput) {
  const description = input.description.trim();
  if (!description) throw badInput('A descrição é obrigatória');
  if (!(input.amount > 0)) throw badInput('O valor deve ser maior que zero');
  if (input.categoryId) await findOwnedCategory(userId, input.categoryId);

  return prisma.transaction.create({
    data: {
      description,
      amount: input.amount,
      type: input.type,
      date: input.date ? parseDate(input.date) : new Date(),
      userId,
      categoryId: input.categoryId ?? null,
    },
  });
}
