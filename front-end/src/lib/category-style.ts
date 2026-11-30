import {
  BaggageClaim,
  BookOpen,
  BriefcaseBusiness,
  CarFront,
  Dumbbell,
  Gift,
  HeartPulse,
  House,
  type LucideIcon,
  Mailbox,
  PawPrint,
  PiggyBank,
  ReceiptText,
  ShoppingCart,
  Tag,
  Ticket,
  ToolCase,
  Utensils,
} from 'lucide-react';

/** Chaves aceitas pela API (`Category.icon`), na ordem do modal do Figma. */
export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  briefcase: BriefcaseBusiness,
  car: CarFront,
  'heart-pulse': HeartPulse,
  'piggy-bank': PiggyBank,
  'shopping-cart': ShoppingCart,
  ticket: Ticket,
  'tool-case': ToolCase,
  utensils: Utensils,
  'paw-print': PawPrint,
  house: House,
  gift: Gift,
  dumbbell: Dumbbell,
  'book-open': BookOpen,
  'baggage-claim': BaggageClaim,
  mailbox: Mailbox,
  'receipt-text': ReceiptText,
};

export const ICON_OPTIONS = Object.keys(CATEGORY_ICONS);

/** Chaves aceitas pela API (`Category.color`). */
export const COLOR_OPTIONS = [
  'green',
  'blue',
  'purple',
  'pink',
  'red',
  'orange',
  'yellow',
] as const;

export type CategoryColor = (typeof COLOR_OPTIONS)[number];

/** Classes completas (o Tailwind precisa encontrá-las literalmente no código). */
export const COLOR_CLASSES: Record<
  CategoryColor,
  { base: string; text: string; bg: string; swatch: string }
> = {
  green: {
    base: 'text-green-base',
    text: 'text-green-dark',
    bg: 'bg-green-light',
    swatch: 'bg-green-base',
  },
  blue: {
    base: 'text-blue-base',
    text: 'text-blue-dark',
    bg: 'bg-blue-light',
    swatch: 'bg-blue-base',
  },
  purple: {
    base: 'text-purple-base',
    text: 'text-purple-dark',
    bg: 'bg-purple-light',
    swatch: 'bg-purple-base',
  },
  pink: {
    base: 'text-pink-base',
    text: 'text-pink-dark',
    bg: 'bg-pink-light',
    swatch: 'bg-pink-base',
  },
  red: { base: 'text-red-base', text: 'text-red-dark', bg: 'bg-red-light', swatch: 'bg-red-base' },
  orange: {
    base: 'text-orange-base',
    text: 'text-orange-dark',
    bg: 'bg-orange-light',
    swatch: 'bg-orange-base',
  },
  yellow: {
    base: 'text-yellow-base',
    text: 'text-yellow-dark',
    bg: 'bg-yellow-light',
    swatch: 'bg-yellow-base',
  },
};

export interface CategoryStyleSource {
  icon?: string | null;
  color?: string | null;
}

export function getCategoryIcon(icon?: string | null): LucideIcon {
  return (icon && CATEGORY_ICONS[icon]) || Tag;
}

export function getCategoryColor(color?: string | null) {
  const key = (COLOR_OPTIONS as readonly string[]).includes(color ?? '')
    ? (color as CategoryColor)
    : 'green';
  return COLOR_CLASSES[key];
}
