import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, UserRoundPlus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { AuthLayout, Divider } from '@/components/auth-layout';
import { PasswordInput } from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/auth';
import { getErrorMessage } from '@/lib/errors';

const schema = z.object({
  email: z.email('Informe um e-mail válido'),
  password: z.string().min(1, 'Informe sua senha'),
  remember: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

export function LoginPage() {
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '', remember: true },
  });

  async function onSubmit(values: FormValues) {
    try {
      await login(values);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <AuthLayout title="Fazer login" description="Entre na sua conta para continuar">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
        <div className="flex flex-col gap-4">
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
          <Field label="Senha" htmlFor="password" error={errors.password?.message}>
            <PasswordInput
              id="password"
              autoComplete="current-password"
              placeholder="Digite sua senha"
              invalid={Boolean(errors.password)}
              {...register('password')}
            />
          </Field>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Checkbox id="remember" {...register('remember')} />
              <label htmlFor="remember" className="cursor-pointer text-sm text-gray-700">
                Lembrar-me
              </label>
            </div>
            <button
              type="button"
              className="text-sm font-medium text-brand-base hover:underline"
              onClick={() => toast.info('A recuperação de senha ainda não está disponível.')}
            >
              Recuperar senha
            </button>
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </Button>

        <Divider />

        <div className="flex flex-col gap-4 text-center">
          <p className="text-sm text-gray-600">Ainda não tem uma conta?</p>
          <Button variant="outline" asChild>
            <Link to="/signup">
              <UserRoundPlus />
              Criar conta
            </Link>
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}
