import { OptimizedImage } from '@/components/common/OptimizedImage';
import { ArrowRight, Images, PlayCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { Gallery as GallerySection } from '@/sections/Gallery';
import { VideoFeature } from '@/components/common/VideoFeature';
import { videos } from '@/data/videos';
import { pageContent } from '@/data/pageContent';
import { useLanguage } from '@/hooks/useLanguage';
import poolImage from '@/assets/images/gallery/alberca-1.webp';
import chamberImage from '@/assets/images/clinic/camara-abierta.webp';
import rehabImage from '@/assets/images/clinic/ejercicio-polea.webp';

export function GalleryPage() {
  const { t, language } = useLanguage();
  const copy = pageContent[language].gallery;

  return (
    <>
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-grid opacity-70" aria-hidden />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.18),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.14),transparent_28%)]" aria-hidden />

        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white/75 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 shadow-[0_12px_30px_rgba(15,39,35,0.05)] backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-300">
                  <Images className="h-3.5 w-3.5" />
                  {t.gallery.eyebrow}
                </span>
                <h1 className="mt-6 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
                  {t.gallery.title}
                </h1>
                <p className="mt-6 text-lg leading-8 text-text-secondary">
                  {t.gallery.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <OptimizedImage loading="eager"
                  src={poolImage}
                  alt={t.gallery.items.alberca1}
                  className="aspect-square w-full rounded-2xl object-cover shadow-[0_12px_32px_rgba(15,39,35,0.1)] sm:rounded-[1.5rem]"
                />
                <OptimizedImage
                  src={rehabImage}
                  alt={t.gallery.items.polea}
                  className="aspect-square w-full rounded-2xl object-cover shadow-[0_12px_32px_rgba(15,39,35,0.1)] sm:rounded-[1.5rem]"
                />
                <OptimizedImage
                  src={chamberImage}
                  alt={t.gallery.items.camaraHiperbarica}
                  className="aspect-square w-full rounded-2xl object-cover shadow-[0_12px_32px_rgba(15,39,35,0.1)] sm:rounded-[1.5rem]"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-10 lg:py-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {copy.collections.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="rounded-[1.8rem] border border-border-subtle bg-surface/90 p-6 shadow-[0_16px_40px_rgba(15,39,35,0.05)]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
                    0{index + 1}
                  </p>
                  <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <GallerySection />

      <section id="videos" className="relative py-20 lg:py-28">
        <Container>
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-700 dark:text-brand-300">
                <PlayCircle className="mr-2 inline h-4.5 w-4.5" />
                {copy.collectionsTitle}
              </p>
              <p className="mt-4 text-sm leading-7 text-text-secondary">
                {language === 'en'
                  ? 'Photos are only part of the story. These clips help show movement, scale, and atmosphere across the clinic.'
                  : 'Las fotos cuentan una parte de la historia. Estos clips ayudan a mostrar movimiento, escala y ambiente dentro de la clínica.'}
              </p>
            </div>
            <Button as="a" href="/contacto" variant="secondary" icon={<ArrowRight className="h-5 w-5" />}>
              {t.nav.cta}
            </Button>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {videos.map((video, index) => (
              <Reveal key={video.key} className="border-t border-border-subtle pt-12 lg:pt-16">
                <VideoFeature video={video} reverse={index % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
