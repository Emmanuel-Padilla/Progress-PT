import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { getSeo } from '@/data/seo';
import { basePath } from '@/utils/locale';
import { Container } from '@/components/ui/Container';
export function Breadcrumbs() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const { breadcrumbs } = getSeo(pathname, language);
  if (!breadcrumbs.length) return null;
  return <Container className="pt-28 -mb-12 relative z-20">
    <nav aria-label={language === 'en' ? 'Breadcrumb' : 'Ruta de navegación'}>
      <ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-text-secondary">
        {breadcrumbs.map((item, i) => <li key={item.url} className="inline-flex items-center gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {i === breadcrumbs.length - 1 ? <span aria-current="page">{item.name}</span> : <Link className="underline underline-offset-4" to={basePath(new URL(item.url).pathname)}>{item.name}</Link>}
        </li>)}
      </ol>
    </nav>
  </Container>;
}
