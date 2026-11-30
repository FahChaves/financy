import type { ReactNode } from 'react';
import { Card } from './ui/card';

export function SummaryCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
}) {
  return (
    <Card className="flex flex-col gap-4 p-6">
      <div className="flex items-center gap-3">
        <span className="[&_svg]:size-5">{icon}</span>
        <span className="text-xs font-medium tracking-wider text-gray-500 uppercase">{label}</span>
      </div>
      <strong className="truncate text-[28px] leading-8 font-bold text-gray-800">{value}</strong>
    </Card>
  );
}
