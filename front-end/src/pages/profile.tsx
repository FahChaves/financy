import { zodResolver } from '@hookform/resolvers/zod';
import { LogOut, Mail, UserRound } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { Avatar } from '@/components/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/auth';
import { getErrorMessage } from '@/lib/errors';

const schema = z.object({
  name: z.string().trim().min(1, 'Informe seu nome'),
});

type FormValues = z.infer<typeof schema>;

export function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: user?.name ?? '' },
  });

  useEffect(() => {
    if (user) reset({ name: user.name });
  }, [user, reset]);

  async function onSubmit(values: FormValues) {
    try {
      await updateProfile({ name: values.name.trim() });
      toast.success('Perfil atualizado');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="flex justify-center">
      <Card className="flex w-full max-w-[448px] flex-col gap-8 p-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <Avatar name={user?.name ?? ''} className="size-16 text-2xl" />
          <div className="flex flex-col gap-0.5">
            <h1 className="text-xl font-semibold text-gray-800">{user?.name}</h1>
            <p className="text-base text-gray-500">{user?.email}</p>
          </div>
        </div>

        <div className="h-px bg-gray-200" />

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
            <Field label="E-mail" htmlFor="email" helper="O e-mail não pode ser alterado">
              <Input id="email" icon={<Mail />} value={user?.email ?? ''} disabled readOnly />
            </Field>
          </div>

          <div className="flex flex-col gap-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Salvando...' : 'Salvar alterações'}
            </Button>
            <Button type="button" variant="outline" onClick={handleLogout}>
              <LogOut className="text-danger" /> Sair da conta
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
