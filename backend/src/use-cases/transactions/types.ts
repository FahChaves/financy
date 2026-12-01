export type TransactionType = 'INCOME' | 'EXPENSE';

export interface TransactionInput {
  description: string;
  amount: number;
  type: TransactionType;
  date?: string | null;
  categoryId?: string | null;
}

export interface TransactionUpdateInput {
  description?: string | null;
  amount?: number | null;
  type?: TransactionType | null;
  date?: string | null;
  categoryId?: string | null;
}

export interface TransactionFilter {
  type?: TransactionType | null;
  categoryId?: string | null;
}
