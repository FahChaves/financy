import { LoaderCircle } from 'lucide-react';

export function Loading({ label = 'Carregando...' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-12 text-sm text-gray-500">
      <LoaderCircle className="size-4 animate-spin" />
      {label}
    </div>
  );
}

export function FullScreenLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Loading />
    </div>
  );
}
