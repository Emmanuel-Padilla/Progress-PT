import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';
import type { VideoDef } from '@/data/videos';

export function VideoCard({ video, title, className }: { video: VideoDef; title?: string; className?: string }) {
  const { language } = useLanguage();
  const label = title ?? video.title[language];
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function play() {
    const element = videoRef.current;
    if (!element) return;
    if (failed) element.load();
    setFailed(false);
    setStarted(true);
    element.focus();
    void element.play().catch(() => { setStarted(false); setFailed(true); });
  }

  return (
    <div className={cn('group relative isolate w-full overflow-hidden rounded-[1.5rem] border border-border-subtle bg-ink-950 shadow-[0_24px_56px_rgba(0,0,0,0.16)]', video.height > video.width && 'mx-auto max-w-[22rem]', className)} style={{ aspectRatio: `${video.width} / ${video.height}` }}>
      <video
        ref={videoRef} src={video.src} data-clinic-video aria-label={label}
        width={video.width} height={video.height} poster={video.poster}
        controls={started} muted playsInline preload="none" tabIndex={started ? 0 : -1}
        className="block h-full w-full object-contain"
        onPlay={() => {
          setStarted(true);
          document.querySelectorAll<HTMLVideoElement>('video[data-clinic-video]').forEach(other => {
            if (other !== videoRef.current) other.pause();
          });
        }}
        onEnded={() => setStarted(false)}
        onError={() => { setFailed(true); setStarted(false); }}
      />
      {!started && (
        <button type="button" onClick={play} aria-label={`${language === 'en' ? 'Play video' : 'Reproducir video'}: ${label}`} className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/20 p-5 text-white transition-colors hover:bg-black/30 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand-300">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-brand-800 shadow-xl transition-transform motion-safe:group-hover:scale-110"><Play className="h-6 w-6 translate-x-0.5" fill="currentColor" /></span>
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-5 pb-5 pt-12 text-left text-sm font-semibold">{failed ? (language === 'en' ? 'Could not play. Tap to retry.' : 'No se pudo reproducir. Toca para reintentar.') : label}</span>
        </button>
      )}
    </div>
  );
}
