import { badInput } from './errors';

export function parseDate(value: string): Date {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) throw badInput('Data inválida');
  return date;
}
