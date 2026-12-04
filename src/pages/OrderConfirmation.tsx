import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { ButtonLink } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { useOrders } from '@/store/orders';
import { formatDate, formatPrice } from '@/utils/format';
import { theme } from '@/config/theme';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function OrderConfirmation() {
  useDocumentTitle('Order confirmed');
  const order = useOrders((s) => s.lastOrder);

  if (!order) {
    return (
      <PageTransition>
        <section className="container-luxe min-h-[70svh] pb-24 pt-40">
          <p className="eyebrow">Order</p>
          <h1 className="display mt-5 text-5xl">No recent order found.</h1>
          <p className="mt-5 text-sm text-charcoal/65">Demo orders are kept only for this browser session.</p>
          <div className="mt-10"><ButtonLink to="/menu">Explore the Menu</ButtonLink></div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="container-luxe pb-24 pt-32 sm:pt-40">
        <div className="mx-auto max-w-3xl">
          <motion.span
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: theme.ease }}
            className="flex h-16 w-16 items-center justify-center rounded-full border border-gold text-gold"
          >
            <Check className="h-7 w-7" strokeWidth={1.1} />
          </motion.span>
          <p className="eyebrow mt-8">Demo order placed</p>
          <h1 className="display mt-4 text-[2.8rem] sm:text-6xl">Merci, {order.customer.name.split(' ')[0]}.</h1>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-charcoal/70">
            Your demonstration order has been recorded in this browser. Reference:
          </p>
          <p className="mt-3 inline-block border border-espresso/15 px-5 py-3 font-serif text-3xl tracking-[0.12em] text-espresso">{order.ref}</p>

          <DemoNotice className="mt-8">
            This was a demo checkout. <strong>No payment was collected</strong>, nothing was charged and no order was sent to a bakery.
          </DemoNotice>

          <div className="mt-12 grid gap-10 border-t border-espresso/10 pt-10 sm:grid-cols-2">
            <div className="space-y-5 text-sm">
              <div><p className="eyebrow mb-2">Delivery</p><p className="text-espresso">{formatDate(order.deliveryDate)}</p><p className="text-charcoal/65">{order.timeSlot}</p></div>
              <div><p className="eyebrow mb-2">Address</p><p className="text-charcoal/75">{order.address}</p></div>
              <div><p className="eyebrow mb-2">Contact</p><p className="text-charcoal/75">{order.customer.email}<br />{order.customer.phone}</p></div>
              <div><p className="eyebrow mb-2">Payment (demo)</p><p className="text-charcoal/75">{order.paymentMethod} — not charged</p></div>
            </div>
            <div className="bg-beige/50 p-6">
              <ul className="space-y-3 text-sm">
                {order.lines.map((l, i) => (
                  <li key={i} className="flex justify-between gap-4">
                    <span className="text-charcoal/80">{l.qty} × {l.name} <span className="text-charcoal/50">· {l.size}</span></span>
                    <span className="shrink-0 tabular-nums">{formatPrice(l.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-5 space-y-2 border-t border-espresso/10 pt-4 text-sm">
                <div className="flex justify-between"><dt className="text-charcoal/65">Subtotal</dt><dd className="tabular-nums">{formatPrice(order.subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-charcoal/65">Delivery</dt><dd className="tabular-nums">{order.delivery ? formatPrice(order.delivery) : 'Complimentary'}</dd></div>
                <div className="flex justify-between pt-2 font-serif text-2xl"><dt>Total (not charged)</dt><dd className="tabular-nums">{formatPrice(order.total)}</dd></div>
              </dl>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/menu" magnetic>Continue Exploring</ButtonLink>
            <ButtonLink to="/" variant="outline" magnetic>Return Home</ButtonLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
