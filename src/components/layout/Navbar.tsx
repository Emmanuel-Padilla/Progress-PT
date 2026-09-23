import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { useScrolled } from '@/hooks/useScrolled';
import { useLanguage } from '@/hooks/useLanguage';
import { navItems } from '@/data/navigation';
import { cn } from '@/utils/cn';

export function Navbar() {
  const scrolled = useScrolled(16);
  const { t, language } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled || mobileOpen
            ? 'border-b border-border-subtle/80 bg-bg/80 py-2.5 shadow-[0_18px_60px_rgba(15,39,35,0.09)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5',
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link to="/" className="cursor-pointer rounded-full ring-offset-2 ring-offset-bg transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Logo />
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full border border-border-subtle/80 bg-white/45 p-1.5 shadow-[0_12px_30px_rgba(15,39,35,0.04)] backdrop-blur-md dark:bg-black/10 lg:flex"
            aria-label={language === 'en' ? 'Main navigation' : 'Navegacion principal'}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 hover:bg-surface-muted hover:text-text-primary',
                    isActive ? 'bg-surface text-text-primary shadow-[0_8px_18px_rgba(15,39,35,0.06)]' : 'text-text-secondary',
                  )
                }
              >
                {t.nav[item.labelKey]}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageToggle />
            <ThemeToggle />
            <Button as="a" href="/contacto" size="sm" className="shadow-[0_14px_30px_rgba(24,119,103,0.16)]">
              {t.nav.cta}
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.common.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-text-primary shadow-[0_8px_18px_rgba(15,39,35,0.05)]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
