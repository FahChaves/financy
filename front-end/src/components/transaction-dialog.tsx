import { useMutation } from '@apollo/client';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleArrowDown, CircleArrowUp } from 'lucide-react';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { CREATE_TRANSACTION, DATA_QUERIES, UPDATE_TRANSACTION } from '@/graphql/operations';
import type { Transaction } from '@/graphql/types';
import { useCategories } from '@/hooks/use-data';
import { getErrorMessage } from '@/lib/errors';
import { dateInputToISO, isoToDateInput, todayInput } from '@/lib/format';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Dialog, DialogContent } from './ui/dialog';
import { Field } from './ui/field';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger } from './ui/select';

const NO_CATEGORY = '__none__';

const schema = z.object({
  type: z.enum(['EXPENSE', 'INCOME']),
  description: z.string().trim().min(1, 'Informe uma descrição'),
  date: z.string().min(1, 'Informe a data'),
  amount: z
    .string()
    .min(1, 'Informe o valor')
    .refine((v) => parseAmount(v) > 0, 'O valor deve ser maior que zero'),
  categoryId: z.string(),
});

type FormValues = z.infer<typeof schema>;

/** Aceita "1.234,56", "1234,56" ou "1234.56". */
function parseAmount(value: string) {
  const normalized = value.includes(',') ? value.replace(/\./g, '').replace(',', '.') : value;
  const n = Number(normalized);
  return Number.isFinite(n) ? n : 0;
}

function toFormValues(transaction?: Transaction | null): FormValues {
  if (!transaction) {
    return {
      type: 'EXPENSE',
      description: '',
      date: todayInput(),
      amount: '',
      categoryId: '',
    };
  }
  return {
    type: transaction.type,
    description: transaction.description,
    date: isoToDateInput(transaction.date),
    amount: transaction.amount.toFixed(2).replace('.', ','),
    categoryId: transaction.category?.id ?? NO_CATEGORY,
  };
}

interface TransactionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Quando informado, o modal edita a transação. */
  transaction?: Transaction | null;
}

export function TransactionDialog({ open, onOpenChange, transaction }: TransactionDialogProps) {
  const isEditing = Boolean(transaction);
  const { categories } = useCategories();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: toFormValues(transaction),
  });

  useEffect(() => {
    if (open) reset(toFormValues(transaction));
  }, [open, transaction, reset]);

  const mutationOptions = { refetchQueries: DATA_QUERIES, awaitRefetchQueries: true };
  const [createTransaction] = useMutation(CREATE_TRANSACTION, mutationOptions);
  const [updateTransaction] = useMutation(UPDATE_TRANSACTION, mutationOptions);

  async function onSubmit(values: FormValues) {
    const input = {
      type: values.type,
      description: values.description.trim(),
      amount: parseAmount(values.amount),
      date: dateInputToISO(values.date),
      categoryId:
        !values.categoryId || values.categoryId === NO_CATEGORY ? null : values.categoryId,
    };
    try {
      if (transaction) {
        await updateTransaction({ variables: { id: transaction.id, input } });
        toast.success('Transação atualizada');
      } else {
        await createTransaction({ variables: { input } });
        toast.success('Transação criada');
      }
      onOpenChange(false);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title={isEditing ? 'Editar transação' : 'Nova transação'}
        description="Registre sua despesa ou receita"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <Controller
            control={control}
            name="type"
            render={({ field }) => (
              <fieldset className="grid grid-cols-2 gap-2 rounded-xl border border-gray-200 p-2">
                <legend className="sr-only">Tipo da transação</legend>
                {(
                  [
                    {
                      value: 'EXPENSE',
                      label: 'Despesa',
                      Icon: CircleArrowDown,
                      active: 'border-danger text-gray-800 [&_svg]:text-danger',
                    },
                    {
                      value: 'INCOME',
                      label: 'Receita',
                      Icon: CircleArrowUp,
                      active: 'border-success text-gray-800 [&_svg]:text-success',
                    },
                  ] as const
                ).map(({ value, label, Icon, active }) => (
                  <label
                    key={value}
                    className={cn(
                      'flex h-12 cursor-pointer items-center justify-center gap-3 rounded-lg border border-transparent text-base font-medium text-gray-600 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-brand-base/40 [&_svg]:size-4 [&_svg]:text-gray-400',
                      field.value === value ? cn('bg-gray-100', active) : 'hover:bg-gray-100',
                    )}
                  >
                    <input
                      type="radio"
                      name={field.name}
                      value={value}
                      checked={field.value === value}
                      onChange={() => field.onChange(value)}
                      className="sr-only"
                    />
                    <Icon />
                    {label}
                  </label>
                ))}
              </fieldset>
            )}
          />

          <Field label="Descrição" htmlFor="description" error={errors.description?.message}>
            <Input
              id="description"
              placeholder="Ex. Almoço no restaurante"
              invalid={Boolean(errors.description)}
              {...register('description')}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Data" htmlFor="date" error={errors.date?.message}>
              <Input id="date" type="date" invalid={Boolean(errors.date)} {...register('date')} />
            </Field>
            <Field label="Valor" htmlFor="amount" error={errors.amount?.message}>
              <Input
                id="amount"
                inputMode="decimal"
                placeholder="0,00"
                prefix="R$"
                invalid={Boolean(errors.amount)}
                {...register('amount')}
              />
            </Field>
          </div>

          <Field label="Categoria" htmlFor="categoryId">
            <Controller
              control={control}
              name="categoryId"
              render={({ field }) => (
                <Select value={field.value || undefined} onValueChange={field.onChange}>
                  <SelectTrigger id="categoryId" placeholder="Selecione" />
                  <SelectContent>
                    <SelectItem value={NO_CATEGORY}>Sem categoria</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>

          <Button type="submit" className="mt-2" disabled={isSubmitting}>
            {isSubmitting ? 'Salvando...' : 'Salvar'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
