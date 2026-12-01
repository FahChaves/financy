import { prisma } from '../../lib/prisma';
import { normalizeCategoryInput } from '../shared/category-input';
import { badInput } from '../shared/errors';
import { findOwnedCategory } from '../shared/ownership';
import type { CategoryInput } from './types';

export async function updateCategory(userId: string, id: string, input: CategoryInput) {
  await findOwnedCategory(userId, id);

  const data = normalizeCategoryInput(input);

  const duplicate = await prisma.category.findFirst({
    where: { userId, name: data.name, NOT: { id } },
  });
  if (duplicate) throw badInput('Já existe uma categoria com esse nome');

  return prisma.category.update({ where: { id }, data });
}
