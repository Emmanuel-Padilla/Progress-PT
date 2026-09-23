import { useDialogFocus } from '@/hooks/useDialogFocus';
import { AnimatePresence, motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { useLanguage } from '@/hooks/useLanguage';
import { navItems } from '@/data/navigation';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useLockBodyScroll(open);
  const dialogRef = useDialogFocus(open, onClose);
  const { t, language } = useLanguage();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="ml-auto flex h-full w-[85%] max-w-sm flex-col bg-bg overflow-y-auto px-6 py-6 shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={language === 'en' ? 'Mobile navigation' : 'Navegacion movil'}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.common.close}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-strong text-text-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-1" aria-label={language === 'en' ? 'Mobile menu links' : 'Enlaces del menu movil'}>
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <NavLink
                    to={item.href}
                    onClick={onClose}
                    className={({ isActive }) =>
                      [
                        'block rounded-xl px-4 py-3.5 text-lg font-semibold transition-colors hover:bg-surface-muted',
                        isActive ? 'bg-surface-muted text-text-primary' : 'text-text-primary',
                      ].join(' ')
                    }
                  >
                    {t.nav[item.labelKey]}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-4">
              <LanguageToggle className="self-start" />
              <Button as="a" href="/contacto" onClick={onClose} className="w-full">
                {t.nav.cta}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
