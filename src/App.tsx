import { basePath } from '@/utils/locale';
import { Seo } from '@/components/common/Seo';
import { AnalyticsEvents } from '@/components/common/AnalyticsEvents';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import { MainLayout } from '@/layouts/MainLayout';

const clientPages = import.meta.env.SSR ? {} : import.meta.glob('./pages/*.tsx');
const lazyPages: Record<string, ComponentType> = {
  Home: lazy(async () => ({ default: ((await clientPages['./pages/Home.tsx']()) as Record<string, ComponentType>).Home })),
  ServiceDetail: lazy(async () => ({ default: ((await clientPages['./pages/ServiceDetail.tsx']()) as Record<string, ComponentType>).ServiceDetail })),
  NotFound: lazy(async () => ({ default: ((await clientPages['./pages/NotFound.tsx']()) as Record<string, ComponentType>).NotFound })),
  ServicesPage: lazy(async () => ({ default: ((await clientPages['./pages/Services.tsx']()) as Record<string, ComponentType>).ServicesPage })),
  AboutPage: lazy(async () => ({ default: ((await clientPages['./pages/About.tsx']()) as Record<string, ComponentType>).AboutPage })),
  Facilities: lazy(async () => ({ default: ((await clientPages['./pages/Facilities.tsx']()) as Record<string, ComponentType>).Facilities })),
  Blog: lazy(async () => ({ default: ((await clientPages['./pages/Blog.tsx']()) as Record<string, ComponentType>).Blog })),
  BlogPost: lazy(async () => ({ default: ((await clientPages['./pages/BlogPost.tsx']()) as Record<string, ComponentType>).BlogPost })),
  TestimonialsPage: lazy(async () => ({ default: ((await clientPages['./pages/Testimonials.tsx']()) as Record<string, ComponentType>).TestimonialsPage })),
  ContactPage: lazy(async () => ({ default: ((await clientPages['./pages/Contact.tsx']()) as Record<string, ComponentType>).ContactPage })),
  GalleryPage: lazy(async () => ({ default: ((await clientPages['./pages/Gallery.tsx']()) as Record<string, ComponentType>).GalleryPage }))
};

export async function getInitialPages(path: string) {
  const route = basePath(path);
  const mapping: Record<string, [string, string]> = {
    '/': ['Home', 'Home'], '/servicios': ['Services', 'ServicesPage'], '/acerca-de': ['About', 'AboutPage'],
    '/instalaciones': ['Facilities', 'Facilities'], '/galeria': ['Gallery', 'GalleryPage'], '/testimonios': ['Testimonials', 'TestimonialsPage'],
    '/blog': ['Blog', 'Blog'], '/contacto': ['Contact', 'ContactPage'],
  };
  const [file, name] = mapping[route] ?? (route.startsWith('/servicios/') ? ['ServiceDetail', 'ServiceDetail'] : route.startsWith('/blog/') ? ['BlogPost', 'BlogPost'] : ['NotFound', 'NotFound']);
  const module = await clientPages[`./pages/${file}.tsx`]();
  return { ...lazyPages, [name]: (module as Record<string, ComponentType>)[name] };
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        const timer = window.setTimeout(() => el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }), 80);
        return () => window.clearTimeout(timer);
      }
    }
    document.getElementById('main-content')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function App({ pages = lazyPages }: { pages?: Record<string, ComponentType> }) {
  const { Home, ServiceDetail, NotFound, ServicesPage, AboutPage, Facilities, Blog, BlogPost, TestimonialsPage, ContactPage, GalleryPage } = pages;
  return (
    <MainLayout>
      <Seo />
      <AnalyticsEvents />
      <Breadcrumbs />
      <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios/:slug" element={<ServiceDetail />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/servicios" element={<ServicesPage />} />
        <Route path="/acerca-de" element={<AboutPage />} />
        <Route path="/instalaciones" element={<Facilities />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/testimonios" element={<TestimonialsPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/galeria" element={<GalleryPage />} />
      </Routes><ScrollToTop /></Suspense>
    </MainLayout>
  );
}

export default App;
