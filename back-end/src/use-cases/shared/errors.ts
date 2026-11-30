export type AppErrorCode = 'BAD_USER_INPUT' | 'NOT_FOUND' | 'UNAUTHENTICATED';

// Erro de domínio: os use-cases lançam apenas AppError. A camada GraphQL traduz para o código HTTP/GraphQL.
export class AppError extends Error {
  constructor(
    readonly code: AppErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const badInput = (message: string) => new AppError('BAD_USER_INPUT', message);

export const notFound = (entity: string) => new AppError('NOT_FOUND', `${entity} não encontrada`);

export const unauthenticated = (message = 'Não autenticado') =>
  new AppError('UNAUTHENTICATED', message);
