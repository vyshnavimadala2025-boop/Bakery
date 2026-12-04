import { Link } from 'react-router-dom';
import { brand } from '@/config/brand';
import { collections } from '@/data/products';
import { navLinks } from '@/data/content';
import { Wordmark } from './Wordmark';
import { NewsletterForm } from './NewsletterForm';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="grain relative bg-espresso text-ivory/70">
      <div className="container-luxe relative pb-10 pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark light size="md" className="!items-start" />
            <p className="mt-6 max-w-xs font-serif text-xl italic leading-snug text-ivory/80">{brand.tagline}</p>
            <div className="mt-8 max-w-sm">
              <p className="eyebrow mb-1 text-champagne">The Letter</p>
              <NewsletterForm light compact id="footer-newsletter" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="eyebrow mb-5 text-champagne">Maison</h3>
              <ul className="space-y-3 text-sm">
                {navLinks.map((l) => (
                  <li key={l.to}><Link to={l.to} className="link-underline hover:text-ivory">{l.label}</Link></li>
                ))}
                <li><Link to="/cart" className="link-underline hover:text-ivory">Your Bag</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="eyebrow mb-5 text-champagne">Collections</h3>
              <ul className="space-y-3 text-sm">
                {collections.map((c) => (
                  <li key={c.slug}><Link to={`/menu?category=${c.slug}`} className="link-underline hover:text-ivory">{c.name}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="eyebrow mb-5 text-champagne">Hours</h3>
              <ul className="space-y-3 text-sm">
                {brand.hours.map((h) => (
                  <li key={h.days}><span className="block text-ivory/90">{h.days}</span>{h.time}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-5 text-champagne">Contact <span className="ml-1 normal-case tracking-normal text-ivory/40">(placeholder)</span></h3>
            <address className="space-y-1.5 text-sm not-italic">
              {brand.contact.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
              <a href={`tel:${brand.contact.phone.replace(/\s/g, '')}`} className="block pt-3 hover:text-ivory">{brand.contact.phone}</a>
              <a href={`mailto:${brand.contact.email}`} className="block hover:text-ivory">{brand.contact.email}</a>
            </address>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.66rem] uppercase tracking-[0.22em]">
              {brand.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} onClick={(e) => e.preventDefault()} className="link-underline hover:text-champagne" aria-label={`${s.label} (placeholder link)`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {brand.name}. All rights reserved.</p>
          <p>Concept demonstration · Contact details, reviews and checkout are placeholders.</p>
        </div>
      </div>
    </footer>
  );
}
