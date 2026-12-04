import { isoDateFromToday } from './format';

export type Errors<T> = Partial<Record<keyof T, string>>;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6–9 */
export const isIndianPhone = (v: string) => {
  const digits = v.replace(/[\s\-()]/g, '').replace(/^(\+91|0091|91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits);
};

export const isPincode = (v: string) => /^[1-9]\d{5}$/.test(v.trim());

export const required = (v: string, label: string) => (v.trim() ? undefined : `${label} is required`);

export function dateInRange(v: string, minDays: number, maxDays: number, label = 'Date') {
  if (!v) return `${label} is required`;
  if (v < isoDateFromToday(minDays)) return `Please choose a date at least ${minDays} day${minDays > 1 ? 's' : ''} from today`;
  if (v > isoDateFromToday(maxDays)) return `Please choose a date within ${maxDays} days`;
  return undefined;
}

export const hasErrors = <T,>(e: Errors<T>) => Object.values(e).some(Boolean);
