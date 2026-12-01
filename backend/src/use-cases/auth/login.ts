import bcrypt from 'bcryptjs';
import { signToken } from '../../lib/auth';
import { prisma } from '../../lib/prisma';
import { unauthenticated } from '../shared/errors';

export interface LoginInput {
  email: string;
  password: string;
}

export async function loginUser(input: LoginInput) {
  const email = input.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });

  const valid = user ? await bcrypt.compare(input.password, user.password) : false;
  if (!user || !valid) throw unauthenticated('Credenciais inválidas');

  return { token: signToken(user.id), user };
}
