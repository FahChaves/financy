import { GraphQLError, type GraphQLFormattedError } from 'graphql';
import { AppError } from '../use-cases/shared/errors';

// Traduz AppError (erros de domínio) em erros GraphQL com extensions.code
export function formatError(
  formatted: GraphQLFormattedError,
  error: unknown,
): GraphQLFormattedError {
  const original = error instanceof GraphQLError ? error.originalError : error;

  if (original instanceof AppError) {
    return { message: original.message, extensions: { code: original.code } };
  }
  return formatted;
}
