/**
 * MAISON ÉLÈVE — product catalogue.
 * Edit names, prices (₹, INR), sizes, descriptions and images here.
 * `price` is the starting price; each size carries its own absolute price.
 */
import { images } from '@/assets/images';

export type CategorySlug =
  | 'artisan-breads'
  | 'signature-cakes'
  | 'french-pastries'
  | 'gourmet-desserts'
  | 'cookies-chocolates'
  | 'celebration-specials';

export interface Collection {
  slug: CategorySlug;
  name: string;
  short: string;
  description: string;
  image: string;
}

export interface ProductSize {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  /** One-line description for cards */
  description: string;
  /** Longer editorial description for the product page */
  story: string;
  price: number;
  sizes: ProductSize[];
  image: string;
  gallery: string[];
  ingredients: string[];
  allergens: string[];
  featured?: boolean;
  bestseller?: boolean;
  badge?: string;
}

export const collections: Collection[] = [
  {
    slug: 'artisan-breads',
    name: 'Artisan Breads',
    short: 'Slow-fermented, stone-baked',
    description: 'Naturally leavened loaves with a deep crust and an open, tender crumb — fermented slowly for flavour.',
    image: images.colBreads,
  },
  {
    slug: 'signature-cakes',
    name: 'Signature Cakes',
    short: 'The house classics',
    description: 'Layered with precision and finished by hand — the cakes that define the maison.',
    image: images.colCakes,
  },
  {
    slug: 'french-pastries',
    name: 'French Pastries',
    short: 'Laminated by hand',
    description: 'Viennoiserie and pâtisserie made with cultured butter and patience, baked fresh each morning.',
    image: images.colPastries,
  },
  {
    slug: 'gourmet-desserts',
    name: 'Gourmet Desserts',
    short: 'Plated-dessert finesse',
    description: 'Tarts, cheesecakes and entremets composed with the balance of a fine-dining dessert.',
    image: images.colDesserts,
  },
  {
    slug: 'cookies-chocolates',
    name: 'Cookies & Chocolates',
    short: 'Small, perfect indulgences',
    description: 'Macarons, brownies and hand-finished confections — ideal for gifting, or for keeping.',
    image: images.colCookies,
  },
  {
    slug: 'celebration-specials',
    name: 'Celebration Specials',
    short: 'For the moments that matter',
    description: 'Statement cakes and celebration pieces, designed to be remembered long after the last slice.',
    image: images.colCelebration,
  },
];

const cakeSizes = (half: number): ProductSize[] => [
  { label: '0.5 kg', price: half },
  { label: '1 kg', price: Math.round((half * 1.85) / 10) * 10 },
  { label: '1.5 kg', price: Math.round((half * 2.65) / 10) * 10 },
];

const ALLERGEN_NOTE = 'Placeholder allergen list — confirm with the bakery before ordering.';

