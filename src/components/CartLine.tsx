import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { productFor, useCart, type CartItem } from '@/store/cart';
import { formatPrice } from '@/utils/format';
import { QuantityStepper } from './QuantityStepper';

export function CartLine({ item, onNavigate, large = false }: { item: CartItem; onNavigate?: () => void; large?: boolean }) {
  const product = productFor(item);
  const { increment, decrement, remove } = useCart();
  if (!product) return null;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.3 } }}
      className="flex gap-4 border-b border-espresso/10 py-5 sm:gap-6"
    >
      <Link to={`/product/${product.slug}`} onClick={onNavigate} className={large ? 'h-32 w-28 shrink-0 overflow-hidden bg-beige sm:h-40 sm:w-32' : 'h-24 w-20 shrink-0 overflow-hidden bg-beige'}>
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={`/product/${product.slug}`} onClick={onNavigate} className={large ? 'font-serif text-2xl leading-tight text-espresso hover:text-gold' : 'font-serif text-lg leading-tight text-espresso hover:text-gold'}>
              {product.name}
            </Link>
            <p className="mt-1 text-xs text-charcoal/55">{item.size} · {formatPrice(item.unitPrice)} each</p>
          </div>
          <p className="shrink-0 text-sm tabular-nums text-espresso">{formatPrice(item.unitPrice * item.qty)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantityStepper size="sm" value={item.qty} min={0} onDecrement={() => decrement(item.key)} onIncrement={() => increment(item.key)} />
          <button onClick={() => remove(item.key)} className="flex h-10 items-center gap-1.5 px-2 text-[0.62rem] uppercase tracking-[0.2em] text-charcoal/55 transition-colors hover:text-red-800" aria-label={`Remove ${product.name}`}>
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.4} /> Remove
          </button>
        </div>
      </div>
    </motion.li>
  );
}
