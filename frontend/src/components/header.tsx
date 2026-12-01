import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '@/contexts/auth';
import { cn } from '@/lib/utils';
import { Avatar } from './avatar';
import { Logo } from './logo';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/transactions', label: 'Transações' },
  { to: '/categories', label: 'Categorias' },
];

export function Header() {
  const { user } = useAuth();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto grid h-[69px] max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:grid-cols-3 sm:px-12">
        <Link to="/" aria-label="Ir para o dashboard" className="justify-self-start">
          <Logo className="[&>svg:last-child]:hidden sm:[&>svg:last-child]:block" />
        </Link>

        <nav className="flex items-center justify-center gap-3 sm:gap-5">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                cn(
                  'text-sm transition-colors',
                  isActive ? 'font-semibold text-brand-base' : 'text-gray-600 hover:text-gray-800',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/profile" aria-label="Meu perfil" className="justify-self-end rounded-full">
          <Avatar name={user?.name ?? ''} />
        </Link>
      </div>
    </header>
  );
}
