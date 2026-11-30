import { cn } from '@/lib/utils';

/** Duas moedas sobrepostas (marca do Financy). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={cn('size-6', className)} aria-hidden="true">
      <defs>
        <mask id="financy-coin-cut">
          <rect width="28" height="28" fill="#fff" />
          <circle cx="10" cy="10" r="10" fill="#000" />
        </mask>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <circle cx="10" cy="10" r="7.5" />
        <path d="M8.5 8 10.5 6.5V13.5" strokeWidth="2.2" strokeLinejoin="round" />
        <g mask="url(#financy-coin-cut)">
          <circle cx="18" cy="18" r="7.5" />
          <path d="M16.5 15.5 17 21" strokeWidth="2.2" />
        </g>
      </g>
    </svg>
  );
}

/** Wordmark "FINANCY" desenhado em traço único, como no Style Guide. */
function Wordmark({ className }: { className?: string }) {
  // Cada letra ocupa 8 unidades de largura + 3 de espaçamento; altura 14.
  const letters = [
    'M1 1V13M1 1H8M1 7H6', // F
    'M1 1V13', // I
    'M1 13V1L8 13V1', // N
    'M1 13V5Q1 1 4.5 1T8 5V13M1 8H8', // A
    'M1 13V1L8 13V1', // N
    'M8 1H5Q1 1 1 5V9Q1 13 5 13H8', // C
    'M1 1V4Q1 8 4.5 8T8 4V1M8 4V9.5Q8 13 4.5 13H1', // Y
  ];
  const widths = [8, 1, 8, 8, 8, 8, 8];
  let x = 0;
  const paths = letters.map((d, i) => {
    const node = <path key={d + String(i)} d={d} transform={`translate(${x} 0)`} />;
    x += widths[i] + 3.2;
    return node;
  });
  return (
    <svg
      viewBox={`-0.5 -0.5 ${x - 2.2} 15`}
      className={cn('h-[15px] w-auto', className)}
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths}
      </g>
    </svg>
  );
}

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <span
      className={cn('flex items-center gap-2 text-brand-base', className)}
      role="img"
      aria-label="Financy"
    >
      <LogoMark />
      {showText && <Wordmark />}
    </span>
  );
}
