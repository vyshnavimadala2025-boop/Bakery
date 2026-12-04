import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { cn } from '@/utils/format';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn(align === 'center' && 'mx-auto text-center', 'max-w-3xl', className)}>
      {eyebrow && <p className={cn('eyebrow mb-5', light && 'text-champagne')}>{eyebrow}</p>}
      <h2 className={cn('display text-[2.4rem] sm:text-5xl lg:text-[3.6rem]', light && 'text-ivory')}>{title}</h2>
      {intro && <p className={cn('mt-6 max-w-xl text-[0.95rem] leading-relaxed', align === 'center' && 'mx-auto', light ? 'text-ivory/70' : 'text-charcoal/70')}>{intro}</p>}
    </Reveal>
  );
}
