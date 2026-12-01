import { prisma } from '../../lib/prisma';
import { notFound } from './errors';

// Garante que o registro existe e pertence ao usuário. Sempre filtrar por userId.
export async function findOwnedCategory(userId: string, id: string) {
  const category = await prisma.category.findFirst({ where: { id, userId } });
  if (!category) throw notFound('Categoria');
  return category;
}

export async function findOwnedTransaction(userId: string, id: string) {
  const transaction = await prisma.transaction.findFirst({ where: { id, userId } });
  if (!transaction) throw notFound('Transação');
  return transaction;
}
