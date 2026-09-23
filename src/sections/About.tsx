import { VideoCard } from '@/components/common/VideoCard';
import { clinicVideos } from '@/data/videos';
import { Sparkles, Waves, Dumbbell, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { useLanguage } from '@/hooks/useLanguage';

const icons = [Sparkles, Waves, Dumbbell, MessageCircle];

export function About() {
  const { t } = useLanguage();
  return (
    <section id="nosotros" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 texture-dots" aria-hidden />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,rgba(126,226,202,0.14),transparent_26%),radial-gradient(circle_at_top_right,rgba(214,168,96,0.1),transparent_28%)]" aria-hidden />
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative lg:sticky lg:top-28">
            <div className="absolute -inset-6 -z-10 rounded-[2.75rem] bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.32),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.22),transparent_40%)] blur-2xl" aria-hidden />
            <VideoCard video={clinicVideos.gym} />
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.description} className="mx-0" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {t.about.highlights.map((item, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <Reveal key={item.title} delay={i * 0.08}>
                    <div className="group glow-card h-full rounded-[1.5rem] border border-border-subtle bg-white/70 p-6 shadow-[0_16px_40px_rgba(15,39,35,0.07)] transition-all duration-300 hover:-translate-y-2 hover:border-brand-300 hover:shadow-[0_28px_60px_rgba(24,119,103,0.16)] dark:bg-white/5 dark:shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-500/15 text-brand-700 shadow-[0_12px_24px_rgba(29,169,141,0.12)] transition-all duration-300 group-hover:shadow-[0_16px_32px_rgba(29,169,141,0.2)] group-hover:bg-brand-500/20 dark:text-brand-300 dark:shadow-[0_12px_24px_rgba(29,169,141,0.08)]"><Icon className="h-5 w-5" /></div>
                      <h3 className="mt-4 font-heading text-lg font-extrabold tracking-[-0.03em] text-text-primary">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">{item.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
