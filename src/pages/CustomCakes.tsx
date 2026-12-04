import { PageTransition } from '@/components/PageTransition';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { Gallery } from '@/components/Gallery';
import { CustomCakeForm } from '@/components/CustomCakeForm';
import { SectionHeading } from '@/components/SectionHeading';
import { images } from '@/assets/images';
import { brand } from '@/config/brand';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const cakeGallery = [
  { src: images.customcake, alt: 'Three-tier ivory cake with sugar flowers' },
  { src: images.colCelebration, alt: 'Two-tier celebration cake by candlelight' },
  { src: images.colCakes, alt: 'Layered signature cake on a stand' },
  { src: images.pChocolateCake, alt: 'Mirror-glazed Belgian chocolate cake' },
  { src: images.pOpera, alt: 'Pistachio opera cake slice' },
  { src: images.pRedVelvet, alt: 'Classic red velvet slice' },
];

const steps = [
  { n: '01', title: 'Share your vision', body: 'Tell us the occasion, the guests and the feeling. Inspiration images are always welcome.' },
  { n: '02', title: 'Design consultation', body: 'Our pâtissier proposes flavours, structure and finish, with a clear quotation.' },
  { n: '03', title: 'Tasting (optional)', body: 'For weddings and large celebrations, sample your chosen flavours at the atelier.' },
  { n: '04', title: 'Crafted & delivered', body: `Baked and finished by hand, then delivered with care. Minimum ${brand.customCakes.leadDays} days’ notice.` },
];

export default function CustomCakes() {
  useDocumentTitle('Custom Cakes');
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Bespoke Commissions"
        title={<>Your Celebration. <em className="text-gold">Our Creation.</em></>}
        intro="From an intimate birthday to a grand wedding, every custom cake is designed around you — its flavour, its form and its story."
      />

      <section className="container-luxe pb-20">
        <Gallery items={cakeGallery} />
      </section>

      <section className="border-y border-espresso/10 bg-beige/40 py-20 sm:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow="The Process" title={<>From First Sketch to <em className="text-gold">Final Slice</em></>} />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="border-t border-gold/50 pt-6">
                  <p className="font-serif text-4xl italic text-gold">{s.n}</p>
                  <h3 className="mt-4 font-serif text-2xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="container-luxe scroll-mt-24 py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Enquire" title={<>Begin Your <em className="text-gold">Commission</em></>} intro="Complete the form and we’ll respond with a design proposal. (Demo: nothing is sent.)" />
            <Reveal delay={0.1} className="mt-10 hidden aspect-[4/5] overflow-hidden bg-beige lg:block">
              <img src={images.colCelebration} alt="Celebration cake" loading="lazy" className="h-full w-full object-cover" />
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <CustomCakeForm detailed />
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
