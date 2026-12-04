import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/format';
import { Magnetic } from './Magnetic';

type Variant = 'solid' | 'outline' | 'ghost' | 'light' | 'outline-light';

const base =
  'group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap px-7 py-4 text-[0.7rem] font-medium uppercase tracking-[0.26em] transition-colors duration-500 ease-luxe disabled:cursor-not-allowed disabled:opacity-50 min-h-[48px]';

const variants: Record<Variant, string> = {
  solid: 'bg-espresso text-ivory hover:bg-charcoal',
  outline: 'border border-espresso/30 text-espresso hover:border-espresso',
  ghost: 'px-0 text-espresso',
  light: 'bg-ivory text-espresso hover:bg-beige',
  'outline-light': 'border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory/10',
};

/** Shimmer sweep — transform only */
const Sheen = () => (
  <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-champagne/25 to-transparent transition-transform duration-700 ease-luxe group-hover:translate-x-full" />
);

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  magnetic?: boolean;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, BtnProps>(function Button(
  { variant = 'solid', magnetic = false, className, children, ...rest },
  ref,
) {
  const btn = (
    <button ref={ref} className={cn(base, variants[variant], className)} {...rest}>
      {variant !== 'ghost' && <Sheen />}
      <span className="relative flex items-center gap-3">{children}</span>
    </button>
  );
  return magnetic ? <Magnetic>{btn}</Magnetic> : btn;
});

interface LinkBtnProps {
  to: string;
  variant?: Variant;
  magnetic?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

export function ButtonLink({ to, variant = 'solid', magnetic = false, className, children, onClick }: LinkBtnProps) {
  const link = (
    <Link to={to} onClick={onClick} className={cn(base, variants[variant], className)}>
      {variant !== 'ghost' && <Sheen />}
      <span className="relative flex items-center gap-3">{children}</span>
    </Link>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
