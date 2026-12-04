# MAISON ÉLÈVE — Premium Bakery Platform (Concept Demo)

*An Experience Crafted Beyond the Ordinary.*

A complete, front-end-only luxury patisserie e-commerce experience built with **React 18 + Vite 5 + TypeScript + Tailwind CSS 3**, **Framer Motion**, **lucide-react**, **react-router-dom 6** and **Zustand** (cart & wishlist persisted to `localStorage`). No backend, no paid APIs, no external image or font CDNs — everything is self-hosted, so the build works offline.

> **Demo disclaimer.** Checkout, payment, forms, contact details, testimonials and social links are placeholders. No payment is ever processed and no data leaves the browser.

---

## 1. Install

Requires **Node 18+** (tested on Node 22) and npm.

```bash
npm install
```

## 2. Development server

```bash
npm run dev          # http://localhost:5173
```

Other scripts:

| Script | What it does |
| --- | --- |
| `npm run typecheck` | `tsc --noEmit` — strict TypeScript check |
| `npm run build` | Type-check, then production build into `dist/` |
| `npm run preview` | Serve the built `dist/` locally (http://localhost:4173) |

## 3. Production build & hosting

```bash
npm run build
npm run preview      # optional local check
```

Upload the contents of `dist/` to any static host.

**SPA fallback (important):** the site uses clean URLs (`/menu`, `/product/pistachio-opera-cake`). Your host must serve `index.html` for unknown paths:

- **Netlify** — already handled by `public/_redirects` (copied into `dist/`).
- **Vercel** — already handled by `vercel.json`.
- **Apache** — add an `.htaccess` with `FallbackResource /index.html`.
- **Nginx** — `try_files $uri /index.html;`
- **GitHub Pages / hosts without rewrites** — switch to hash URLs: in `src/App.tsx` replace `BrowserRouter` with `HashRouter` (same import from `react-router-dom`).

Deploying under a sub-folder (e.g. `example.com/maison/`)? Set `base: '/maison/'` in `vite.config.ts` and `<BrowserRouter basename="/maison">`.

---

## 4. Project structure

```
src/
  assets/images/     Generated, optimised WebP photography + index.ts registry
  components/        Navbar, MobileMenu, Loader, Footer, CartDrawer, QuickViewModal,
                     ProductCard, Gallery (lightbox), forms, buttons (magnetic), Reveal…
  config/
    brand.ts         ← name, tagline, wordmark, contact, hours, socials, delivery rules,
                       custom-cake options, demo payment methods
    theme.ts         ← colour + font tokens and the shared easing curve
  data/
    products.ts      ← all products, sizes, prices, ingredients, allergens, collections
    content.ts       ← testimonials (demo), gallery, navigation links
  hooks/             useAddToCart, useScrolled, useLockBody, useMediaQuery, …
  layouts/           RootLayout (MotionConfig, page transitions, global overlays)
  pages/             Home, Shop (/menu), ProductDetail, CartPage, Checkout,
                     OrderConfirmation, OurStory, CustomCakes, Contact, NotFound
  store/             cart.ts, wishlist.ts (persisted), ui.ts, orders.ts
  styles/index.css   Tailwind layers, self-hosted @fontsource imports, reduced-motion rules
  utils/             formatting (₹ INR), validation, pricing / delivery rule
```

Routes: `/`, `/menu` (also `/shop`, `/collections`), `/menu?category=<slug>`, `/menu?view=wishlist`, `/product/:slug`, `/cart`, `/checkout`, `/order-confirmation`, `/our-story`, `/custom-cakes`, `/contact`, and a 404 for anything else.

---

## 5. Customisation guide

### Replace the logo
The logo is typographic by default (`src/components/Wordmark.tsx`), driven by `brand.wordmark` in `src/config/brand.ts`:

```ts
wordmark: { primary: 'MAISON', secondary: 'ÉLÈVE' },
```

To use an image logo instead:
1. Put the file in `src/assets/` (SVG or PNG with transparency is best), e.g. `src/assets/logo.svg`.
2. In `src/config/brand.ts`:
   ```ts
   import logo from '@/assets/logo.svg';
   // …
   logoImage: logo as string | null,
   ```
   The navbar, footer and mobile menu will render it automatically.
3. Replace `public/favicon.svg` with the client’s favicon. The loader uses the wordmark text; edit `src/components/Loader.tsx` if you want the image there too.

### Replace product photos
All images live in `src/assets/images/` and are registered in `src/assets/images/index.ts`.
- **Quickest:** overwrite a file with the same name (e.g. `p-croissant.webp`).
- **Or:** add a new file, import it in `index.ts`, and reference it in `src/data/products.ts` (`image` and `gallery`).
- Recommended: WebP or JPEG, ~1200–1600 px on the long edge, under ~300 KB. Product images are square-friendly (they are shown at 4:5 and 1:1 crops); hero/feature images should be wide.

| File | Used for |
| --- | --- |
| `hero.webp` | Home hero |
| `intro.webp`, `ingredients.webp` | Brand intro, story |
| `feature.webp` | “Not Just Baked. Beautifully Created.” |
| `customcake.webp` | Custom cake section & celebration product |
| `craft.webp`, `oven.webp`, `interior.webp` | Our Story |
| `col-*.webp` | The six collection cards |
| `p-*.webp` | Individual products |

### Update product names and prices
Edit `src/data/products.ts`. Each product has:

```ts
{
  id: 'p02',                       // unique, used by the cart — don’t reuse
  slug: 'french-butter-croissant', // URL: /product/french-butter-croissant
  name: 'French Butter Croissant',
  category: 'french-pastries',     // one of the collection slugs
  description: 'One-line card copy',
  story: 'Longer product-page copy',
  price: 180,                      // starting price in ₹ (INR)
  sizes: [                         // each size has its own absolute price
    { label: 'Single', price: 180 },
    { label: 'Box of 4', price: 680 },
  ],
  image, gallery: [...],
  ingredients: [...], allergens: [...],
  featured: true,                  // floats to top in “Featured” sort
  bestseller: true,                // shown in the home “Bestsellers” (first 8)
  badge: 'Baked Daily',            // optional label on the card
}
```

Collections (names, descriptions, images) are at the top of the same file. Allergen lists are **placeholders** — confirm real allergen data with the bakery before launch.

### Change brand colours
Colours are defined in two mirrored places — keep them in sync:
1. `tailwind.config.js` → `theme.extend.colors` (drives every utility class such as `bg-espresso`, `text-gold`).
2. `src/config/theme.ts` → `theme.colors` (for any JS usage).

| Token | Default | Role |
| --- | --- | --- |
| `ivory` | `#F8F4EC` | Page background |
| `champagne` | `#D8C29A` | Accents on dark backgrounds |
| `espresso` | `#241A16` | Headings, dark sections, primary buttons |
| `beige` | `#E8DED0` | Soft panels, image placeholders |
| `charcoal` | `#302A26` | Body text |
| `gold` | `#B99A67` | Eyebrows, highlights, focus rings |

Fonts (Cormorant Garamond for headings, Inter for body) are self-hosted via `@fontsource` and imported in `src/styles/index.css`; font families are set in `tailwind.config.js`.

### Customise business details
Everything client-specific is in **`src/config/brand.ts`**:
- `name`, `tagline`, `descriptor`
- `contact` — phone, WhatsApp, email, address lines (**currently placeholders**: `+91 00000 00000`, `hello@maisoneleve.example`)
- `hours` — opening hours shown in the footer and contact page
- `socials` — labels and URLs (placeholder `#` links; remove the `onClick={(e) => e.preventDefault()}` in `Footer.tsx` / `Contact.tsx` once real URLs are in)
- `delivery` — `freeDeliveryThreshold` (default ₹2,500), `deliveryFee` (default ₹150), `minLeadDays`, `maxLeadDays`, `timeSlots`
- `customCakes` — notice period, cake types, flavours, sizes, occasions
- `paymentMethods` — labels shown on the demo checkout
- `orderPrefix` — demo order reference prefix (`ME-XXXXXX`)

Testimonials (clearly labelled as demo content) and the gallery are in `src/data/content.ts`. The map on the Contact page is a styled placeholder (`MapPlaceholder` in `src/pages/Contact.tsx`) — swap in an embed when a real address exists.

---

## 6. Features

- Branded loader with typographic reveal (once per session; shortened for reduced motion)
- Transparent nav → cream on scroll, animated full-screen mobile menu, bag count with bump animation
- Cinematic hero with staggered word reveal, parallax and scroll indicator
- Six collections linking to the filtered menu; eight bestsellers with Add to Bag, Quick View modal and wishlist
- Editorial menu: grouped by collection by default; category tabs, search, price/name sort, wishlist view (all reflected in the URL)
- Product pages: gallery with thumbnails, size-dependent pricing, quantity, accordions (description, ingredients, allergen placeholders, delivery), related products
- Cart drawer + `/cart` page: add/remove, qty ±, free-delivery progress, configurable delivery rule, totals; persisted in `localStorage`
- Demo checkout with full validation (Indian mobile & PIN formats, date window, slot, payment method), generated `ME-XXXXXX` reference, cart cleared, confirmation page that states no money was collected
- Validated custom-cake enquiry (home + dedicated page), contact form and newsletter, each with a demo confirmation
- Instagram-style gallery with zoom lightbox (keyboard: Esc / arrows via buttons)
- Page transitions (AnimatePresence), scroll reveals, magnetic buttons on fine pointers, hover zoom, toasts
- Accessibility: skip link, labelled controls, focus rings, `aria-live` updates, Esc closes overlays, `MotionConfig reducedMotion="user"` + CSS `prefers-reduced-motion` overrides; animations use transform/opacity only

## 7. Photography

All photography was generated specifically for this concept in one consistent art direction (editorial patisserie still life, warm natural light, ivory/espresso/champagne palette, no people’s faces, no text or logos) and optimised to WebP. Replace with the client’s own photography before launch.
