import { Clock, MapPin, Navigation } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/common/Reveal';
import { useLanguage } from '@/hooks/useLanguage';
import { contactInfo } from '@/data/contact';

export function Visit() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.08),transparent_32%)]" aria-hidden />
      <Container>
        <div className="grid gap-10 overflow-hidden rounded-[2rem] border border-border-subtle bg-white/80 shadow-[0_32px_80px_rgba(17,35,32,0.08)] backdrop-blur-sm lg:grid-cols-2 dark:bg-white/5">
          <Reveal className="flex flex-col justify-center p-8 sm:p-12">
            <Badge>{t.visit.eyebrow}</Badge>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-[1] tracking-[-0.04em] text-text-primary">{t.visit.title}</h2>
            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-500/10 text-brand-700 dark:text-brand-300"><Clock className="h-5 w-5" /></div>
                <div>
                  <p className="font-heading text-sm font-bold text-text-primary">{t.visit.hoursTitle}</p>
                  <ul className="mt-1.5 space-y-1 text-sm text-text-secondary">
                    {t.visit.hours.map(item => <li key={item.day} className="flex gap-2"><span className="min-w-[8.5rem] text-text-tertiary">{item.day}</span><span>{item.hours}</span></li>)}
                  </ul>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-500/10 text-brand-700 dark:text-brand-300"><MapPin className="h-5 w-5" /></div>
                <div>
                  <p className="font-heading text-sm font-bold text-text-primary">{t.visit.addressTitle}</p>
                  <p className="mt-1.5 text-sm text-text-secondary">{t.visit.address}</p>
                  <a href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600 dark:text-brand-300 dark:hover:text-brand-400"><Navigation className="h-3.5 w-3.5" />{t.common.viewMap}</a>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="min-h-[320px]">
            <iframe title="Progress PT Medical Group — Google Maps" src={contactInfo.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[320px] w-full grayscale-[12%] dark:invert dark:hue-rotate-180" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
