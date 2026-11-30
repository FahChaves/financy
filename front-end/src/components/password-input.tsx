import { Eye, EyeClosed, Lock } from 'lucide-react';
import { type ComponentProps, useState } from 'react';
import { Input } from './ui/input';

export function PasswordInput(
  props: Omit<ComponentProps<typeof Input>, 'type' | 'icon' | 'rightSlot'>,
) {
  const [visible, setVisible] = useState(false);
  return (
    <Input
      type={visible ? 'text' : 'password'}
      icon={<Lock />}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
          className="text-gray-700 hover:text-gray-800 [&_svg]:size-4"
        >
          {visible ? <Eye /> : <EyeClosed />}
        </button>
      }
      {...props}
    />
  );
}
