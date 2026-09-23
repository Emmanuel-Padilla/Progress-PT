import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { Container } from '@/components/ui/Container';
import { navItems } from '@/data/navigation';
import { contactInfo } from '@/data/contact';
import { useLanguage } from '@/hooks/useLanguage';
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/common/SocialIcons';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
const MeshDriftBackground = lazy(() => import('@/components/common/MeshDriftBackground').then(m => ({ default: m.MeshDriftBackground })));

export function Footer() {
  const { t, language } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);
  const [showBackground, setShowBackground] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShowBackground(true); observer.disconnect(); }
    }, { rootMargin: '100px' });
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);
  const year = new Date().getFullYear();

  const social = [
    { key: 'facebook', href: contactInfo.social.facebook, Icon: FacebookIcon },
    { key: 'instagram', href: contactInfo.social.instagram, Icon: InstagramIcon },
    { key: 'tiktok', href: contactInfo.social.tiktok, Icon: TikTokIcon },
  ].filter((s) => s.href);

  return (
    <footer ref={footerRef} className="relative overflow-hidden border-t border-white/10 bg-[linear-gradient(135deg,#051014_0%,#0a1d28_32%,#082630_68%,#0a1820_100%)] text-white/90">
      {showBackground && <Suspense fallback={null}><MeshDriftBackground className="pointer-events-none opacity-75" /></Suspense>}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,16,20,0.88)_0%,rgba(5,16,20,0.56)_38%,rgba(5,16,20,0.88)_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-50" style={{
          backgroundImage: 'radial-gradient(45% 55% at 12% 8%, color-mix(in oklab, #5AD2F4 28%, transparent) 0%, transparent 100%), radial-gradient(40% 48% at 96% 92%, color-mix(in oklab, #EAF9FF 12%, transparent) 0%, transparent 100%)'
        }} />

      <Container className="relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo className="[&_span]:text-white" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              {language === 'en'
                ? 'Physical therapy and rehabilitation focused on helping you move and live without pain.'
                : 'Fisioterapia y rehabilitación enfocada en ayudarte a moverte y vivir sin dolor.'}
            </p>
            {social.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {social.map(({ key, href, Icon }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/15 text-white/75 transition-all duration-300 hover:border-brand-400 hover:text-brand-300"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              {t.footer.navigate}
            </h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="cursor-pointer text-sm text-white/75 transition-colors hover:text-brand-300">
                    {t.nav[item.labelKey]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              {t.footer.hours}
            </h2>
            <ul className="mt-5 space-y-2.5">
              {t.visit.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-sm text-white/75">
                  <span>{h.day}</span>
                  <span className="text-white/90 font-medium">{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">{t.nav.contact}</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {contactInfo.phone && (
                <li>
                  <a href={contactInfo.phoneHref} className="flex cursor-pointer items-center gap-2.5 transition-colors hover:text-brand-300">
                    <Phone className="h-4 w-4 shrink-0" /> {contactInfo.phone}
                  </a>
                </li>
              )}
              {contactInfo.email && (
                <li>
                  <a href={`mailto:${contactInfo.email}`} className="flex cursor-pointer items-center gap-2.5 transition-colors hover:text-brand-300">
                    <Mail className="h-4 w-4 shrink-0" /> {contactInfo.email}
                  </a>
                </li>
              )}
              {contactInfo.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> <span>{contactInfo.address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row">
          <p>
            © {year} Progress PT Medical Group. {t.footer.rights}
          </p>
          <p>
            {t.footer.madeBy}{' '}
            <a
              href="https://udigitalbusiness.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer font-semibold text-white/80 transition-colors hover:text-brand-300"
            >
              UDigital Business
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
