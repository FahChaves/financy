import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AppLayout } from '@/components/app-layout';
import { FullScreenLoading } from '@/components/loading';
import { useAuth } from '@/contexts/auth';
import { CategoriesPage } from '@/pages/categories';
import { DashboardPage } from '@/pages/dashboard';
import { LoginPage } from '@/pages/login';
import { NotFoundPage } from '@/pages/not-found';
import { ProfilePage } from '@/pages/profile';
import { SignupPage } from '@/pages/signup';
import { TransactionsPage } from '@/pages/transactions';

/**
 * `/` mostra o login para quem está deslogado e o dashboard para quem está logado.
 * As demais rotas internas exigem login e redirecionam para `/` caso contrário.
 */
function PrivateArea() {
  const { isAuthenticated, isLoading } = useAuth();
  const { pathname } = useLocation();

  if (isLoading) return <FullScreenLoading />;
  if (!isAuthenticated) {
    return pathname === '/' ? <LoginPage /> : <Navigate to="/" replace />;
  }
  return <AppLayout />;
}

function GuestOnly() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestOnly />}>
        <Route path="/signup" element={<SignupPage />} />
      </Route>

      <Route path="/" element={<PrivateArea />}>
        <Route index element={<DashboardPage />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
