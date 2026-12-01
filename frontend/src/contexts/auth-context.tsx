import { useApolloClient, useMutation, useQuery } from '@apollo/client';
import { type ReactNode, useCallback, useMemo, useState } from 'react';
import { LOGIN, ME, REGISTER, UPDATE_PROFILE } from '@/graphql/operations';
import type { AuthPayload, User } from '@/graphql/types';
import { authStorage } from '@/lib/auth-storage';
import { AuthContext, type AuthContextValue, type LoginInput, type RegisterInput } from './auth';

export function AuthProvider({ children }: { children: ReactNode }) {
  const client = useApolloClient();
  const [token, setToken] = useState(() => authStorage.getToken());

  const { data, loading } = useQuery<{ me: User }>(ME, {
    skip: !token,
    fetchPolicy: 'cache-first',
  });

  const [loginMutation] = useMutation<{ login: AuthPayload }>(LOGIN);
  const [registerMutation] = useMutation<{ register: AuthPayload }>(REGISTER);
  const [updateProfileMutation] = useMutation<{ updateProfile: User }>(UPDATE_PROFILE);

  const startSession = useCallback(
    (payload: AuthPayload, remember = true) => {
      authStorage.setToken(payload.token, remember);
      client.writeQuery({ query: ME, data: { me: payload.user } });
      setToken(payload.token);
    },
    [client],
  );

  const login = useCallback(
    async ({ remember = true, ...input }: LoginInput) => {
      const { data } = await loginMutation({ variables: { input } });
      if (data) startSession(data.login, remember);
    },
    [loginMutation, startSession],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const { data } = await registerMutation({ variables: { input } });
      if (data) startSession(data.register);
    },
    [registerMutation, startSession],
  );

  // O Apollo atualiza o `me` no cache automaticamente (mesmo id).
  const updateProfile = useCallback(
    async (input: { name: string }) => {
      await updateProfileMutation({ variables: { input } });
    },
    [updateProfileMutation],
  );

  const logout = useCallback(async () => {
    authStorage.clear();
    setToken(null);
    await client.clearStore();
  }, [client]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: data?.me ?? null,
      isAuthenticated: Boolean(token),
      isLoading: Boolean(token) && loading && !data,
      login,
      register,
      updateProfile,
      logout,
    }),
    [data, token, loading, login, register, updateProfile, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
