const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatCurrency(value: number) {
  return currency.format(value);
}

/** As datas são salvas ao meio-dia UTC; formatamos em UTC para não "voltar" um dia. */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    timeZone: 'UTC',
  }).format(new Date(iso));
}

/** `YYYY-MM-DD` (input type=date) → ISO ao meio-dia UTC. */
export function dateInputToISO(value: string) {
  return `${value}T12:00:00.000Z`;
}

/** ISO → `YYYY-MM-DD` (input type=date). */
export function isoToDateInput(iso: string) {
  return iso.slice(0, 10);
}

export function todayInput() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Chave `YYYY-MM` de uma data ISO. */
export function monthKey(iso: string) {
  return iso.slice(0, 7);
}

/** `2025-11` → `Novembro / 2025` (formato do filtro de período no Figma). */
export function formatMonthKey(key: string) {
  const [year, month] = key.split('-').map(Number);
  const name = new Intl.DateTimeFormat('pt-BR', { month: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, 15)),
  );
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} / ${year}`;
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}
