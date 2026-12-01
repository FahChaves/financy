import type { ReactNode } from 'react';
import { Logo } from './logo';
import { Card } from './ui/card';

export function AuthLayout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center gap-8 px-4 py-12">
      <Logo className="[&>svg:first-child]:size-8 [&>svg:last-child]:h-5" />
      <Card className="w-full max-w-[448px] p-8">
        <div className="mb-8 flex flex-col items-center gap-1 text-center">
          <h1 className="text-xl font-bold text-gray-800">{title}</h1>
          <p className="text-base text-gray-600">{description}</p>
        </div>
        {children}
      </Card>
    </div>
  );
}

export function Divider({ label = 'ou' }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-gray-500">
      <span className="h-px flex-1 bg-gray-300" />
      {label}
      <span className="h-px flex-1 bg-gray-300" />
    </div>
  );
}
