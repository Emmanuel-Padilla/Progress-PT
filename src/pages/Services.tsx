import { ArrowRight, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ServiceCard } from '@/components/common/ServiceCard';
import { Reveal } from '@/components/common/Reveal';
import { services } from '@/data/services';
import { pageContent } from '@/data/pageContent';
import { useLanguage } from '@/hooks/useLanguage';

export function ServicesPage() {
  const { t, language } = useLanguage();
  const copy = pageContent[language].services;

  return (
    <>
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-grid opacity-70" aria-hidden />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.12),transparent_30%)]" aria-hidden />

        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <Reveal>
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 shadow-[0_12px_30px_rgba(15,39,35,0.05)] backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.servicesPage.eyebrow}
                </span>
                <h1 className="mt-6 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
                  {t.servicesPage.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary">
                  {t.servicesPage.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[2rem] border border-border-subtle bg-surface/90 p-7 shadow-[0_24px_64px_rgba(15,39,35,0.08)] backdrop-blur-sm">
                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                  {copy.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-[1.4rem] border border-border-subtle bg-white/65 p-5 dark:bg-white/5">
                      <p className="font-heading text-3xl font-extrabold tracking-[-0.05em] text-brand-700 dark:text-brand-300">
                        {metric.value}
                      </p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-text-tertiary">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-10 lg:py-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {copy.focusCards.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="glow-card relative h-full rounded-[1.8rem] border border-border-subtle bg-white/80 p-6 shadow-[0_16px_40px_rgba(15,39,35,0.05)] dark:bg-white/5">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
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

      <section className="relative py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-dots opacity-80" aria-hidden />
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.key} service={service} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section className="relative py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_center,rgba(214,168,96,0.12),transparent_28%)]" aria-hidden />
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <Reveal>
              <div className="max-w-md">
                <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-brand-700 dark:text-brand-300">{copy.carePathTitle}</h2>
                <p className="mt-5 text-base leading-8 text-text-secondary">
                  {copy.carePathDescription}
                </p>
              </div>
            </Reveal>

            <div className="grid gap-5">
              {copy.carePath.map((step, index) => (
                <Reveal key={step.step} delay={index * 0.08}>
                  <div className="flex gap-4 rounded-[1.8rem] border border-border-subtle bg-surface/90 p-6 shadow-[0_16px_36px_rgba(15,39,35,0.05)]">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-700 text-sm font-extrabold text-white shadow-[0_16px_30px_rgba(24,119,103,0.22)]">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-text-secondary">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="relative pb-24">
        <Container>
          <Reveal>
            <div className="rounded-[2.2rem] border border-border-subtle bg-[linear-gradient(135deg,rgba(16,135,111,0.95),rgba(11,77,69,0.98))] p-8 text-white shadow-[0_30px_80px_rgba(12,77,69,0.28)] sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/70">
                    Progress PT Medical Group
                  </p>
                  <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
                    {language === 'en'
                      ? 'Tell us what you need and we will help you find the right path.'
                      : 'Cuéntanos qué necesitas y te ayudamos a encontrar la ruta adecuada.'}
                  </h2>
                </div>
                <Button as="a" href="/contacto" variant="outline" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
                  {t.nav.cta}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
