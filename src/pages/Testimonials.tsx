import { InitialsAvatar } from '@/components/common/InitialsAvatar';
import { ExternalLink, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { testimonials } from '@/data/testimonials';
import { pageContent } from '@/data/pageContent';
import { contactInfo } from '@/data/contact';
import { useLanguage } from '@/hooks/useLanguage';

export function TestimonialsPage() {
  const { t, language } = useLanguage();
  const copy = pageContent[language].testimonials;
  const spotlight = testimonials[0];

  return (
    <>
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-grid opacity-70" aria-hidden />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.14),transparent_30%)]" aria-hidden />

        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <Reveal>
              <div className="max-w-2xl">
                <span className="inline-flex text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">
                  {t.testimonialsPage.eyebrow}
                </span>
                <h1 className="mt-4 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
                  {t.testimonialsPage.title}
                </h1>
                <p className="mt-6 text-lg leading-8 text-text-secondary">
                  {t.testimonialsPage.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-4 sm:grid-cols-3">
                {copy.stats.map((stat) => (
                  <div key={stat.label} className="rounded-[1.6rem] border border-border-subtle bg-surface/90 p-5 text-center shadow-[0_16px_40px_rgba(15,39,35,0.05)]">
                    <p className="font-heading text-3xl font-extrabold tracking-[-0.05em] text-brand-700 dark:text-brand-300">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-text-tertiary">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-12 lg:py-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <div className="rounded-[2rem] border border-border-subtle bg-[linear-gradient(135deg,rgba(16,135,111,0.98),rgba(11,77,69,0.98))] p-8 text-white shadow-[0_28px_70px_rgba(12,77,69,0.28)] sm:p-10">
                <p className="text-sm font-semibold">Google Maps</p>
                <p className="mt-6 font-heading text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl">
                  {language === 'en' ? 'Read patient reviews on Google' : 'Consulta las reseñas de pacientes en Google'}
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <InitialsAvatar name={spotlight.name}
                    className="h-14 w-14 rounded-full border-2 border-white/30 object-cover"
                  />
                  <div>
                    <p className="font-semibold text-white">{spotlight.name}</p>
                    <p className="text-sm text-white/70">Google Maps</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[2rem] border border-border-subtle bg-surface/90 p-8 shadow-[0_18px_46px_rgba(15,39,35,0.06)]">
                <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                  {copy.spotlightTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  {copy.spotlightText}
                </p>
                <div className="mt-6 space-y-3">
                  {copy.trustPoints.map((point) => (
                    <div key={point} className="rounded-2xl border border-border-subtle bg-white/65 px-4 py-3 text-sm text-text-secondary dark:bg-white/5">
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={index * 0.08}>
                <div className="glow-card relative h-full rounded-[1.8rem] border border-border-subtle bg-white/80 p-7 shadow-[0_16px_40px_rgba(15,39,35,0.06)] dark:bg-white/5">
                  <p className="text-sm font-semibold text-text-secondary">Google Maps</p>
                  <div className="mt-6 flex items-center gap-4">
                    <InitialsAvatar name={testimonial.name}
                      className="h-12 w-12 rounded-full border-2 border-brand-400/50 object-cover"
                    />
                    <div>
                      <p className="font-semibold text-text-primary">{testimonial.name}</p>
                      <p className="flex items-center gap-1 text-xs text-text-secondary">
                        <MapPin className="h-3 w-3" />
                        Google Maps
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-16 text-center">
            <Button as="a" href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg" icon={<ExternalLink className="h-4 w-4" />}>
              {t.testimonials.cta}
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
