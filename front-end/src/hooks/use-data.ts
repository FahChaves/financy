import { useQuery } from '@apollo/client';
import { CATEGORIES, TRANSACTIONS } from '@/graphql/operations';
import type { Category, Transaction } from '@/graphql/types';

export function useTransactions() {
  const { data, loading, error } = useQuery<{ transactions: Transaction[] }>(TRANSACTIONS);
  return { transactions: data?.transactions ?? [], loading: loading && !data, error };
}

export function useCategories() {
  const { data, loading, error } = useQuery<{ categories: Category[] }>(CATEGORIES);
  return { categories: data?.categories ?? [], loading: loading && !data, error };
}
