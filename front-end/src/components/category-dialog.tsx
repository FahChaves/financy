import { useMutation } from '@apollo/client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { CREATE_CATEGORY, DATA_QUERIES, UPDATE_CATEGORY } from '@/graphql/operations';
import type { Category } from '@/graphql/types';
import {
  CATEGORY_ICONS,
  type CategoryColor,
  COLOR_CLASSES,
  COLOR_OPTIONS,
  ICON_OPTIONS,
} from '@/lib/category-style';
import { getErrorMessage } from '@/lib/errors';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Dialog, DialogContent } from './ui/dialog';
import { Field } from './ui/field';
import { Input } from './ui/input';

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Informe o título da categoria')
    .max(40, 'Use no máximo 40 caracteres'),
  description: z.string().trim().max(200, 'Use no máximo 200 caracteres'),
  icon: z.string().min(1, 'Escolha um ícone'),
  color: z.enum(COLOR_OPTIONS),
});

type FormValues = z.infer<typeof schema>;

function toFormValues(category?: Category | null): FormValues {
  return {
    name: category?.name ?? '',
    description: category?.description ?? '',
    icon: category && ICON_OPTIONS.includes(category.icon) ? category.icon : ICON_OPTIONS[0],
    color: (COLOR_OPTIONS as readonly string[]).includes(category?.color ?? '')
      ? (category?.color as CategoryColor)
      : 'green',
  };
}

interface CategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Quando informado, o modal edita a categoria. */
  category?: Category | null;
}

const optionBase =
  'flex items-center justify-center rounded-lg border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-base/40';

export function CategoryDialog({ open, onOpenChange, category }: CategoryDialogProps) {
  const isEditing = Boolean(category);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: toFormValues() });

  useEffect(() => {
    if (open) reset(toFormValues(category));
  }, [open, category, reset]);

  const mutationOptions = { refetchQueries: DATA_QUERIES, awaitRefetchQueries: true };
  const [createCategory] = useMutation(CREATE_CATEGORY, mutationOptions);
  const [updateCategory] = useMutation(UPDATE_CATEGORY, mutationOptions);

  async function onSubmit(values: FormValues) {
    const input = {
      name: values.name.trim(),
      description: values.description.trim() || null,
      icon: values.icon,
      color: values.color,
    };
    try {
      if (category) {
        await updateCategory({ variables: { id: category.id, input } });
        toast.success('Categoria atualizada');
      } else {
        await createCategory({ variables: { input } });
        toast.success('Categoria criada');
      }
      onOpenChange(false);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title={isEditing ? 'Editar categoria' : 'Nova categoria'}
        description="Organize suas transações com categorias"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <Field label="Título" htmlFor="name" error={errors.name?.message}>
            <Input
              id="name"
              placeholder="Ex. Alimentação"
              invalid={Boolean(errors.name)}
              {...register('name')}
            />
          </Field>

          <Field
            label="Descrição"
            htmlFor="description"
            helper="Opcional"
            error={errors.description?.message}
          >
            <Input
              id="description"
              placeholder="Descrição da categoria"
              invalid={Boolean(errors.description)}
              {...register('description')}
            />
          </Field>

          <Controller
            control={control}
            name="icon"
            render={({ field }) => (
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium text-gray-700">Ícone</legend>
                <div className="grid grid-cols-8 gap-2">
                  {ICON_OPTIONS.map((key) => {
                    const Icon = CATEGORY_ICONS[key];
                    const selected = field.value === key;
                    return (
                      <label
                        key={key}
                        title={key}
                        className={cn(
                          optionBase,
                          'aspect-square cursor-pointer text-gray-500 has-focus-visible:ring-2 has-focus-visible:ring-brand-base/40 [&_svg]:size-5',
                          selected
                            ? 'border-brand-base bg-gray-100 text-gray-700'
                            : 'border-gray-300 hover:bg-gray-100',
                        )}
                      >
                        <input
                          type="radio"
                          name={field.name}
                          value={key}
                          checked={selected}
                          onChange={() => field.onChange(key)}
                          className="sr-only"
                          aria-label={key}
                        />
                        <Icon />
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}
          />

          <Controller
            control={control}
            name="color"
            render={({ field }) => (
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium text-gray-700">Cor</legend>
                <div className="grid grid-cols-7 gap-2">
                  {COLOR_OPTIONS.map((color) => {
                    const selected = field.value === color;
                    return (
                      <label
                        key={color}
                        className={cn(
                          optionBase,
                          'h-[30px] cursor-pointer p-1 has-focus-visible:ring-2 has-focus-visible:ring-brand-base/40',
                          selected ? 'border-brand-base' : 'border-gray-300 hover:bg-gray-100',
                        )}
                      >
                        <input
                          type="radio"
                          name={field.name}
                          value={color}
                          checked={selected}
                          onChange={() => field.onChange(color)}
                          className="sr-only"
                          aria-label={color}
                        />
                        <span className={cn('size-full rounded', COLOR_CLASSES[color].swatch)} />
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}
          />

          <Button type="submit" className="mt-2" disabled={isSubmitting}>
            {isSubmitting ? 'Salvando...' : 'Salvar'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
