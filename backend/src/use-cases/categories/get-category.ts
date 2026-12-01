import { prisma } from '../../lib/prisma';

// Retorna null quando a categoria não existe ou pertence a outro usuário
export function getCategory(userId: string, id: string) {
  return prisma.category.findFirst({ where: { id, userId } });
}
