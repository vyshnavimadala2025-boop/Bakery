import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { SelectField, TextAreaField, TextField } from '@/components/Fields';
import { Button } from '@/components/Button';
import { SuccessPanel } from '@/components/SuccessPanel';
import { DemoNotice } from '@/components/DemoNotice';
import { brand } from '@/config/brand';
import { hasErrors, isEmail, isIndianPhone, required, type Errors } from '@/utils/validation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

interface ContactForm { name: string; email: string; phone: string; subject: string; message: string }
const empty: ContactForm = { name: '', email: '', phone: '', subject: '', message: '' };
const subjects = ['General enquiry', 'Orders & delivery', 'Custom cakes', 'Corporate gifting', 'Press & partnerships'];

function MapPlaceholder() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-beige sm:aspect-[16/9] lg:aspect-[4/3]" role="img" aria-label="Map placeholder — location to be confirmed">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#302A26" strokeOpacity=".06" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#grid)" />
        <path d="M-10 210 C 80 180, 140 240, 220 200 S 360 120, 420 150" fill="none" stroke="#D8C29A" strokeWidth="14" strokeOpacity=".45" />
        <path d="M60 -10 L 120 320" stroke="#302A26" strokeOpacity=".12" strokeWidth="6" />
        <path d="M-10 90 L 420 60" stroke="#302A26" strokeOpacity=".12" strokeWidth="5" />
        <path d="M250 -10 L 300 320" stroke="#302A26" strokeOpacity=".1" strokeWidth="4" />
        <path d="M-10 260 L 420 280" stroke="#302A26" strokeOpacity=".08" strokeWidth="3" />
        <rect x="140" y="110" width="60" height="40" fill="#302A26" fillOpacity=".05" />
        <rect x="270" y="170" width="70" height="50" fill="#302A26" fillOpacity=".05" />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <motion.span animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-champagne shadow-lg">
          <MapPin className="h-5 w-5" strokeWidth={1.4} />
        </motion.span>
        <span className="mt-2 h-1.5 w-6 rounded-full bg-espresso/20" />
      </div>
      <p className="absolute bottom-4 left-4 bg-ivory/90 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.22em] text-charcoal/70">Map placeholder · location to be confirmed</p>
    </div>
  );
}

export default function Contact() {
  useDocumentTitle('Contact');
  const [form, setForm] = useState<ContactForm>(empty);
  const [errors, setErrors] = useState<Errors<ContactForm>>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof ContactForm) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Errors<ContactForm> = {
      name: required(form.name, 'Name'),
      email: required(form.email, 'Email') ?? (isEmail(form.email) ? undefined : 'Enter a valid email address'),
      phone: form.phone && !isIndianPhone(form.phone) ? 'Enter a valid 10-digit mobile number' : undefined,
      subject: form.subject ? undefined : 'Please choose a subject',
      message: required(form.message, 'Message') ?? (form.message.trim().length < 10 ? 'Please write a little more (10+ characters)' : undefined),
    };
    setErrors(er);
    if (hasErrors(er)) {
      const first = (Object.keys(er) as (keyof ContactForm)[]).find((k) => er[k]);
      if (first) document.getElementById(`ct-${first}`)?.focus();
      return;
    }
    setSent(true);
  };

  const tel = brand.contact.phone.replace(/\s/g, '');

  return (
    <PageTransition>
      <PageHeader eyebrow="Contact" title={<>We’d Love to <em className="text-gold">Hear From You</em></>} intro="For orders, celebrations or simply a recommendation — write to us and the atelier will respond." />

      <section className="container-luxe pb-24 sm:pb-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {sent ? (
                <SuccessPanel key="ok" title="Your message is on its way." action={<Button variant="outline" onClick={() => { setForm(empty); setSent(false); }}>Send another message</Button>}>
                  Thank you, {form.name.split(' ')[0]}. In this demo nothing has actually been sent — in production the atelier would reply to {form.email}.
                </SuccessPanel>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  <TextField label="Name" name="ct-name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
                  <TextField label="Email" name="ct-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
                  <TextField label="Phone" name="ct-phone" type="tel" optional autoComplete="tel" value={form.phone} onChange={set('phone')} error={errors.phone} />
                  <SelectField label="Subject" name="ct-subject" options={subjects} value={form.subject} onChange={set('subject')} error={errors.subject} />
                  <TextAreaField label="Message" name="ct-message" rows={5} value={form.message} onChange={set('message')} error={errors.message} className="sm:col-span-2" />
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <DemoNotice className="sm:max-w-sm">Demo form — nothing is sent or stored.</DemoNotice>
                    <Button type="submit" magnetic>Send Message</Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.1} className="space-y-10 lg:col-span-5">
            <MapPlaceholder />
            <div>
              <p className="eyebrow mb-4">The Atelier <span className="ml-1 normal-case tracking-normal text-charcoal/45">— placeholder details</span></p>
              <ul className="space-y-4 text-sm text-charcoal/80">
                <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} /><span>{brand.contact.addressLines.join(', ')}</span></li>
                <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} /><a href={`tel:${tel}`} className="link-underline">{brand.contact.phone}</a></li>
                <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} /><a href={`mailto:${brand.contact.email}`} className="link-underline">{brand.contact.email}</a></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Hours</p>
              <ul className="space-y-2 text-sm">
                {brand.hours.map((h) => (
                  <li key={h.days} className="flex items-center justify-between gap-4 border-b border-espresso/10 pb-2">
                    <span className="flex items-center gap-2 text-charcoal/80"><Clock className="h-3.5 w-3.5 text-gold" strokeWidth={1.4} />{h.days}</span>
                    <span className="tabular-nums text-espresso">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Follow</p>
              <ul className="flex flex-wrap gap-3">
                {brand.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} onClick={(e) => e.preventDefault()} className="inline-flex min-h-[44px] items-center border border-espresso/15 px-4 text-[0.64rem] uppercase tracking-[0.22em] text-espresso transition-colors hover:border-espresso" aria-label={`${s.label} — placeholder link`}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-charcoal/45">Social links are placeholders for the concept demo.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
