import type { Category, Transaction } from '@/graphql/types';
import { monthKey } from './format';

export function signedAmount(t: Pick<Transaction, 'amount' | 'type'>) {
  return t.type === 'INCOME' ? t.amount : -t.amount;
}

export function summarize(transactions: Transaction[], referenceMonth = currentMonthKey()) {
  let balance = 0;
  let monthIncome = 0;
  let monthExpense = 0;
  for (const t of transactions) {
    balance += signedAmount(t);
    if (monthKey(t.date) === referenceMonth) {
      if (t.type === 'INCOME') monthIncome += t.amount;
      else monthExpense += t.amount;
    }
  }
  return { balance, monthIncome, monthExpense };
}

export function currentMonthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

/** Total movimentado na categoria (soma absoluta, como no Figma). */
export function categoryTotal(category: Category) {
  return category.transactions.reduce((sum, t) => sum + t.amount, 0);
}
