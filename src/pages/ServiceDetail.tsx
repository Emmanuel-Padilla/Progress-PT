import { VideoFeature } from '@/components/common/VideoFeature';
import { clinicVideos } from '@/data/videos';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PhotoCarousel } from '@/components/common/PhotoCarousel';
import { NotFound } from './NotFound';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { services } from '@/data/services';
import { whatsappLink } from '@/data/contact';
import { useLanguage } from '@/hooks/useLanguage';

export function ServiceDetail() {
  const { slug } = useParams();
  const { t, language } = useLanguage();
  const service = services.find((item) => item.slug === slug);

  if (!service) return <NotFound />;

  const copy = t.services.items[service.key];
  const message =
    language === 'en' ? `Hi! I'd like more information about ${copy.name}.` : `¡Hola! Me gustaría más información sobre ${copy.name}.`;

  const otherServices = services.filter((item) => item.key !== service.key);

  return (
    <>

      <article className="relative overflow-hidden pt-28 pb-24 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-noise opacity-80" aria-hidden />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.2),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.12),transparent_30%)]" aria-hidden />

        <Container>
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-300"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.nav.services}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <Reveal>
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full border border-border-subtle bg-white/75 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 dark:border-white/10 dark:bg-white/5 dark:text-brand-300">
                  {copy.tagline}
                </span>
                <h1 className="mt-5 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
                  {copy.name}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary">
                  {copy.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[2rem] border border-border-subtle bg-surface/90 p-7 shadow-[0_24px_60px_rgba(15,39,35,0.08)]">
                <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                  {t.common.outcomes}
                </h2>
                <div className="mt-5 space-y-3">
                  {service.outcomes[language].map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-border-subtle bg-white/65 px-4 py-3 text-sm text-text-secondary dark:bg-white/5">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {service.photoLayout ? (
            <Reveal delay={0.12} className="mt-10">
              <PhotoCarousel images={service.gallery} alt={service.imageAlt[language]} />
            </Reveal>
          ) : (
            <Reveal delay={0.12} className="mt-10 overflow-hidden rounded-[2rem] border border-border-subtle bg-surface shadow-[0_30px_80px_rgba(17,35,32,0.08)]">
              <OptimizedImage loading="eager" sizes="(max-width: 1280px) 100vw, 1200px" src={service.image} alt={service.imageAlt[language]} className="aspect-[16/9] w-full object-cover" />
            </Reveal>
          )}

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-[1.8rem] border border-border-subtle bg-white/80 p-7 shadow-[0_16px_40px_rgba(15,39,35,0.05)] dark:bg-white/5">
                <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                  {t.common.includes}
                </h2>
                <div className="mt-5 space-y-3">
                  {service.includes[language].map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[1.8rem] border border-border-subtle bg-surface/90 p-7 shadow-[0_16px_40px_rgba(15,39,35,0.05)]">
                <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                  {t.common.idealFor}
                </h2>
                <div className="mt-5 space-y-3">
                  {service.idealFor[language].map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {service.details && (() => {
            const d = service.details[language];
            return (
              <div className="mt-10 space-y-6">
                <Reveal>
                  <div className="rounded-[1.8rem] border border-border-subtle bg-surface/90 p-7 shadow-[0_16px_40px_rgba(15,39,35,0.05)]">
                    <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">{d.process.title}</h2>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-text-secondary">{d.process.intro}</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {d.process.items.map((item) => (
                        <div key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                          <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <div className="grid gap-6 lg:grid-cols-2">
                  <Reveal>
                    <div className="h-full rounded-[1.8rem] border border-border-subtle bg-white/80 p-7 shadow-[0_16px_40px_rgba(15,39,35,0.05)] dark:bg-white/5">
                      <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">{d.commitment.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-text-secondary">{d.commitment.text}</p>
                      <h3 className="mt-6 font-heading text-lg font-bold text-text-primary">{d.commitment.distinguishTitle}</h3>
                      <div className="mt-4 space-y-3">
                        {d.commitment.distinguishItems.map((item) => (
                          <div key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                            <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-500" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-6 text-sm font-semibold leading-7 text-text-primary">{d.commitment.closing}</p>
                    </div>
                  </Reveal>

                  <Reveal delay={0.08}>
                    <div className="flex h-full flex-col gap-6">
                      <div className="rounded-[1.8rem] border border-border-subtle bg-surface/90 p-7 shadow-[0_16px_40px_rgba(15,39,35,0.05)]">
                        <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">{d.space.title}</h2>
                        <p className="mt-3 text-sm leading-7 text-text-secondary">{d.space.text}</p>
                      </div>
                      <div className="flex-1 rounded-[1.8rem] border border-border-subtle bg-white/80 p-7 shadow-[0_16px_40px_rgba(15,39,35,0.05)] dark:bg-white/5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">{d.brand.tagline}</p>
                        <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">{d.brand.name}</h2>
                        {d.brand.paragraphs.map((para) => (
                          <p key={para} className="mt-3 text-sm leading-7 text-text-secondary">{para}</p>
                        ))}
                        <p className="mt-4 text-sm font-semibold text-brand-700 dark:text-brand-300">{d.brand.cta}</p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })()}

          {service.key === 'rehabilitacionDeportiva' && (
            <Reveal className="my-16 border-y border-border-subtle py-12 lg:my-20 lg:py-16">
              <VideoFeature video={clinicVideos.strength} />
            </Reveal>
          )}

          <Reveal delay={0.15} className="mt-10 rounded-[1.9rem] border border-border-subtle bg-[linear-gradient(135deg,rgba(16,135,111,0.98),rgba(11,77,69,0.98))] p-8 text-white shadow-[0_22px_56px_rgba(12,77,69,0.28)]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-heading text-3xl font-extrabold tracking-[-0.04em]">
                  {language === 'en' ? 'Want to know if this is the right option for you?' : '¿Quieres saber si este servicio es el adecuado para ti?'}
                </h2>
                <p className="mt-3 text-sm leading-7 text-white/75">
                  {language === 'en'
                    ? 'Message us and we will help you decide the best evaluation or treatment path.'
                    : 'Escríbenos y te ayudamos a decidir cuál es la valoración o tratamiento más adecuado.'}
                </p>
              </div>
              <Button
                as="a"
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                icon={<MessageCircle className="h-5 w-5" />}
                iconPosition="left"
              >
                {t.hero.ctaPrimary}
              </Button>
            </div>
          </Reveal>

          <div className="mt-16">
            <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
              {t.common.otherServices}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {otherServices.map((item) => (
                <Link
                  key={item.key}
                  to={`/servicios/${item.slug}`}
                  className="group flex items-center gap-4 rounded-[1.5rem] border border-border-subtle bg-white/75 p-4 shadow-[0_12px_28px_rgba(15,39,35,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_16px_36px_rgba(15,39,35,0.08)] dark:bg-white/5"
                >
                  <OptimizedImage src={item.image} alt={item.imageAlt[language]} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                  <div>
                    <p className="font-heading text-sm font-bold text-text-primary">{t.services.items[item.key].name}</p>
                    <p className="text-xs text-text-tertiary">{t.services.items[item.key].tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
