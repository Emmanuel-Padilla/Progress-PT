import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { VideoFeature } from '@/components/common/VideoFeature';
import { videos } from '@/data/videos';
import { useLanguage } from '@/hooks/useLanguage';

export function Videos() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom,rgba(126,226,202,0.14),transparent_28%),radial-gradient(circle_at_top_left,rgba(214,168,96,0.1),transparent_26%)]" aria-hidden />
      <Container>
        <SectionHeading eyebrow={t.videos.eyebrow} title={t.videos.title} />

        <div className="mt-14 space-y-16 lg:space-y-24">
          {videos.map((video, i) => (
            <Reveal key={video.key}>
              <VideoFeature video={video} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
