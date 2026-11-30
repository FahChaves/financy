import { Outlet } from 'react-router-dom';
import { Header } from './header';

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-12 sm:px-12">
        <Outlet />
      </main>
    </div>
  );
}
