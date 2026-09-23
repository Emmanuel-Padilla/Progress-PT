import { VideoCard } from '@/components/common/VideoCard';
import { clinicVideos } from '@/data/videos';
import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { useLanguage } from '@/hooks/useLanguage';
import { whatsappLink } from '@/data/contact';

export function Hyperbaric() {
  const { t, language } = useLanguage();
  const message = language === 'en' ? 'Hi! I want to know more about the hyperbaric chamber.' : '¡Hola! Quiero saber más sobre la cámara hiperbárica.';
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#051014_0%,#0a2428_28%,#072630_58%,#0a1d28_100%)] py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-80" style={{ backgroundImage: 'radial-gradient(48% 52% at 82% 22%, color-mix(in oklab, var(--color-brand-500) 48%, transparent) 0%, transparent 100%), radial-gradient(42% 48% at 8% 85%, color-mix(in oklab, var(--color-gold-500) 28%, transparent) 0%, transparent 100%)' }} aria-hidden />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Badge className="border-white/15 bg-white/8 text-brand-300 shadow-[0_12px_30px_rgba(15,39,35,0.08)]">{t.hyperbaric.eyebrow}</Badge>
            <h2 className="mt-5 text-balance font-heading text-3xl font-extrabold leading-[1] tracking-[-0.05em] sm:text-4xl">{t.hyperbaric.title}</h2>
            <p className="mt-5 text-balance leading-7 text-white/90">{t.hyperbaric.description}</p>
            <ul className="mt-8 space-y-4">
              {t.hyperbaric.benefits.map(benefit => <li key={benefit} className="flex items-start gap-3 text-sm leading-6 text-white/85"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" /><span>{benefit}</span></li>)}
            </ul>
            <Button as="a" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="mt-9 shadow-[0_20px_40px_rgba(26,169,141,0.24)]">{t.hyperbaric.cta}</Button>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2.75rem] bg-[radial-gradient(circle_at_top_left,rgba(34,113,95,0.6),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.3),transparent_42%)] blur-3xl" aria-hidden />
            <VideoCard video={clinicVideos.chamber} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
