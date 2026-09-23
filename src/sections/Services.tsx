import { VideoFeature } from '@/components/common/VideoFeature';
import { Reveal } from '@/components/common/Reveal';
import { clinicVideos } from '@/data/videos';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/common/ServiceCard';
import { services } from '@/data/services';
import { useLanguage } from '@/hooks/useLanguage';

export function Services() {
  const { t } = useLanguage();
  return (
    <section id="servicios" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 texture-dots" aria-hidden />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.08),transparent_28%)]" aria-hidden />
      <Container>
        <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} description={t.services.description} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => <ServiceCard key={service.key} service={service} index={i} />)}
        </div>
        <Reveal className="mt-16 border-t border-border-subtle pt-12 lg:mt-20 lg:pt-16"><VideoFeature video={clinicVideos.rehab} /></Reveal>
      </Container>
    </section>
  );
}
