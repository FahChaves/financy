import { prisma } from '../../lib/prisma';
import { badInput } from '../shared/errors';

export interface UpdateProfileInput {
  name: string;
}

export async function updateProfile(userId: string, input: UpdateProfileInput) {
  const name = input.name.trim();
  if (!name) throw badInput('O nome é obrigatório');

  return prisma.user.update({ where: { id: userId }, data: { name } });
}
