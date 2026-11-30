import type { CategoryInput } from '../categories/types';
import { badInput } from './errors';

// Chaves aceitas para ícone e cor. O front mapeia cada chave para o ícone/cor do Style Guide.
export const CATEGORY_ICONS = [
  'briefcase',
  'car',
  'heart-pulse',
  'piggy-bank',
  'shopping-cart',
  'ticket',
  'tool-case',
  'utensils',
  'paw-print',
  'house',
  'gift',
  'dumbbell',
  'book-open',
  'baggage-claim',
  'mailbox',
  'receipt-text',
  'tag',
] as const;

export const CATEGORY_COLORS = [
  'green',
  'blue',
  'purple',
  'pink',
  'red',
  'orange',
  'yellow',
] as const;

const MAX_DESCRIPTION = 200;

/**
 * Valida e normaliza o input de categoria.
 * Campos ausentes (`undefined`) ficam `undefined` para não alterar o valor num update;
 * `description` vazia ou `null` vira `null` (remove a descrição).
 */
export function normalizeCategoryInput(input: CategoryInput) {
  const name = input.name.trim();
  if (!name) throw badInput('O nome da categoria é obrigatório');

  let description: string | null | undefined;
  if (input.description !== undefined) {
    description = input.description?.trim() || null;
    if (description && description.length > MAX_DESCRIPTION) {
      throw badInput(`A descrição deve ter no máximo ${MAX_DESCRIPTION} caracteres`);
    }
  }

  const icon = input.icon ?? undefined;
  if (icon !== undefined && !(CATEGORY_ICONS as readonly string[]).includes(icon)) {
    throw badInput('Ícone inválido');
  }

  const color = input.color ?? undefined;
  if (color !== undefined && !(CATEGORY_COLORS as readonly string[]).includes(color)) {
    throw badInput('Cor inválida');
  }

  return { name, description, icon, color };
}
