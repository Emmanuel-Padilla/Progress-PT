import { OptimizedImage } from '@/components/common/OptimizedImage';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { contactInfo } from '@/data/contact';
import heroImage from '@/assets/images/clinic/recepcion-clinica.webp';
import { fadeUp, staggerContainer } from '@/utils/motion';

export function Hero() {
  const { t, language } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (!media.matches || saveData) { setVideoEnabled(false); return; }
      timer = setTimeout(() => setVideoEnabled(true), 1800);
    };
    if (document.readyState === 'complete') update();
    else window.addEventListener('load', update, { once: true });
    media.addEventListener('change', update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', update);
      media.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) videoRef.current?.pause();
    else if (videoEnabled) void videoRef.current?.play().catch(() => setPaused(true));
  }, [paused, reducedMotion, videoEnabled]);

  return (
    <section id="inicio" className="relative isolate flex min-h-[45rem] overflow-hidden bg-[#dceae5] py-28 text-ink-900 dark:bg-ink-950 dark:text-white lg:min-h-[48rem] lg:items-center lg:py-32">
      <OptimizedImage src={heroImage} alt="" loading="eager" fetchPriority="high" sizes="100vw" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover" />
      {videoEnabled && <video ref={videoRef} src="/videos/Intro.mp4" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover dark:brightness-[0.62] dark:contrast-110" autoPlay={!reducedMotion && !paused} muted loop playsInline preload="none" aria-hidden="true" />}
      {videoEnabled && <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="absolute bottom-5 right-5 z-20 rounded-full bg-bg px-4 py-2 text-sm text-text-primary shadow-md">{paused ? (language === 'en' ? 'Play background video' : 'Reproducir video de fondo') : (language === 'en' ? 'Pause background video' : 'Pausar video de fondo')}</button>}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(234,243,240,0.96)_0%,rgba(234,243,240,0.88)_42%,rgba(234,243,240,0.46)_76%,rgba(234,243,240,0.62)_100%)] dark:bg-[linear-gradient(90deg,rgba(8,25,22,0.78)_0%,rgba(8,25,22,0.7)_42%,rgba(8,25,22,0.3)_76%,rgba(8,25,22,0.46)_100%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-[linear-gradient(0deg,rgba(220,234,229,0.82),transparent)] dark:bg-[linear-gradient(0deg,rgba(8,25,22,0.8),transparent)]" aria-hidden />
      <Container className="relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          <motion.div initial={false} animate="visible" variants={staggerContainer(0.1)} className="max-w-4xl">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-800 dark:text-brand-200"><span className="h-px w-10 bg-gold-400" />{t.hero.eyebrow}</motion.div>
            <motion.h1 variants={fadeUp} className="mt-7 whitespace-pre-line font-heading text-[clamp(2.5rem,12.93vw,3.15rem)] sm:text-[clamp(3.15rem,7vw,6.1rem)] font-extrabold leading-[0.88] tracking-[-0.065em] bg-[linear-gradient(120deg,#14211d_8%,#0d6e5d_58%,#1da98d)] bg-clip-text text-transparent dark:bg-[linear-gradient(120deg,#ffffff_10%,#d9f9f0_58%,#7fe2ca)]">{t.hero.title}</motion.h1>
            <motion.p variants={fadeUp} className="mx-auto mt-8 max-w-xl text-base leading-7 text-ink-700 sm:text-lg sm:leading-8 dark:text-white/78">{t.hero.description}</motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button as="a" href={contactInfo.whatsappHref} target="_blank" rel="noopener noreferrer" size="lg" icon={<MessageCircle className="h-5 w-5" />} iconPosition="left" className="bg-brand-600 text-white shadow-none hover:bg-brand-700 hover:shadow-none dark:bg-brand-400 dark:text-ink-950 dark:hover:bg-brand-300">{t.hero.ctaPrimary}</Button>
              <Button as="a" href="#servicios" data-analytics="cta" variant="secondary" size="lg" icon={<ArrowRight className="h-5 w-5" />} className="border-ink-900/25 bg-white/35 text-ink-900 hover:bg-white/65 dark:border-white/30 dark:bg-white/5 dark:text-white dark:hover:bg-white/12">{t.hero.ctaSecondary}</Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
