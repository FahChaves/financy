import { zodResolver } from '@hookform/resolvers/zod';
import { LogIn, Mail, UserRound } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { AuthLayout, Divider } from '@/components/auth-layout';
import { PasswordInput } from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/auth';
import { getErrorMessage } from '@/lib/errors';

const schema = z.object({
  name: z.string().trim().min(1, 'Informe seu nome'),
  email: z.email('Informe um e-mail válido'),
  password: z.string().min(8, 'A senha deve ter no mínimo 8 caracteres'),
});

type FormValues = z.infer<typeof schema>;

export function SignupPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    try {
      await registerUser({ ...values, name: values.name.trim() });
      toast.success('Conta criada com sucesso!');
      navigate('/', { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <AuthLayout title="Criar conta" description="Comece a controlar suas finanças ainda hoje">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
        <div className="flex flex-col gap-4">
          <Field label="Nome completo" htmlFor="name" error={errors.name?.message}>
            <Input
              id="name"
              autoComplete="name"
              placeholder="Seu nome completo"
              icon={<UserRound />}
              invalid={Boolean(errors.name)}
              {...register('name')}
            />
          </Field>
          <Field label="E-mail" htmlFor="email" error={errors.email?.message}>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="mail@exemplo.com"
              icon={<Mail />}
              invalid={Boolean(errors.email)}
              {...register('email')}
            />
          </Field>
          <Field
            label="Senha"
            htmlFor="password"
            error={errors.password?.message}
            helper="A senha deve ter no mínimo 8 caracteres"
          >
            <PasswordInput
              id="password"
              autoComplete="new-password"
              placeholder="Digite sua senha"
              invalid={Boolean(errors.password)}
              {...register('password')}
            />
          </Field>
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
        </Button>

        <Divider />

        <div className="flex flex-col gap-4 text-center">
          <p className="text-sm text-gray-600">Já tem uma conta?</p>
          <Button variant="outline" asChild>
            <Link to="/">
              <LogIn />
              Fazer login
            </Link>
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}
