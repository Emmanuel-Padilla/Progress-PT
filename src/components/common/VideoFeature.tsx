import { VideoCard } from '@/components/common/VideoCard';
import { useLanguage } from '@/hooks/useLanguage';
import type { VideoDef } from '@/data/videos';

export function VideoFeature({ video, reverse = false }: { video: VideoDef; reverse?: boolean }) {
  const { language } = useLanguage();
  return (
    <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div className={reverse ? 'lg:order-2' : ''}>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">
          {language === 'en' ? 'Progress PT in motion' : 'Progress PT en movimiento'}
        </p>
        <h3 className="mt-4 text-balance font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary sm:text-3xl">{video.title[language]}</h3>
        <p className="mt-4 max-w-lg text-base leading-7 text-text-secondary">{video.description[language]}</p>
      </div>
      <div className={reverse ? 'min-w-0 lg:order-1' : 'min-w-0'}>
        <VideoCard video={video} />
      </div>
    </div>
  );
}
