/**
 * MAISON ÉLÈVE — central brand & business configuration.
 * Everything client-specific lives here: name, wordmark, contact details,
 * opening hours, socials and delivery rules.
 *
 * NOTE: All contact details below are deliberate PLACEHOLDERS for the concept demo.
 * Replace them with the client's real details before going live.
 */
export const brand = {
  name: 'MAISON ÉLÈVE',
  /** Wordmark split for the typographic logo (see components/Wordmark.tsx) */
  wordmark: { primary: 'MAISON', secondary: 'ÉLÈVE' },
  monogram: 'MÉ',
  /** Optional: set to an imported image URL to use an image logo instead of the typographic wordmark */
  logoImage: null as string | null,
  tagline: 'An Experience Crafted Beyond the Ordinary.',
  descriptor: 'Patisserie & Boulangerie',
  established: 'Concept Atelier',

  contact: {
    phone: '+91 00000 00000',
    whatsapp: '+91 00000 00000',
    email: 'hello@maisoneleve.example',
    addressLines: ['Atelier address to be confirmed', 'City, State 000000', 'India'],
    isPlaceholder: true,
  },

  hours: [
    { days: 'Monday – Friday', time: '8:00 am – 9:00 pm' },
    { days: 'Saturday', time: '8:00 am – 10:00 pm' },
    { days: 'Sunday', time: '9:00 am – 8:00 pm' },
  ],

  socials: [
    { label: 'Instagram', handle: '@maisoneleve (placeholder)', href: '#' },
    { label: 'Pinterest', handle: 'Maison Élève (placeholder)', href: '#' },
    { label: 'Facebook', handle: 'Maison Élève (placeholder)', href: '#' },
  ],

  currency: { code: 'INR', locale: 'en-IN', symbol: '₹' },

  delivery: {
    /** Orders at or above this subtotal (₹) get free delivery */
    freeDeliveryThreshold: 2500,
    /** Flat delivery fee (₹) below the threshold */
    deliveryFee: 150,
    /** Earliest delivery: today + N days */
    minLeadDays: 1,
    /** Furthest bookable date: today + N days */
    maxLeadDays: 30,
    timeSlots: ['9:00 am – 12:00 pm', '12:00 pm – 3:00 pm', '3:00 pm – 6:00 pm', '6:00 pm – 9:00 pm'],
  },

  customCakes: {
    /** Custom cake enquiries need at least N days notice */
    leadDays: 3,
    types: ['Celebration Cake', 'Wedding Cake', 'Birthday Cake', 'Anniversary Cake', 'Entremet', 'Dessert Table'],
    flavours: ['Belgian Chocolate', 'Pistachio & Rose', 'Madagascan Vanilla', 'Hazelnut Praline', 'Raspberry & Lychee', 'Salted Caramel', 'Red Velvet'],
    sizes: ['0.5 kg (serves 4–6)', '1 kg (serves 8–10)', '1.5 kg (serves 12–15)', '2 kg (serves 16–20)', '3 kg+ / tiered'],
    occasions: ['Birthday', 'Wedding', 'Anniversary', 'Engagement', 'Corporate', 'Festive', 'Other'],
  },

  /** Payment methods shown at checkout — demo only, no payment is processed */
  paymentMethods: [
    { id: 'card', label: 'Credit / Debit Card', note: 'Demo only — no card is charged' },
    { id: 'upi', label: 'UPI', note: 'Demo only — no request is sent' },
    { id: 'cod', label: 'Pay on Delivery', note: 'Demo only' },
  ],

  orderPrefix: 'ME',
} as const;

export type Brand = typeof brand;
