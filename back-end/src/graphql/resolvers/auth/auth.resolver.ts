import { getMe } from '../../../use-cases/auth/get-me';
import { type LoginInput, loginUser } from '../../../use-cases/auth/login';
import { type RegisterInput, registerUser } from '../../../use-cases/auth/register';
import { type UpdateProfileInput, updateProfile } from '../../../use-cases/auth/update-profile';
import { type Context, requireUser } from '../../context';

export const authResolvers = {
  Query: {
    me: (_: unknown, __: unknown, ctx: Context) => getMe(requireUser(ctx)),
  },

  Mutation: {
    register: (_: unknown, { input }: { input: RegisterInput }) => registerUser(input),
    login: (_: unknown, { input }: { input: LoginInput }) => loginUser(input),
    updateProfile: (_: unknown, { input }: { input: UpdateProfileInput }, ctx: Context) =>
      updateProfile(requireUser(ctx), input),
  },

  User: {
    createdAt: (parent: { createdAt: Date }) => parent.createdAt.toISOString(),
  },
};
