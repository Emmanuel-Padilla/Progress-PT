import { OptimizedImage } from '@/components/common/OptimizedImage';
import { ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { VideoCard } from '@/components/common/VideoCard';
import { facilities } from '@/data/facilities';
import { clinicVideos } from '@/data/videos';
import { pageContent } from '@/data/pageContent';
import { useLanguage } from '@/hooks/useLanguage';

export function Facilities() {
  const { t, language } = useLanguage();
  const copy = pageContent[language].facilities;
  const facilityVideos = { pool: clinicVideos.pool, rehab: clinicVideos.gym, hyperbaric: clinicVideos.chamber, sauna: null };
  const tourVideos = [clinicVideos.pool, clinicVideos.gym, clinicVideos.chamber];

  return (
    <>
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-dots opacity-70" aria-hidden />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_center,rgba(126,226,202,0.2),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(214,168,96,0.12),transparent_28%)]" aria-hidden />

        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
            <Reveal>
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white/75 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 shadow-[0_12px_30px_rgba(15,39,35,0.05)] backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-300">
                  {t.facilities.eyebrow}
                </span>
                <h1 className="mt-6 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
                  {t.facilities.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary">
                  {t.facilities.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[2rem] border border-border-subtle bg-surface/90 p-7 shadow-[0_24px_64px_rgba(15,39,35,0.08)] backdrop-blur-sm">
                <div className="grid gap-4 sm:grid-cols-3">
                  {copy.stats.map((stat) => (
                    <div key={stat.label} className="rounded-[1.4rem] border border-border-subtle bg-white/65 p-5 text-center dark:bg-white/5">
                      <p className="font-heading text-3xl font-extrabold tracking-[-0.05em] text-brand-700 dark:text-brand-300">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-text-tertiary">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <h2 className="mt-6 font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                  {copy.introTitle}
                </h2>
                <p className="mt-3 text-sm leading-7 text-text-secondary">
                  {copy.introText}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-20 lg:py-28">
        <Container>
          <div className="grid gap-8">
            {facilities.map((facility, index) => (
              <Reveal key={facility.id} delay={index * 0.06}>
                <div className="grid gap-6 overflow-hidden rounded-[2rem] border border-border-subtle bg-surface/95 p-4 shadow-[0_24px_56px_rgba(15,39,35,0.06)] lg:grid-cols-[1.05fr_0.95fr] lg:p-5">
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex h-full items-center">
                    {facilityVideos[facility.id] ? <VideoCard video={facilityVideos[facility.id]!} /> : <OptimizedImage
                      src={facility.image}
                      alt={facility.imageAlt[language]}
                      className="h-full min-h-[18rem] w-full rounded-[1.5rem] object-cover"
                    />}
                    </div>
                  </div>
                  <div className={`flex flex-col justify-center p-3 lg:p-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
                      Progress PT
                    </p>
                    <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em] text-text-primary">
                      {facility.name[language]}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-text-secondary">
                      {facility.description[language]}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {facility.features[language].map((feature) => (
                        <div key={feature} className="flex items-start gap-3 rounded-2xl border border-border-subtle bg-white/65 px-4 py-3 dark:bg-white/5">
                          <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-500" />
                          <span className="text-sm text-text-secondary">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <p className="mt-6 text-sm leading-7 text-text-secondary">
                      {facility.atmosphere[language]}
                    </p>

                    {facility.capacity ? (
                      <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-border-subtle bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary dark:bg-white/5">
                        <Users className="h-4 w-4" />
                        {language === 'en' ? `Capacity for ${facility.capacity}` : `Capacidad para ${facility.capacity}`}
                      </div>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="recorrido-en-vivo" className="relative border-t border-border-subtle py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow={language === 'en' ? 'Explore Progress PT' : 'Explora Progress PT'}
            title={language === 'en' ? 'Video tour' : 'Recorrido en vivo'}
            description={language === 'en'
              ? 'Take a closer look at our pool, gym and hyperbaric chamber in these videos from our clinic.'
              : 'Conoce de cerca la alberca, el gimnasio y la cámara hiperbárica en estos videos de nuestra clínica.'}
          />
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8">
            {tourVideos.map(video => (
              <Reveal key={video.key} className="mx-auto w-full min-w-0 max-w-xl">
                <VideoCard video={video} />
                <h3 className="mt-6 font-heading text-xl font-extrabold tracking-[-0.03em] text-text-primary">
                  {video.title[language]}
                </h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{video.description[language]}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button as="a" href="/galeria" variant="secondary" icon={<ArrowRight className="h-5 w-5" />}>
              {language === 'en' ? 'Explore gallery' : 'Explorar galería'}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
