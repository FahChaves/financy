import { createContext, useContext } from 'react';
import type { User } from '@/graphql/types';

export interface LoginInput {
  email: string;
  password: string;
  /** Mantém a sessão após fechar o navegador. */
  remember?: boolean;
}

export interface RegisterInput extends LoginInput {
  name: string;
}

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  updateProfile: (input: { name: string }) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  return ctx;
}
