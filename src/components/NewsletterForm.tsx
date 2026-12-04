import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { isEmail } from '@/utils/validation';
import { cn } from '@/utils/format';

export function NewsletterForm({ light = false, compact = false, id = 'newsletter' }: { light?: boolean; compact?: boolean; id?: string }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return setError('Please enter your email address');
    if (!isEmail(email)) return setError('Please enter a valid email address');
    setError('');
    setDone(true);
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn('flex items-center gap-3 py-3 text-sm', light ? 'text-ivory/85' : 'text-charcoal')}
            role="status"
          >
            <Check className="h-4 w-4 text-gold" strokeWidth={1.5} />
            Merci — you’re on the list. (Demo: no email has been stored or sent.)
          </motion.p>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="w-full">
            <label htmlFor={id} className="sr-only">Email address</label>
            <div className={cn('flex items-center border-b transition-colors focus-within:border-gold', light ? 'border-ivory/30' : 'border-espresso/25', error && 'border-red-700/60')}>
              <input
                id={id}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
                placeholder="Your email address"
                aria-invalid={!!error}
                className={cn('min-w-0 flex-1 bg-transparent py-4 text-[0.95rem] focus:outline-none', light ? 'text-ivory placeholder:text-ivory/40' : 'text-espresso placeholder:text-charcoal/40', compact && 'py-3 text-sm')}
              />
              <button type="submit" className={cn('group flex shrink-0 items-center gap-2 py-3 pl-4 text-[0.66rem] font-medium uppercase tracking-[0.24em]', light ? 'text-champagne' : 'text-espresso')}>
                Subscribe
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.3} />
              </button>
            </div>
            {error && <p role="alert" className={cn('mt-2 text-xs', light ? 'text-red-300' : 'text-red-800')}>{error}</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
