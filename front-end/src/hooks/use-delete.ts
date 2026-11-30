import { useMutation } from '@apollo/client';
import { toast } from 'sonner';
import { DATA_QUERIES, DELETE_CATEGORY, DELETE_TRANSACTION } from '@/graphql/operations';
import { getErrorMessage } from '@/lib/errors';

const options = { refetchQueries: DATA_QUERIES, awaitRefetchQueries: true };

export function useDeleteTransaction() {
  const [mutate] = useMutation(DELETE_TRANSACTION, options);
  return async (id: string) => {
    try {
      await mutate({ variables: { id } });
      toast.success('Transação excluída');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };
}

export function useDeleteCategory() {
  const [mutate] = useMutation(DELETE_CATEGORY, options);
  return async (id: string) => {
    try {
      await mutate({ variables: { id } });
      toast.success('Categoria excluída');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };
}
