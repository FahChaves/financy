import bcrypt from 'bcryptjs';
import { signToken } from '../../lib/auth';
import { prisma } from '../../lib/prisma';
import { badInput } from '../shared/errors';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export async function registerUser(input: RegisterInput) {
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();

  if (!name) throw badInput('O nome é obrigatório');
  if (input.password.length < 8) {
    throw badInput('A senha deve ter pelo menos 8 caracteres');
  }

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw badInput('E-mail já cadastrado');

  const password = await bcrypt.hash(input.password, 10);
  const user = await prisma.user.create({ data: { name, email, password } });

  return { token: signToken(user.id), user };
}
