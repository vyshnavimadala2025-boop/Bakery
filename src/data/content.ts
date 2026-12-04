import { images } from '@/assets/images';

/** DEMONSTRATION testimonials — illustrative only, not real customer reviews. */
export const testimonials = [
  {
    quote: 'The croissant shattered exactly the way it does in Paris. Every detail felt considered — from the box to the last crumb.',
    name: 'Demo Guest A.',
    context: 'Sample review · Morning order',
  },
  {
    quote: 'Our anniversary cake was the quiet centrepiece of the evening. Elegant, restrained, and the pistachio was extraordinary.',
    name: 'Demo Guest R.',
    context: 'Sample review · Celebration cake',
  },
  {
    quote: 'The gift box felt like opening jewellery. Beautifully balanced flavours, nothing overly sweet.',
    name: 'Demo Guest S.',
    context: 'Sample review · Gifting',
  },
];

export const galleryImages = [
  { src: images.pCroissant, alt: 'Golden butter croissants on an ivory plate' },
  { src: images.feature, alt: 'A row of glossy French pastries on a dark shelf' },
  { src: images.pOpera, alt: 'A slice of pistachio opera cake' },
  { src: images.oven, alt: 'Fresh loaves drawn from a stone deck oven' },
  { src: images.pMacarons, alt: 'Stacked dark chocolate macarons' },
  { src: images.customcake, alt: 'A three-tier ivory celebration cake with sugar flowers' },
  { src: images.pEclair, alt: 'Vanilla bean éclairs on marble' },
  { src: images.ingredients, alt: 'Flour, butter, eggs, vanilla and chocolate on stone' },
  { src: images.pPralineTart, alt: 'Hazelnut praline tart with caramelised hazelnuts' },
];

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Collections', to: '/#collections' },
  { label: 'Menu', to: '/menu' },
  { label: 'Custom Cakes', to: '/custom-cakes' },
  { label: 'Contact', to: '/contact' },
];
