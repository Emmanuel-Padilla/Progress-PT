import { OptimizedImage } from '@/components/common/OptimizedImage';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { pageContent } from '@/data/pageContent';
import { useLanguage } from '@/hooks/useLanguage';
import facilityImage from '@/assets/images/clinic/gimnasio-clinica.webp';
import entryImage from '@/assets/images/clinic/recepcion-clinica.webp';

export function AboutPage() {
  const { t, language } = useLanguage();
  const copy = pageContent[language].about;

  return (
    <>
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-noise opacity-80" aria-hidden />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.2),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.12),transparent_28%)]" aria-hidden />

        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <Reveal>
              <div className="max-w-2xl">
                <span className="inline-flex text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">
                  {t.aboutPage.eyebrow}
                </span>
                <h1 className="mt-4 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
                  {t.aboutPage.title}
                </h1>
                <p className="mt-6 text-lg leading-8 text-text-secondary">
                  {t.aboutPage.description}
                </p>
                <div className="mt-8 rounded-[1.8rem] border border-border-subtle bg-surface/90 p-6 shadow-[0_18px_42px_rgba(15,39,35,0.05)]">
                  <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                    {copy.promiseTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {copy.promiseText}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                <div className="overflow-hidden rounded-[2rem] border border-white/30 bg-ink-950 shadow-[0_28px_70px_rgba(15,39,35,0.16)]">
                  <OptimizedImage loading="eager"
                    src={facilityImage}
                    alt={language === 'en' ? 'Interior of the clinic' : 'Interior de la clínica'}
                    className="h-full min-h-[22rem] w-full object-cover"
                  />
                </div>
                <div className="grid gap-4">
                  <div className="overflow-hidden rounded-[1.6rem] border border-white/30 bg-ink-950 shadow-[0_20px_48px_rgba(15,39,35,0.14)]">
                    <OptimizedImage
                      src={entryImage}
                      alt={language === 'en' ? 'Clinic reception' : 'Recepción de la clínica'}
                      className="h-48 w-full object-cover"
                    />
                  </div>
                  <div className="rounded-[1.6rem] border border-border-subtle bg-white/80 p-6 shadow-[0_16px_40px_rgba(15,39,35,0.05)] dark:bg-white/5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
                      Progress PT
                    </p>
                    <p className="mt-3 font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                      {language === 'en' ? 'Care that feels connected from room to room.' : 'Atención conectada de un espacio a otro.'}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-20 lg:py-28">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-[1.8rem] border border-border-subtle bg-white/80 p-8 shadow-[0_20px_44px_rgba(15,39,35,0.06)] dark:bg-white/5">
                <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-text-primary">
                  {t.aboutPage.missionTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-text-secondary">{t.aboutPage.mission}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[1.8rem] border border-border-subtle bg-surface/90 p-8 shadow-[0_20px_44px_rgba(15,39,35,0.06)]">
                <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-text-primary">
                  {t.aboutPage.visionTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-text-secondary">{t.aboutPage.vision}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-grid opacity-70" aria-hidden />
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <div className="max-w-md">
                <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-brand-700 dark:text-brand-300">{t.aboutPage.valuesTitle}</h2>
                <p className="mt-5 text-sm leading-7 text-text-secondary">
                  {language === 'en'
                    ? 'The values behind the clinic also define how the site should feel: clear, warm, and intentional.'
                    : 'Los valores detrás de la clínica también marcan cómo debe sentirse el sitio: claro, cercano e intencional.'}
                </p>
              </div>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2">
              {t.aboutPage.values.map((value, index) => (
                <Reveal key={value.title} delay={index * 0.08}>
                  <div className="glow-card relative h-full rounded-[1.6rem] border border-border-subtle bg-white/80 p-6 shadow-[0_14px_34px_rgba(15,39,35,0.05)] dark:bg-white/5">
                    <h3 className="font-heading text-xl font-extrabold tracking-[-0.03em] text-text-primary">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-text-secondary">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="relative py-20 lg:py-28">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {copy.principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="rounded-[1.8rem] border border-border-subtle bg-surface/95 p-7 shadow-[0_16px_40px_rgba(15,39,35,0.05)]">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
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

      <section className="relative pb-24">
        <Container>
          <div className="rounded-[2.2rem] border border-border-subtle bg-[linear-gradient(135deg,rgba(255,255,255,0.78),rgba(255,255,255,0.55))] p-8 shadow-[0_20px_52px_rgba(15,39,35,0.06)] backdrop-blur-sm dark:bg-[linear-gradient(135deg,rgba(17,24,23,0.92),rgba(17,24,23,0.72))] sm:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-700 dark:text-brand-300">
                  {copy.timelineTitle}
                </p>
                <div className="mt-8 grid gap-5 lg:grid-cols-3">
                  {copy.timeline.map((item) => (
                    <Reveal key={item.year}>
                      <div className="rounded-[1.5rem] border border-border-subtle bg-surface/90 p-5">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-tertiary">
                          {item.year}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-text-secondary">
                          {item.text}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
              <Button as="a" href="/contacto" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
                {t.nav.cta}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
