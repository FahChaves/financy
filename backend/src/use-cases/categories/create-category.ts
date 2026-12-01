import { prisma } from '../../lib/prisma';
import { normalizeCategoryInput } from '../shared/category-input';
import { badInput } from '../shared/errors';
import type { CategoryInput } from './types';

export async function createCategory(userId: string, input: CategoryInput) {
  const data = normalizeCategoryInput(input);

  const exists = await prisma.category.findFirst({ where: { userId, name: data.name } });
  if (exists) throw badInput('Já existe uma categoria com esse nome');

  return prisma.category.create({ data: { ...data, userId } });
}
