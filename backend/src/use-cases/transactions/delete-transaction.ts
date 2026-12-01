import { prisma } from '../../lib/prisma';
import { findOwnedTransaction } from '../shared/ownership';

export async function deleteTransaction(userId: string, id: string): Promise<boolean> {
  await findOwnedTransaction(userId, id);

  await prisma.transaction.delete({ where: { id } });
  return true;
}
