import { Clock3, MapPin, Navigation } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { Contact as ContactSection } from '@/sections/Contact';
import { contactInfo } from '@/data/contact';
import { pageContent } from '@/data/pageContent';
import { useLanguage } from '@/hooks/useLanguage';

export function ContactPage() {
  const { t, language } = useLanguage();
  const copy = pageContent[language].contact;

  return (
    <>
      <section className="relative overflow-hidden pb-4 pt-24 lg:pt-32">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-noise opacity-80" aria-hidden />
        <Container>
          <Reveal className="max-w-3xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">
              {t.contactPage.eyebrow}
            </span>
            <h1 className="mt-4 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
              {t.contactPage.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-text-secondary">{t.contactPage.description}</p>
          </Reveal>
        </Container>
      </section>

      <ContactSection />

      <section className="relative pb-20 lg:pb-28">
        <Container>
          <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <Reveal className="min-w-0 space-y-6">
              <div className="rounded-[1.5rem] border border-border-subtle bg-surface/90 p-5 sm:rounded-[2rem] sm:p-8">
                <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">{copy.stepsTitle}</h2>
                <ol className="mt-6 space-y-5">
                  {copy.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-700 text-sm font-bold text-white" aria-hidden>{index + 1}</span>
                      <p className="min-w-0 text-sm leading-7 text-text-secondary">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-[1.5rem] border border-border-subtle bg-surface/90 p-5 sm:rounded-[2rem] sm:p-8">
                <h2 className="flex items-center gap-3 font-heading text-xl font-bold text-text-primary">
                  <Clock3 className="h-5 w-5 shrink-0 text-brand-600" />{t.contact.hoursLabel}
                </h2>
                <dl className="mt-5 space-y-3">
                  {t.visit.hours.map(hours => (
                    <div key={hours.day} className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm">
                      <dt className="font-semibold text-text-primary">{hours.day}</dt>
                      <dd className="text-text-secondary">{hours.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="min-w-0">
              <div className="h-full overflow-hidden rounded-[1.5rem] border border-border-subtle bg-surface/90 shadow-[0_20px_52px_rgba(15,39,35,0.06)] sm:rounded-[2rem]">
                <div className="p-5 sm:p-8">
                  <h2 className="flex items-center gap-3 font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                    <MapPin className="h-6 w-6 shrink-0 text-brand-600" />{copy.mapTitle}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-text-secondary">{contactInfo.address}</p>
                  <Button as="a" href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" variant="secondary" size="sm" className="mt-5 min-h-11" icon={<Navigation className="h-4 w-4 shrink-0" />}>
                    {t.common.viewMap}
                  </Button>
                </div>
                <iframe title={copy.mapTitle} src={contactInfo.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border-0 sm:h-96" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
