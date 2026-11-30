import { ApolloError } from '@apollo/client';

export function getErrorMessage(error: unknown, fallback = 'Algo deu errado. Tente novamente.') {
  if (error instanceof ApolloError) {
    if (error.graphQLErrors.length > 0) return error.graphQLErrors[0].message;
    if (error.networkError) return 'Não foi possível conectar ao servidor.';
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
