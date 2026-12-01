import { prisma } from '../../lib/prisma';
import { findOwnedCategory } from '../shared/ownership';

export async function deleteCategory(userId: string, id: string): Promise<boolean> {
  await findOwnedCategory(userId, id);

  // As transações vinculadas ficam sem categoria (onDelete: SetNull)
  await prisma.category.delete({ where: { id } });
  return true;
}
