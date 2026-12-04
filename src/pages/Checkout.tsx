import type { ReactNode } from 'react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { PageHeader } from '@/components/PageHeader';
import { SelectField, TextAreaField, TextField } from '@/components/Fields';
import { Button, ButtonLink } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { Totals } from '@/components/OrderSummary';
import { productFor, useCart, useCartSubtotal } from '@/store/cart';
import { useOrders } from '@/store/orders';
import { brand } from '@/config/brand';
import { deliveryFor } from '@/utils/pricing';
import { cn, formatPrice, generateOrderRef, isoDateFromToday } from '@/utils/format';
import { dateInRange, hasErrors, isEmail, isIndianPhone, isPincode, required, type Errors } from '@/utils/validation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

interface CheckoutForm {
  name: string;
  email: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  pincode: string;
  date: string;
  slot: string;
  notes: string;
  payment: string;
}

const empty: CheckoutForm = { name: '', email: '', phone: '', address1: '', address2: '', city: '', pincode: '', date: '', slot: '', notes: '', payment: '' };

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-espresso/10 pt-8">
      <legend className="flex items-baseline gap-4">
        <span className="font-serif text-lg italic text-gold">{n}</span>
        <span className="font-serif text-3xl text-espresso">{title}</span>
      </legend>
      <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function Checkout() {
  useDocumentTitle('Checkout');
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const subtotal = useCartSubtotal();
  const setLastOrder = useOrders((s) => s.setLastOrder);
  const navigate = useNavigate();
  const [form, setForm] = useState<CheckoutForm>(empty);
  const [errors, setErrors] = useState<Errors<CheckoutForm>>({});
  const [submitting, setSubmitting] = useState(false);
  const { minLeadDays, maxLeadDays, timeSlots } = brand.delivery;

  const set = (k: keyof CheckoutForm) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  if (items.length === 0 && !submitting) {
    return (
      <PageTransition>
        <PageHeader eyebrow="Checkout" title={<>Your bag is <em className="text-gold">empty.</em></>} intro="Add a few creations to your bag before checking out.">
          <div className="mt-10"><ButtonLink to="/menu">Explore the Menu</ButtonLink></div>
        </PageHeader>
      </PageTransition>
    );
  }

  const validate = (f: CheckoutForm): Errors<CheckoutForm> => ({
    name: required(f.name, 'Full name') ?? (f.name.trim().length < 2 ? 'Please enter your full name' : undefined),
    email: required(f.email, 'Email') ?? (isEmail(f.email) ? undefined : 'Enter a valid email address'),
    phone: required(f.phone, 'Phone') ?? (isIndianPhone(f.phone) ? undefined : 'Enter a valid 10-digit mobile number'),
    address1: required(f.address1, 'Address') ?? (f.address1.trim().length < 5 ? 'Please enter a complete address' : undefined),
    city: required(f.city, 'City'),
    pincode: required(f.pincode, 'PIN code') ?? (isPincode(f.pincode) ? undefined : 'Enter a valid 6-digit PIN code'),
    date: dateInRange(f.date, minLeadDays, maxLeadDays, 'Delivery date'),
    slot: f.slot ? undefined : 'Please choose a time slot',
    payment: f.payment ? undefined : 'Please choose a payment method',
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er = validate(form);
    setErrors(er);
    if (hasErrors(er)) {
      const first = (Object.keys(er) as (keyof CheckoutForm)[]).find((k) => er[k]);
      if (first) document.getElementById(first === 'payment' ? 'payment-card' : `co-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    const delivery = deliveryFor(subtotal);
    const ref = generateOrderRef();
    setLastOrder({
      ref,
      placedAt: new Date().toISOString(),
      customer: { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() },
      address: [form.address1, form.address2, form.city, form.pincode].filter(Boolean).join(', '),
      deliveryDate: form.date,
      timeSlot: form.slot,
      paymentMethod: brand.paymentMethods.find((p) => p.id === form.payment)?.label ?? form.payment,
      lines: items.map((i) => ({ name: productFor(i)?.name ?? 'Item', size: i.size, qty: i.qty, lineTotal: i.qty * i.unitPrice })),
      subtotal,
      delivery,
      total: subtotal + delivery,
    });
    // Short pause for a considered feel; no network request is made.
    window.setTimeout(() => {
      clear();
      navigate('/order-confirmation', { replace: true });
    }, 700);
  };

  return (
    <PageTransition>
      <PageHeader eyebrow="Checkout" title={<>Almost <em className="text-gold">Yours.</em></>} />
      <section className="container-luxe pb-24 sm:pb-32">
        <form onSubmit={submit} noValidate className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-14 lg:col-span-7">
            <DemoNotice>
              This is a <strong>demonstration checkout</strong>. No payment is processed, no money is collected and no order is sent to a bakery.
            </DemoNotice>

            <Step n="01" title="Your Details">
              <TextField label="Full name" name="co-name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} className="sm:col-span-2" />
              <TextField label="Email" name="co-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
              <TextField label="Phone" name="co-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" value={form.phone} onChange={set('phone')} error={errors.phone} />
            </Step>

            <Step n="02" title="Delivery Address">
              <TextField label="Address" name="co-address1" autoComplete="address-line1" placeholder="House, street, area" value={form.address1} onChange={set('address1')} error={errors.address1} className="sm:col-span-2" />
              <TextField label="Apartment, landmark" name="co-address2" optional autoComplete="address-line2" value={form.address2} onChange={set('address2')} className="sm:col-span-2" />
              <TextField label="City" name="co-city" autoComplete="address-level2" value={form.city} onChange={set('city')} error={errors.city} />
              <TextField label="PIN code" name="co-pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={form.pincode} onChange={set('pincode')} error={errors.pincode} />
            </Step>

            <Step n="03" title="Delivery Time">
              <TextField
                label="Delivery date"
                name="co-date"
                type="date"
                min={isoDateFromToday(minLeadDays)}
                max={isoDateFromToday(maxLeadDays)}
                value={form.date}
                onChange={set('date')}
                error={errors.date}
                hint={`From ${minLeadDays === 1 ? 'tomorrow' : `${minLeadDays} days`} onward`}
              />
              <SelectField label="Time slot" name="co-slot" options={timeSlots} value={form.slot} onChange={set('slot')} error={errors.slot} placeholder="Choose a slot" />
              <TextAreaField label="Notes for the courier" name="co-notes" optional value={form.notes} onChange={set('notes')} className="sm:col-span-2" />
            </Step>

            <fieldset className="border-t border-espresso/10 pt-8">
              <legend className="flex items-baseline gap-4">
                <span className="font-serif text-lg italic text-gold">04</span>
                <span className="font-serif text-3xl text-espresso">Payment</span>
                <span className="ml-1 border border-gold/40 px-2 py-0.5 text-[0.58rem] uppercase tracking-[0.2em] text-gold">Demo</span>
              </legend>
              <div className="mt-8 grid gap-3" role="radiogroup" aria-label="Payment method">
                {brand.paymentMethods.map((m) => (
                  <label
                    key={m.id}
                    className={cn(
                      'flex cursor-pointer items-center gap-4 border px-5 py-4 transition-colors',
                      form.payment === m.id ? 'border-espresso bg-beige/50' : 'border-espresso/15 hover:border-espresso/40',
                      errors.payment && 'border-red-800/40',
                    )}
                  >
                    <input id={`payment-${m.id}`} type="radio" name="payment" value={m.id} checked={form.payment === m.id} onChange={set('payment')} className="h-4 w-4 accent-[#241A16]" />
                    <span className="flex-1">
                      <span className="block text-sm text-espresso">{m.label}</span>
                      <span className="block text-xs text-charcoal/55">{m.note}</span>
                    </span>
                  </label>
                ))}
                {errors.payment && <p role="alert" className="text-xs text-red-800">{errors.payment}</p>}
              </div>
            </fieldset>
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-6 bg-beige/50 p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="font-serif text-3xl">Order Summary</h2>
              <ul className="divide-y divide-espresso/10">
                {items.map((i) => {
                  const p = productFor(i);
                  if (!p) return null;
                  return (
                    <li key={i.key} className="flex items-center gap-4 py-4">
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-beige">
                        <img src={p.image} alt="" className="h-full w-full object-cover" />
                        <span className="absolute -right-0 -top-0 flex h-5 min-w-5 items-center justify-center bg-espresso px-1 text-[0.6rem] text-ivory">{i.qty}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-lg text-espresso">{p.name}</p>
                        <p className="text-xs text-charcoal/55">{i.size}</p>
                      </div>
                      <p className="text-sm tabular-nums">{formatPrice(i.qty * i.unitPrice)}</p>
                    </li>
                  );
                })}
              </ul>
              <Totals subtotal={subtotal} />
              <Button type="submit" className="w-full" disabled={submitting}>
                <Lock className="h-3.5 w-3.5" strokeWidth={1.5} /> {submitting ? 'Placing demo order…' : 'Place Demo Order'}
              </Button>
              <p className="text-center text-[0.68rem] text-charcoal/50">No payment will be taken. This completes a demonstration only.</p>
            </div>
          </aside>
        </form>
      </section>
    </PageTransition>
  );
}
