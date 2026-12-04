import { brand } from '@/config/brand';

const inr = new Intl.NumberFormat(brand.currency.locale, {
  style: 'currency',
  currency: brand.currency.code,
  maximumFractionDigits: 0,
});

export const formatPrice = (value: number) => inr.format(value);

export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');

/** ME-XXXXXX style demo reference (no ambiguous characters) */
export function generateOrderRef(prefix: string = brand.orderPrefix) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  const rand = new Uint32Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(rand);
  else for (let i = 0; i < 6; i++) rand[i] = Math.floor(Math.random() * 1e9);
  for (let i = 0; i < 6; i++) out += chars[rand[i] % chars.length];
  return `${prefix}-${out}`;
}

/** yyyy-mm-dd for <input type="date"> min/max, in local time */
export function isoDateFromToday(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function formatDate(iso: string) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
