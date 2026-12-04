import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { ButtonLink } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ProductCard } from '@/components/ProductCard';
import { CustomCakeForm } from '@/components/CustomCakeForm';
import { Gallery } from '@/components/Gallery';
import { NewsletterForm } from '@/components/NewsletterForm';
import { bestsellers, collections } from '@/data/products';
import { galleryImages, testimonials } from '@/data/content';
import { images } from '@/assets/images';
import { brand } from '@/config/brand';
import { theme } from '@/config/theme';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = ['Where', 'Every', 'Creation', 'Becomes', 'a'];
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } };
  const word = { hidden: { y: '105%' }, show: { y: '0%', transition: { duration: 1.1, ease: theme.ease } } };
  const fade = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease: theme.ease } } };

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-espresso">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <img src={images.hero} alt="Glossy chocolate entremet and croissants on a dark marble counter in warm light" className="h-full w-full object-cover object-[65%_center]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/45 to-espresso/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-espresso/40" />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-luxe relative flex h-full flex-col justify-end pb-24 sm:pb-28 lg:justify-center lg:pb-0">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-[54rem]">
          <motion.p variants={fade} className="eyebrow mb-6 text-champagne">{brand.name}<span className="hidden sm:inline"> · {brand.descriptor}</span></motion.p>
          <h1 className="font-serif text-[2.9rem] font-light leading-[1.02] text-ivory sm:text-7xl lg:text-[6.2rem]">
            {words.map((w) => (
              <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span variants={word} className="inline-block">{w}</motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span variants={word} className="inline-block italic text-champagne">Masterpiece.</motion.span>
            </span>
          </h1>
          <motion.p variants={fade} className="mt-7 max-w-lg text-[0.98rem] leading-relaxed text-ivory/75 sm:text-lg">
            Discover handcrafted delicacies, extraordinary flavours and the art of exceptional baking.
          </motion.p>
          <motion.div variants={fade} className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink to="/menu" variant="light" magnetic className="w-full sm:w-auto">
              Explore Our Collection <ArrowRight className="h-4 w-4" strokeWidth={1.3} />
            </ButtonLink>
            <ButtonLink to="/our-story" variant="outline-light" magnetic className="w-full sm:w-auto">
              Discover Our Story
            </ButtonLink>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#intro"
        className="absolute bottom-6 right-5 flex flex-col items-center gap-3 text-ivory/70 sm:right-8 lg:left-1/2 lg:right-auto lg:-translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 1.6, duration: 1 } }}
        aria-label="Scroll to introduction"
      >
        <span className="hidden text-[0.58rem] uppercase tracking-[0.4em] lg:block">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-ivory/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-champagne"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  );
}

function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <section id="intro" className="container-luxe scroll-mt-20 py-24 sm:py-32 lg:py-44">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-6">
          <Reveal><p className="eyebrow mb-6">The Maison</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="display text-[2.5rem] sm:text-6xl lg:text-[4.3rem]">
              Crafted With Passion. <em className="text-gold">Perfected</em> With Time.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 text-[0.95rem] leading-relaxed text-charcoal/75 sm:grid-cols-2">
            <Reveal delay={0.1}>
              <p>
                <span className="float-left mr-2 mt-1 font-serif text-6xl leading-[0.8] text-gold">A</span>
                t Maison Élève, baking is a discipline of patience. Doughs rest for days, butter is folded by hand, and every
                glaze is poured with intent — because the finest things cannot be hurried.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p>
                We pair classical French technique with ingredients chosen for character: cultured butter, single-origin
                chocolate, Madagascan vanilla and seasonal fruit. The result is quiet, precise and unforgettable.
              </p>
              <Link to="/our-story" className="group mt-8 inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-espresso">
                <span className="link-underline">Read our story</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.3} />
              </Link>
            </Reveal>
          </div>
        </div>
        <div ref={ref} className="relative lg:col-span-6">
          <Reveal className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden bg-beige">
            <motion.img style={{ y, scale: 1.15 }} src={images.intro} alt="A pastry chef dusting sugar over a tart" loading="lazy" className="h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.2} className="absolute -bottom-10 left-0 hidden aspect-square w-[42%] overflow-hidden border-[10px] border-ivory bg-beige sm:block">
            <img src={images.ingredients} alt="Flour, butter, eggs and vanilla" loading="lazy" className="h-full w-full object-cover" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section id="collections" className="scroll-mt-16 bg-beige/50 py-24 sm:py-32">
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="The Collections" title={<>Six Expressions of <em className="text-gold">Craft</em></>} />
          <Reveal>
            <Link to="/menu" className="group inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-espresso">
              <span className="link-underline">View the full menu</span> <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.3} />
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.08} className={i % 3 === 1 ? 'lg:mt-16' : ''}>
              <div>
                <Link to={`/menu?category=${c.slug}`} className="group block" aria-label={`Explore ${c.name}`}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-beige">
                    <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.08]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/0 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="absolute left-5 top-5 font-serif text-sm italic text-ivory/80">0{i + 1}</span>
                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-ivory">
                      <div>
                        <p className="text-[0.6rem] uppercase tracking-[0.3em] text-champagne">{c.short}</p>
                        <h3 className="mt-2 font-serif text-3xl text-ivory">{c.name}</h3>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/40 transition-all duration-500 group-hover:border-champagne group-hover:bg-champagne group-hover:text-espresso">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.3} />
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/65">{c.description}</p>
                  <span className="mt-3 inline-block text-[0.64rem] font-medium uppercase tracking-[0.24em] text-espresso">
                    <span className="link-underline">Explore</span>
                  </span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bestsellers() {
  return (
    <section className="container-luxe py-24 sm:py-32">
      <SectionHeading align="center" eyebrow="Most Loved" title={<>The <em className="text-gold">Bestsellers</em></>} intro="The creations our guests return for, again and again." />
      <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 min-[480px]:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {bestsellers.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
      <Reveal className="mt-16 flex justify-center">
        <ButtonLink to="/menu" variant="outline" magnetic>Discover the Full Menu</ButtonLink>
      </Reveal>
    </section>
  );
}

function Feature() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  return (
    <section ref={ref} className="relative flex min-h-[80svh] items-center overflow-hidden bg-espresso py-28">
      <motion.img style={{ y, scale: 1.25 }} src={images.feature} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-espresso/60" />
      <div className="container-luxe relative text-center">
        <Reveal><p className="eyebrow mb-6 text-champagne">The Atelier</p></Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto max-w-4xl font-serif text-[2.7rem] font-light leading-[1.05] text-ivory sm:text-7xl lg:text-[5.5rem]">
            Not Just Baked. <em className="text-champagne">Beautifully Created.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-8 max-w-xl text-[0.95rem] leading-relaxed text-ivory/70">
            Each piece leaves our atelier finished by hand — glazed, piped and placed with the care of a jeweller setting a stone.
          </p>
        </Reveal>
        <Reveal delay={0.24} className="mt-10 flex justify-center">
          <ButtonLink to="/our-story" variant="outline-light" magnetic>Inside the Atelier</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

function CustomCake() {
  return (
    <section id="custom-cake" className="container-luxe py-24 sm:py-32 lg:py-40">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal className="aspect-[4/5] overflow-hidden bg-beige">
              <img src={images.customcake} alt="A three-tier ivory celebration cake with sugar flowers" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe hover:scale-105" />
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Bespoke Commissions"
            title={<>Your Celebration. <em className="text-gold">Our Creation.</em></>}
            intro={`Share your vision and our pâtissiers will design a cake that is entirely yours. We ask for at least ${brand.customCakes.leadDays} days’ notice.`}
          />
          <Reveal delay={0.1} className="mt-12"><CustomCakeForm /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-beige/50 py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading align="center" eyebrow="Kind Words" title={<>From Our <em className="text-gold">Guests</em></>} />
        <Reveal><p className="mx-auto mt-4 w-fit border border-gold/40 px-3 py-1 text-[0.6rem] uppercase tracking-[0.24em] text-gold">Demonstration content · sample reviews</p></Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col bg-ivory p-8 sm:p-10">
                <Quote className="h-6 w-6 text-champagne" strokeWidth={1} />
                <blockquote className="mt-6 flex-1 font-serif text-[1.45rem] italic leading-snug text-espresso">“{t.quote}”</blockquote>
                <figcaption className="mt-8 border-t border-espresso/10 pt-5">
                  <p className="text-sm text-espresso">{t.name}</p>
                  <p className="mt-1 text-[0.62rem] uppercase tracking-[0.22em] text-charcoal/50">{t.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstaGallery() {
  return (
    <section className="container-luxe py-24 sm:py-32">
      <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="@maisoneleve · placeholder" title={<>From the <em className="text-gold">Atelier</em></>} />
        <Reveal><p className="max-w-xs text-sm text-charcoal/60">Tap any image to look closer.</p></Reveal>
      </div>
      <Gallery items={galleryImages} />
    </section>
  );
}

function Newsletter() {
  return (
    <section className="grain relative overflow-hidden bg-charcoal py-24 sm:py-32">
      <div className="container-luxe relative grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <SectionHeading light eyebrow="The Letter" title={<>A Little Sweetness in Your <em className="text-champagne">Inbox.</em></>} intro="Seasonal collections, atelier notes and first access to limited editions. Never more than twice a month." />
        <Reveal delay={0.1}><NewsletterForm light id="home-newsletter" /></Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  useDocumentTitle();
  return (
    <PageTransition>
      <Hero />
      <Intro />
      <Collections />
      <Bestsellers />
      <Feature />
      <CustomCake />
      <Testimonials />
      <InstaGallery />
      <Newsletter />
    </PageTransition>
  );
}
