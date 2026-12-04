import { PageTransition } from '@/components/PageTransition';
import { ButtonLink } from '@/components/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { images } from '@/assets/images';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <PageTransition>
      <section className="container-luxe grid min-h-[90svh] items-center gap-12 pb-20 pt-32 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 className="display mt-5 text-[3rem] sm:text-7xl">This page has <em className="text-gold">crumbled.</em></h1>
          <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-charcoal/70">The page you’re looking for has moved, or perhaps it was simply too delicious to last.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/" magnetic>Return Home</ButtonLink>
            <ButtonLink to="/menu" variant="outline" magnetic>Browse the Menu</ButtonLink>
          </div>
        </div>
        <div className="aspect-[4/5] overflow-hidden bg-beige lg:ml-auto lg:w-[80%]">
          <img src={images.pCroissant} alt="Croissants with crumbs" className="h-full w-full object-cover" />
        </div>
      </section>
    </PageTransition>
  );
}
