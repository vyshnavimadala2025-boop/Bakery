import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { Reveal } from '@/components/Reveal';
import { Gallery } from '@/components/Gallery';
import { ButtonLink } from '@/components/Button';
import { SectionHeading } from '@/components/SectionHeading';
import { images } from '@/assets/images';
import { galleryImages } from '@/data/content';
import { theme } from '@/config/theme';
import { brand } from '@/config/brand';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { cn } from '@/utils/format';

const chapters = [
  {
    id: 'beginning',
    n: 'I',
    eyebrow: 'The Beginning',
    title: <>A Simple Belief in <em className="text-gold">Doing It Properly</em></>,
    body: [
      'Maison Élève began with a single question: what would a bakery look like if nothing was rushed? No shortcuts in the dough, no compromise on butter, no cake leaving the kitchen before it was ready.',
      'The answer became an atelier — small by design, so that every loaf, pastry and cake could be made by hand and watched over from start to finish.',
    ],
    image: images.interior,
    alt: 'The calm ivory interior of the patisserie',
  },
  {
    id: 'philosophy',
    n: 'II',
    eyebrow: 'Our Philosophy',
    title: <>Restraint is the <em className="text-gold">Highest Luxury</em></>,
    body: [
      'We believe the most memorable flavours are honest ones. Sweetness is balanced, textures are deliberate, and decoration exists only to serve the taste.',
      'Élève — to rise, to elevate. It is what our doughs do slowly overnight, and what we hope every celebration feels like.',
    ],
    image: images.intro,
    alt: 'Hands dusting sugar over a tart',
  },
  {
    id: 'art',
    n: 'III',
    eyebrow: 'The Art of Baking',
    title: <>Time is Our <em className="text-gold">Secret Ingredient</em></>,
    body: [
      'Our sourdough ferments for thirty-six hours. Croissant dough is laminated over three days. Macarons mature overnight so shell and ganache become one.',
      'These are not techniques you can see — but you can always taste them.',
    ],
    image: images.oven,
    alt: 'Loaves drawn from a stone deck oven',
  },
  {
    id: 'ingredients',
    n: 'IV',
    eyebrow: 'Ingredients',
    title: <>Chosen for <em className="text-gold">Character</em></>,
    body: [
      'Cultured butter for depth. Single-origin chocolate for its fruit and bitterness. Whole Madagascan vanilla pods, freshly cracked eggs, unbleached flours and fruit picked for the season.',
      'We use no artificial preservatives — which is why our creations are best enjoyed fresh.',
    ],
    image: images.ingredients,
    alt: 'Flour, butter, eggs, vanilla and chocolate',
  },
  {
    id: 'craftsmanship',
    n: 'V',
    eyebrow: 'Craftsmanship',
    title: <>Finished by Hand, <em className="text-gold">Every Time</em></>,
    body: [
      'Every glaze is poured, every rosette piped and every sugar petal shaped by hand. It is slower, and it is the only way we know.',
      'From the first fold to the final ribbon on the box, a Maison Élève creation is touched by people who care how it makes you feel.',
    ],
    image: images.craft,
    alt: 'Laminated dough on a flour-dusted workbench',
  },
];

function StoryHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  return (
    <section ref={ref} className="relative flex h-[85svh] min-h-[540px] items-end overflow-hidden bg-espresso">
      <motion.img style={{ y, scale: 1.1 }} src={images.craft} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/70" />
      <div className="container-luxe relative pb-16 sm:pb-24">
        <motion.p className="eyebrow text-champagne" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: theme.ease }}>Our Story</motion.p>
        <motion.h1
          className="mt-5 max-w-4xl font-serif text-[2.9rem] font-light leading-[1.03] text-ivory sm:text-7xl lg:text-[5.6rem]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.1, ease: theme.ease }}
        >
          The Patient Art of <em className="text-champagne">Rising.</em>
        </motion.h1>
        <motion.p className="mt-6 max-w-lg text-ivory/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }}>
          {brand.tagline}
        </motion.p>
        <motion.ul className="no-scrollbar mt-10 flex gap-6 overflow-x-auto text-[0.62rem] uppercase tracking-[0.24em] text-ivory/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }}>
          {[...chapters.map((c) => ({ id: c.id, label: c.eyebrow })), { id: 'gallery', label: 'Gallery' }].map((c) => (
            <li key={c.id} className="shrink-0"><a href={`#${c.id}`} className="link-underline hover:text-ivory">{c.label}</a></li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default function OurStory() {
  useDocumentTitle('Our Story');
  return (
    <PageTransition>
      <StoryHero />
      <div className="container-luxe space-y-28 py-24 sm:space-y-40 sm:py-36">
        {chapters.map((c, i) => (
          <section key={c.id} id={c.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-20">
            <Reveal className={cn('lg:col-span-6', i % 2 === 1 && 'lg:order-2')}>
              <div className="aspect-[4/5] overflow-hidden bg-beige sm:aspect-[5/4] lg:aspect-[4/5]">
                <img src={c.image} alt={c.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe hover:scale-105" />
              </div>
            </Reveal>
            <div className="lg:col-span-6">
              <Reveal><p className="font-serif text-5xl italic text-champagne">{c.n}</p></Reveal>
              <Reveal delay={0.05}><p className="eyebrow mt-4">{c.eyebrow}</p></Reveal>
              <Reveal delay={0.1}><h2 className="display mt-4 text-[2.3rem] sm:text-5xl">{c.title}</h2></Reveal>
              {c.body.map((p, j) => (
                <Reveal key={j} delay={0.15 + j * 0.06}><p className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-charcoal/75">{p}</p></Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section id="gallery" className="scroll-mt-20 bg-beige/50 py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="Gallery" title={<>Moments From the <em className="text-gold">Atelier</em></>} className="mb-12" />
          <Gallery items={galleryImages} variant="editorial" />
          <Reveal className="mt-16 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/menu" magnetic>Explore the Menu</ButtonLink>
            <ButtonLink to="/custom-cakes" variant="outline" magnetic>Commission a Cake</ButtonLink>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
