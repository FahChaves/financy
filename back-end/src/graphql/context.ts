import { unauthenticated } from '../use-cases/shared/errors';

export interface Context {
  userId: string | null;
}

// Usado pelos resolvers que exigem login. Retorna o id do usuário autenticado.
export function requireUser(ctx: Context): string {
  if (!ctx.userId) throw unauthenticated();
  return ctx.userId;
}
