import { useState } from 'react';
import { Activity, ArrowUpRight, Building2, MapPin } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export function Marquee() {
  const { t, language } = useLanguage();
  const [paused, setPaused] = useState(false);
  const items = [...t.marquee.items, ...t.marquee.items, ...t.marquee.items];
  const icons = [Activity, MapPin, Building2];
  return (
    <div className="relative overflow-hidden border-y border-brand-900/15 bg-[linear-gradient(135deg,#083445_0%,#0a5c78_48%,#0b3d52_100%)] py-4 text-white shadow-[0_16px_40px_rgba(8,52,69,0.14)] sm:py-5">
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 120px), radial-gradient(35% 120% at 50% 0%, rgba(255,255,255,0.12) 0%, transparent 100%)' }} aria-hidden />
      <a href="#servicios" className="block cursor-pointer">
        <div className="relative px-4 sm:px-6 lg:px-8">
          <div style={{ animationPlayState: paused ? 'paused' : 'running' }} className="flex w-max animate-marquee items-center gap-4 motion-reduce:animate-none [animation-duration:32s] sm:gap-5">
            {items.map((item, i) => {
              const Icon = icons[i % icons.length];
              return (
                <span key={i} aria-hidden={i >= t.marquee.items.length} className="flex min-w-[15rem] items-center justify-between gap-4 rounded-2xl border border-white/14 bg-white/10 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md sm:min-w-[17rem] sm:px-5">
                  <span className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/14 text-white"><Icon className="h-4.5 w-4.5" /></span>
                    <span className="whitespace-nowrap text-sm font-semibold tracking-[0.02em] text-white/95 sm:text-[0.95rem]">{item}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/55" />
                </span>
              );
            })}
          </div>
        </div>
      </a>
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="absolute bottom-1 right-2 rounded-full bg-ink-950 px-3 py-1 text-xs text-white">{paused ? (language === 'en' ? 'Play ticker' : 'Reproducir cinta') : (language === 'en' ? 'Pause ticker' : 'Pausar cinta')}</button>
    </div>
  );
}
