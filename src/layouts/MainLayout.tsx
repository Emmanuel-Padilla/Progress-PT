import type { ReactNode } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { useLanguage } from '@/hooks/useLanguage';

export function MainLayout({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-3 focus:text-white"
      >
        {t.common.skipToContent}
      </a>
      <div className="texture-paper pointer-events-none fixed inset-0 z-0 opacity-70 dark:opacity-40" aria-hidden />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(38%_32%_at_12%_18%,rgba(126,226,202,0.1),transparent_100%),radial-gradient(32%_28%_at_88%_78%,rgba(214,168,96,0.08),transparent_100%)]" aria-hidden />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-52 bg-[radial-gradient(80%_100%_at_50%_0%,rgba(62,197,159,0.18),transparent_70%)]" aria-hidden />
      <Navbar />
      <main tabIndex={-1} id="main-content" className="relative z-10 flex-1 overflow-x-hidden">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
