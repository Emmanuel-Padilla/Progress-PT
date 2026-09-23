import { OptimizedImage } from '@/components/common/OptimizedImage';
import { useState } from 'react';
import { ArrowUpRight, Expand, Images } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { Lightbox } from '@/components/common/Lightbox';
import { galleryItems, featuredGalleryItems } from '@/data/gallery';
import { useLanguage } from '@/hooks/useLanguage';

export function Gallery({ featured = false }: { featured?: boolean }) {
  const { t, language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = featured ? featuredGalleryItems : galleryItems;
  const images = items.map(item => ({
    id: item.id,
    src: item.src,
    category: item.category,
    alt: t.gallery.items[item.id],
  }));

  return (
    <section id="galeria" className="relative py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} description={t.gallery.description} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-5">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary">
            <Images className="h-4 w-4 text-brand-600 dark:text-brand-300" aria-hidden />
            {items.length} {language === 'en' ? 'photos' : 'fotografías'}
          </span>
          <p className="text-sm text-text-secondary">
            {language === 'en' ? 'Select a photo to see it in full.' : 'Selecciona una foto para verla completa.'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 0.04} className="min-w-0">
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`${language === 'en' ? 'Enlarge photo' : 'Ampliar fotografía'}: ${t.gallery.items[item.id]}`}
                className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1.4rem] border border-border-subtle bg-surface text-left shadow-[0_8px_24px_rgba(15,39,35,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-brand-400 hover:shadow-[0_16px_36px_rgba(15,39,35,0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
              >
                <span className="relative block aspect-square w-full shrink-0 overflow-hidden bg-surface-muted">
                  <OptimizedImage
                    src={item.src}
                    alt={t.gallery.items[item.id]}
                    loading="lazy"
                    sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 300px"
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                  />
                  <span aria-hidden className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors group-hover:bg-brand-800">
                    <Expand className="h-4 w-4" />
                  </span>
                </span>
                <span className="block w-full flex-1 p-4 sm:p-5">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700 dark:text-brand-300">
                    {t.gallery.categories[item.category]}
                  </span>
                  <span className="mt-2 block min-h-11 font-heading text-sm font-bold leading-[1.5] tracking-[-0.02em] text-text-primary sm:text-base">
                    {t.gallery.items[item.id]}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        {featured && (
          <div className="mt-10 flex justify-center">
            <Button as="a" href="/galeria" variant="secondary" icon={<ArrowUpRight className="h-4 w-4" />}>
              {language === 'en' ? 'View all photos' : 'Ver todas las fotografías'}
            </Button>
          </div>
        )}
      </Container>

      <Lightbox images={images} index={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
    </section>
  );
}
