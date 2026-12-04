import { Info } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/utils/format';

export function DemoNotice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-start gap-2.5 border border-gold/30 bg-champagne/10 px-4 py-3 text-xs leading-relaxed text-charcoal/75', className)}>
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
      <span>{children}</span>
    </p>
  );
}
