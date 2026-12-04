import { Minus, Plus } from 'lucide-react';
import { cn } from '@/utils/format';

export function QuantityStepper({
  value, onDecrement, onIncrement, min = 1, max = 20, size = 'md', label = 'Quantity',
}: {
  value: number; onDecrement: () => void; onIncrement: () => void; min?: number; max?: number; size?: 'sm' | 'md'; label?: string;
}) {
  const btn = cn('flex items-center justify-center text-espresso transition-colors hover:bg-beige disabled:opacity-30', size === 'sm' ? 'h-9 w-9' : 'h-12 w-12');
  return (
    <div className="inline-flex items-center border border-espresso/20" role="group" aria-label={label}>
      <button type="button" className={btn} onClick={onDecrement} disabled={value <= min} aria-label="Decrease quantity">
        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
      <span className={cn('text-center text-sm tabular-nums text-espresso', size === 'sm' ? 'w-8' : 'w-10')} aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={onIncrement} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