export const products: Product[] = [
  {
    id: 'p01',
    slug: 'signature-belgian-chocolate-cake',
    name: 'Signature Belgian Chocolate Cake',
    category: 'signature-cakes',
    description: 'Layers of dark chocolate sponge and silken ganache under a mirror glaze.',
    story:
      'Our most requested creation. Moist dark chocolate sponge is layered with a 64% Belgian chocolate ganache, then finished with a glossy mirror glaze and hand-shaved curls. Deep, rounded and never overly sweet.',
    price: 1450,
    sizes: cakeSizes(1450),
    image: images.pChocolateCake,
    gallery: [images.pChocolateCake, images.colCakes, images.ingredients],
    ingredients: ['Belgian dark chocolate (64%)', 'Fresh cream', 'Cultured butter', 'Free-range eggs', 'Unbleached flour', 'Cane sugar', 'Cocoa'],
    allergens: ['Milk', 'Eggs', 'Gluten (wheat)', 'Soy (in chocolate)'],
    featured: true,
    bestseller: true,
    badge: 'Signature',
  },
  {
    id: 'p02',
    slug: 'french-butter-croissant',
    name: 'French Butter Croissant',
    category: 'french-pastries',
    description: 'Seventy-two hours of lamination for a shattering, honeyed crust.',
    story:
      'Laminated over three days with cultured butter, our croissant has a crisp, caramelised shell and a tender honeycomb interior. Baked every morning and best enjoyed the same day.',
    price: 180,
    sizes: [
      { label: 'Single', price: 180 },
      { label: 'Box of 4', price: 680 },
      { label: 'Box of 6', price: 980 },
    ],
    image: images.pCroissant,
    gallery: [images.pCroissant, images.colPastries, images.craft],
    ingredients: ['Cultured butter', 'Unbleached flour', 'Whole milk', 'Cane sugar', 'Sea salt', 'Yeast'],
    allergens: ['Gluten (wheat)', 'Milk', 'Eggs (glaze)'],
    featured: true,
    bestseller: true,
    badge: 'Baked Daily',
  },
  {
    id: 'p03',
    slug: 'pistachio-opera-cake',
    name: 'Pistachio Opera Cake',
    category: 'signature-cakes',
    description: 'Pistachio joconde, buttercream and dark chocolate in precise strata.',
    story:
      'A reinterpretation of the Parisian classic. Thin layers of pistachio almond sponge are soaked lightly, then alternated with pistachio buttercream and dark chocolate ganache, finished with a gold-leaf fleck.',
    price: 1650,
    sizes: cakeSizes(1650),
    image: images.pOpera,
    gallery: [images.pOpera, images.feature, images.ingredients],
    ingredients: ['Pistachio paste', 'Ground almonds', 'Dark chocolate', 'Butter', 'Eggs', 'Sugar', 'Edible gold leaf'],
    allergens: ['Tree nuts (pistachio, almond)', 'Milk', 'Eggs', 'Gluten (wheat)'],
    featured: true,
    bestseller: true,
  },
  {
    id: 'p04',
    slug: 'classic-red-velvet',
    name: 'Classic Red Velvet',
    category: 'signature-cakes',
    description: 'Velvet-soft cocoa sponge with a whipped cream-cheese frosting.',
    story:
      'A tender buttermilk and cocoa sponge with a gentle tang, layered with a light, not-too-sweet cream cheese frosting. Elegant enough for a celebration, comforting enough for a Tuesday.',
    price: 1350,
    sizes: cakeSizes(1350),
    image: images.pRedVelvet,
    gallery: [images.pRedVelvet, images.colCelebration, images.intro],
    ingredients: ['Buttermilk', 'Cream cheese', 'Cocoa', 'Butter', 'Eggs', 'Flour', 'Sugar'],
    allergens: ['Milk', 'Eggs', 'Gluten (wheat)'],
    bestseller: true,
  },
  {
    id: 'p05',
    slug: 'artisan-sourdough',
    name: 'Artisan Sourdough',
    category: 'artisan-breads',
    description: 'A 36-hour naturally leavened loaf with a burnished, crackling crust.',
    story:
      'Made only with flour, water, salt and our house levain, fermented slowly for depth and digestibility, then baked on stone until the crust sings as it cools.',
    price: 420,
    sizes: [
      { label: 'Half loaf', price: 240 },
      { label: 'Whole loaf', price: 420 },
      { label: 'Two loaves', price: 790 },
    ],
    image: images.pSourdough,
    gallery: [images.pSourdough, images.oven, images.colBreads],
    ingredients: ['Unbleached wheat flour', 'Wholewheat flour', 'Water', 'Sea salt', 'House levain'],
    allergens: ['Gluten (wheat)'],
    featured: true,
  },
  {
    id: 'p06',
    slug: 'vanilla-bean-eclair',
    name: 'Vanilla Bean Éclair',
    category: 'french-pastries',
    description: 'Crisp choux filled with Madagascan vanilla crème pâtissière.',
    story:
      'Our choux is baked until crisp and hollow, then filled generously with a crème pâtissière infused with whole Madagascan vanilla pods and finished with an ivory fondant.',
    price: 220,
    sizes: [
      { label: 'Single', price: 220 },
      { label: 'Box of 3', price: 630 },
      { label: 'Box of 6', price: 1200 },
    ],
    image: images.pEclair,
    gallery: [images.pEclair, images.feature, images.ingredients],
    ingredients: ['Madagascan vanilla', 'Whole milk', 'Eggs', 'Butter', 'Flour', 'Fondant'],
    allergens: ['Milk', 'Eggs', 'Gluten (wheat)'],
    bestseller: true,
  },
  {
    id: 'p07',
    slug: 'hazelnut-praline-tart',
    name: 'Hazelnut Praline Tart',
    category: 'gourmet-desserts',
    description: 'Sablé shell, praline crémeux and caramelised Piedmont hazelnuts.',
    story:
      'A crisp almond sablé shell holds a silky hazelnut praline crémeux, crowned with caramelised whole hazelnuts. Nutty, toasty and impossibly smooth.',
    price: 390,
    sizes: [
      { label: 'Individual', price: 390 },
      { label: '6-inch tart', price: 1450 },
      { label: '8-inch tart', price: 2250 },
    ],
    image: images.pPralineTart,
    gallery: [images.pPralineTart, images.colDesserts, images.ingredients],
    ingredients: ['Hazelnuts', 'Praline paste', 'Milk chocolate', 'Butter', 'Almond flour', 'Cream', 'Sugar'],
    allergens: ['Tree nuts (hazelnut, almond)', 'Milk', 'Eggs', 'Gluten (wheat)'],
    bestseller: true,
  },
  {
    id: 'p08',
    slug: 'raspberry-cheesecake',
    name: 'Raspberry Cheesecake',
    category: 'gourmet-desserts',
    description: 'Baked vanilla cheesecake with a bright raspberry coulis.',
    story:
      'Slow-baked for a dense yet delicate texture, set on a buttery biscuit base and finished with a glossy raspberry coulis and fresh berries.',
    price: 450,
    sizes: [
      { label: 'Slice', price: 450 },
      { label: '6-inch', price: 1650 },
      { label: '8-inch', price: 2450 },
    ],
    image: images.pCheesecake,
    gallery: [images.pCheesecake, images.colDesserts, images.intro],
    ingredients: ['Cream cheese', 'Fresh cream', 'Raspberries', 'Eggs', 'Butter biscuit', 'Vanilla', 'Sugar'],
    allergens: ['Milk', 'Eggs', 'Gluten (wheat)'],
  },
  {
    id: 'p09',
    slug: 'dark-chocolate-macarons',
    name: 'Dark Chocolate Macarons',
    category: 'cookies-chocolates',
    description: 'Almond shells with a bittersweet 70% ganache, matured for 24 hours.',
    story:
      'Each macaron is piped by hand and matured overnight so the ganache and shell meld into that signature chew. Presented in an ivory keepsake box.',
    price: 720,
    sizes: [
      { label: 'Box of 6', price: 720 },
      { label: 'Box of 12', price: 1380 },
      { label: 'Box of 24', price: 2650 },
    ],
    image: images.pMacarons,
    gallery: [images.pMacarons, images.colCookies, images.ingredients],
    ingredients: ['Almond flour', 'Egg whites', 'Dark chocolate (70%)', 'Cream', 'Sugar', 'Cocoa'],
    allergens: ['Tree nuts (almond)', 'Eggs', 'Milk', 'Soy (in chocolate)'],
    bestseller: true,
  },
  {
    id: 'p10',
    slug: 'almond-danish',
    name: 'Almond Danish',
    category: 'french-pastries',
    description: 'Flaky danish with frangipane and toasted flaked almonds.',
    story:
      'Our laminated danish dough is filled with a fragrant almond frangipane, topped with toasted flaked almonds and a whisper of icing sugar.',
    price: 240,
    sizes: [
      { label: 'Single', price: 240 },
      { label: 'Box of 4', price: 900 },
    ],
    image: images.pDanish,
    gallery: [images.pDanish, images.colPastries, images.craft],
    ingredients: ['Cultured butter', 'Flour', 'Almonds', 'Eggs', 'Sugar', 'Milk'],
    allergens: ['Tree nuts (almond)', 'Gluten (wheat)', 'Milk', 'Eggs'],
  },
  {
    id: 'p11',
    slug: 'tiramisu-signature',
    name: 'Tiramisu Signature',
    category: 'gourmet-desserts',
    description: 'Espresso-soaked savoiardi and mascarpone cream, dusted with cocoa.',
    story:
      'Hand-made savoiardi are soaked in single-origin espresso and layered with a light mascarpone cream. Served in a glass, finished with a fine veil of cocoa. (Contains no alcohol.)',
    price: 480,
    sizes: [
      { label: 'Individual glass', price: 480 },
      { label: 'Sharing (serves 4)', price: 1650 },
    ],
    image: images.pTiramisu,
    gallery: [images.pTiramisu, images.colDesserts, images.interior],
    ingredients: ['Mascarpone', 'Espresso', 'Savoiardi', 'Eggs', 'Cream', 'Cocoa', 'Sugar'],
    allergens: ['Milk', 'Eggs', 'Gluten (wheat)'],
    featured: true,
    bestseller: true,
  },
  {
    id: 'p12',
    slug: 'salted-caramel-brownie',
    name: 'Salted Caramel Brownie',
    category: 'cookies-chocolates',
    description: 'Fudgy dark chocolate brownie rippled with house salted caramel.',
    story:
      'Dense, fudgy and crackle-topped, made with dark chocolate and a ribbon of our slow-cooked salted caramel, finished with flakes of sea salt.',
    price: 260,
    sizes: [
      { label: 'Single', price: 260 },
      { label: 'Box of 4', price: 980 },
      { label: 'Box of 9', price: 2100 },
    ],
    image: images.pBrownie,
    gallery: [images.pBrownie, images.colCookies, images.ingredients],
    ingredients: ['Dark chocolate', 'Butter', 'Eggs', 'Brown sugar', 'Flour', 'Cream', 'Sea salt'],
    allergens: ['Milk', 'Eggs', 'Gluten (wheat)', 'Soy (in chocolate)'],
  },
  {
    id: 'p13',
    slug: 'pain-au-chocolat',
    name: 'Pain au Chocolat',
    category: 'french-pastries',
    description: 'Buttery laminated dough wrapped around two batons of dark chocolate.',
    story:
      'The croissant’s chocolate-hearted sibling — the same three-day lamination, folded around two batons of dark chocolate that melt as it bakes.',
    price: 210,
    sizes: [
      { label: 'Single', price: 210 },
      { label: 'Box of 4', price: 790 },
    ],
    image: images.pPainChoc,
    gallery: [images.pPainChoc, images.colPastries, images.craft],
    ingredients: ['Cultured butter', 'Flour', 'Dark chocolate batons', 'Milk', 'Sugar', 'Yeast'],
    allergens: ['Gluten (wheat)', 'Milk', 'Eggs (glaze)', 'Soy (in chocolate)'],
  },
  {
    id: 'p14',
    slug: 'lemon-meringue-tart',
    name: 'Lemon Meringue Tart',
    category: 'gourmet-desserts',
    description: 'Sharp lemon curd beneath torched Italian meringue.',
    story:
      'A crisp pâte sucrée filled with bright, silky lemon curd and crowned with piped Italian meringue, torched to a toasted marshmallow finish.',
    price: 420,
    sizes: [
      { label: 'Individual', price: 420 },
      { label: '6-inch tart', price: 1350 },
    ],
    image: images.pLemonTart,
    gallery: [images.pLemonTart, images.colDesserts, images.intro],
    ingredients: ['Lemons', 'Eggs', 'Butter', 'Sugar', 'Flour', 'Almond flour'],
    allergens: ['Eggs', 'Milk', 'Gluten (wheat)', 'Tree nuts (almond)'],
  },
  {
    id: 'p15',
    slug: 'seeded-country-loaf',
    name: 'Seeded Country Loaf',
    category: 'artisan-breads',
    description: 'Wholegrain country bread with toasted sunflower, flax and sesame.',
    story:
      'A hearty, naturally leavened loaf studded with toasted seeds and a touch of rye — nutty, wholesome and perfect with good butter.',
    price: 380,
    sizes: [
      { label: 'Whole loaf', price: 380 },
      { label: 'Two loaves', price: 720 },
    ],
    image: images.colBreads,
    gallery: [images.colBreads, images.oven, images.pSourdough],
    ingredients: ['Wheat flour', 'Rye flour', 'Sunflower seeds', 'Flaxseed', 'Sesame', 'Sea salt', 'Levain'],
    allergens: ['Gluten (wheat, rye)', 'Sesame'],
  },
  {
    id: 'p16',
    slug: 'atelier-gift-box',
    name: 'Atelier Gift Box',
    category: 'cookies-chocolates',
    description: 'A curated keepsake box of bonbons, sablés and petit fours.',
    story:
      'Our gifting signature — an ivory box of hand-finished chocolate bonbons, butter sablés and seasonal petit fours, wrapped in champagne tissue.',
    price: 1250,
    sizes: [
      { label: 'Petite (12 pieces)', price: 1250 },
      { label: 'Grand (24 pieces)', price: 2350 },
    ],
    image: images.colCookies,
    gallery: [images.colCookies, images.pMacarons, images.ingredients],
    ingredients: ['Dark & milk chocolate', 'Butter', 'Flour', 'Almonds', 'Hazelnuts', 'Cream', 'Sugar'],
    allergens: ['Milk', 'Gluten (wheat)', 'Tree nuts', 'Eggs', 'Soy'],
    badge: 'Gifting',
  },
  {
    id: 'p17',
    slug: 'ivory-couture-celebration-cake',
    name: 'Ivory Couture Celebration Cake',
    category: 'celebration-specials',
    description: 'A three-tier vanilla and raspberry cake with handcrafted sugar flowers.',
    story:
      'Our statement piece for weddings and milestone celebrations: Madagascan vanilla sponge with raspberry compote and Swiss meringue buttercream, dressed in hand-sculpted sugar flowers. Requires 3 days’ notice.',
    price: 8500,
    sizes: [
      { label: '3 kg · 3 tiers', price: 8500 },
      { label: '4.5 kg · 3 tiers', price: 12500 },
    ],
    image: images.customcake,
    gallery: [images.customcake, images.colCelebration, images.craft],
    ingredients: ['Madagascan vanilla', 'Raspberries', 'Butter', 'Eggs', 'Flour', 'Sugar paste flowers'],
    allergens: ['Milk', 'Eggs', 'Gluten (wheat)'],
    featured: true,
    badge: 'Made to Order',
  },
  {
    id: 'p18',
    slug: 'champagne-rose-two-tier',
    name: 'Champagne Rose Two-Tier',
    category: 'celebration-specials',
    description: 'Rose-scented sponge, lychee crémeux and a champagne-hued finish.',
    story:
      'Delicate rose sponge layered with lychee crémeux and raspberry, wrapped in a smooth ivory finish with a champagne silk ribbon. Alcohol-free.',
    price: 5200,
    sizes: [
      { label: '2 kg · 2 tiers', price: 5200 },
      { label: '3 kg · 2 tiers', price: 7400 },
    ],
    image: images.colCelebration,
    gallery: [images.colCelebration, images.customcake, images.interior],
    ingredients: ['Rose water', 'Lychee', 'Raspberries', 'Cream', 'Butter', 'Eggs', 'Flour', 'Sugar'],
    allergens: ['Milk', 'Eggs', 'Gluten (wheat)'],
    badge: 'Made to Order',
  },
];

export const allergenNote = ALLERGEN_NOTE;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const bestsellers = products.filter((p) => p.bestseller).slice(0, 8);
export const relatedProducts = (p: Product, n = 4) => {
  const same = products.filter((x) => x.category === p.category && x.id !== p.id);
  const others = products.filter((x) => x.category !== p.category && x.id !== p.id && x.featured);
  return [...same, ...others].slice(0, n);
};
