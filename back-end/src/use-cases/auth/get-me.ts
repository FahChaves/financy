import { prisma } from '../../lib/prisma';
import { notFound } from '../shared/errors';

export async function getMe(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw notFound('Usuário');
  return user;
}
