import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { brand } from '@/config/brand';
import { generateOrderRef, isoDateFromToday, formatDate } from '@/utils/format';
import { dateInRange, hasErrors, isEmail, isIndianPhone, required, type Errors } from '@/utils/validation';
import { SelectField, TextAreaField, TextField } from './Fields';
import { Button } from './Button';
import { SuccessPanel } from './SuccessPanel';
import { DemoNotice } from './DemoNotice';

interface CakeForm {
  name: string;
  phone: string;
  email: string;
  cakeType: string;
  flavour: string;
  size: string;
  occasion: string;
  date: string;
  message: string;
  instructions: string;
}

const empty: CakeForm = { name: '', phone: '', email: '', cakeType: '', flavour: '', size: '', occasion: '', date: '', message: '', instructions: '' };

/** `detailed` adds email, occasion and personalisation fields (used on the Custom Cakes page). */
export function CustomCakeForm({ detailed = false }: { detailed?: boolean }) {
  const [form, setForm] = useState<CakeForm>(empty);
  const [errors, setErrors] = useState<Errors<CakeForm>>({});
  const [ref, setRef] = useState<string | null>(null);
  const { leadDays, types, flavours, sizes, occasions } = brand.customCakes;

  const set = (k: keyof CakeForm) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = (f: CakeForm): Errors<CakeForm> => ({
    name: required(f.name, 'Your name') ?? (f.name.trim().length < 2 ? 'Please enter your full name' : undefined),
    phone: required(f.phone, 'Phone number') ?? (isIndianPhone(f.phone) ? undefined : 'Enter a valid 10-digit mobile number'),
    email: detailed ? required(f.email, 'Email') ?? (isEmail(f.email) ? undefined : 'Enter a valid email address') : undefined,
    cakeType: f.cakeType ? undefined : 'Please choose a cake type',
    flavour: f.flavour ? undefined : 'Please choose a flavour',
    size: f.size ? undefined : 'Please choose a size',
    occasion: detailed && !f.occasion ? 'Please choose an occasion' : undefined,
    date: dateInRange(f.date, leadDays, 120, 'Celebration date'),
    message: f.message.length > 60 ? 'Keep the cake message under 60 characters' : undefined,
    instructions: f.instructions.length > 600 ? 'Please keep instructions under 600 characters' : undefined,
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er = validate(form);
    setErrors(er);
    if (hasErrors(er)) {
      const first = Object.keys(er).find((k) => er[k as keyof CakeForm]);
      if (first) document.getElementById(`cake-${first}`)?.focus();
      return;
    }
    setRef(generateOrderRef('MEC'));
  };

  return (
    <AnimatePresence mode="wait">
      {ref ? (
        <SuccessPanel
          key="ok"
          title="Your enquiry has been received."
          action={<Button variant="outline" onClick={() => { setForm(empty); setRef(null); }}>Start another enquiry</Button>}
        >
          <p>
            Thank you, {form.name.split(' ')[0]}. Your demo enquiry reference is <strong className="font-medium text-espresso">{ref}</strong> for a{' '}
            {form.size.split(' (')[0]} {form.flavour} {form.cakeType.toLowerCase()} on {formatDate(form.date)}.
          </p>
          <p className="mt-3 text-xs text-charcoal/55">This is a demonstration — no enquiry has been sent and no payment has been taken.</p>
        </SuccessPanel>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <TextField label="Full name" name="cake-name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
          <TextField label="Phone" name="cake-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" value={form.phone} onChange={set('phone')} error={errors.phone} />
          {detailed && <TextField label="Email" name="cake-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />}
          {detailed && <SelectField label="Occasion" name="cake-occasion" options={occasions} value={form.occasion} onChange={set('occasion')} error={errors.occasion} />}
          <SelectField label="Cake type" name="cake-cakeType" options={types} value={form.cakeType} onChange={set('cakeType')} error={errors.cakeType} />
          <SelectField label="Flavour" name="cake-flavour" options={flavours} value={form.flavour} onChange={set('flavour')} error={errors.flavour} />
          <SelectField label="Size" name="cake-size" options={sizes} value={form.size} onChange={set('size')} error={errors.size} />
          <TextField
            label="Celebration date"
            name="cake-date"
            type="date"
            min={isoDateFromToday(leadDays)}
            max={isoDateFromToday(120)}
            value={form.date}
            onChange={set('date')}
            error={errors.date}
            hint={`At least ${leadDays} days’ notice`}
          />
          {detailed && (
            <TextField label="Message on the cake" name="cake-message" optional maxLength={60} placeholder="e.g. Joyeux Anniversaire" value={form.message} onChange={set('message')} error={errors.message} className="sm:col-span-2" />
          )}
          <TextAreaField
            label={detailed ? 'Design & personalisation' : 'Special instructions'}
            name="cake-instructions"
            optional
            placeholder="Colours, inspiration, dietary needs…"
            value={form.instructions}
            onChange={set('instructions')}
            error={errors.instructions}
            className="sm:col-span-2"
          />
          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <DemoNotice className="sm:max-w-sm">Demo form — your details stay in this browser and nothing is sent.</DemoNotice>
            <Button type="submit" magnetic>Request Your Creation</Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
