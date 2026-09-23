import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/hooks/useLanguage';

export function NotFound() {
  const { language } = useLanguage();
  return (
    <>
      <section className="relative flex min-h-[80vh] flex-col items-center justify-center gap-6 overflow-hidden px-6 pt-24 text-center">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(126,226,202,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.14),transparent_30%)]" aria-hidden />
        <span className="font-heading text-7xl font-extrabold tracking-[-0.08em] text-brand-500 sm:text-8xl">404</span>
        <h1 className="font-heading text-2xl font-bold tracking-[-0.04em] text-text-primary sm:text-4xl">
          {language === 'en' ? 'This page took a wrong turn.' : 'Esta página se perdió en el camino.'}
        </h1>
        <p className="max-w-md text-base leading-7 text-text-secondary">
          {language === 'en'
            ? "The page you're looking for doesn't exist or was moved."
            : 'La página que buscas no existe o fue movida.'}
        </p>
        <Button as="a" href="/">
          {language === 'en' ? 'Back to home' : 'Volver al inicio'}
        </Button>
      </section>
    </>
  );
}
