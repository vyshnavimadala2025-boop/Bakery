import { Truck } from 'lucide-react';
import { brand } from '@/config/brand';
import { amountToFreeDelivery, deliveryFor } from '@/utils/pricing';
import { formatPrice } from '@/utils/format';

export function FreeDeliveryProgress({ subtotal }: { subtotal: number }) {
  const remaining = amountToFreeDelivery(subtotal);
  const pct = Math.min(100, (subtotal / brand.delivery.freeDeliveryThreshold) * 100);
  return (
    <div>
      <p className="flex items-center gap-2 text-xs text-charcoal/70">
        <Truck className="h-3.5 w-3.5 text-gold" strokeWidth={1.4} />
        {remaining > 0 ? (
          <span>Add <strong className="font-medium text-espresso">{formatPrice(remaining)}</strong> for complimentary delivery</span>
        ) : (
          <span>You’ve unlocked <strong className="font-medium text-espresso">complimentary delivery</strong></span>
        )}
      </p>
      <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-espresso/10">
        <div className="h-full origin-left bg-gold transition-transform duration-700 ease-luxe" style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
    </div>
  );
}

export function Totals({ subtotal }: { subtotal: number }) {
  const delivery = deliveryFor(subtotal);
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between"><dt className="text-charcoal/70">Subtotal</dt><dd className="tabular-nums text-espresso">{formatPrice(subtotal)}</dd></div>
      <div className="flex justify-between">
        <dt className="text-charcoal/70">Delivery</dt>
        <dd className="tabular-nums text-espresso">{delivery === 0 ? 'Complimentary' : formatPrice(delivery)}</dd>
      </div>
      <div className="flex justify-between border-t border-espresso/10 pt-4 font-serif text-2xl text-espresso">
        <dt>Total</dt><dd className="tabular-nums">{formatPrice(subtotal + delivery)}</dd>
      </div>
      <p className="text-[0.7rem] text-charcoal/50">
        Free delivery on orders over {formatPrice(brand.delivery.freeDeliveryThreshold)}; otherwise {formatPrice(brand.delivery.deliveryFee)}. Prices include taxes (demo).
      </p>
    </dl>
  );
}
