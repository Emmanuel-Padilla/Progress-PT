import { OptimizedImage } from '@/components/common/OptimizedImage';
import { useMemo, useState } from 'react';
import { CalendarDays, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { blogArticles } from '@/data/blog';
import { pageContent } from '@/data/pageContent';
import { useLanguage } from '@/hooks/useLanguage';

export function Blog() {
  const { t, language } = useLanguage();
  const copy = pageContent[language].blog;
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = useMemo(() => Array.from(new Set(blogArticles.map((article) => article.category))), []);
  const filtered = selectedCategory ? blogArticles.filter((article) => article.category === selectedCategory) : blogArticles;
  const featured = filtered.filter((article) => article.featured);
  const regular = filtered.filter((article) => !article.featured);
  const leadArticle = featured[0] ?? filtered[0];

  return (
    <>
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-grid opacity-70" aria-hidden />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.2),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.14),transparent_30%)]" aria-hidden />

        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <Reveal>
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white/75 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 shadow-[0_12px_30px_rgba(15,39,35,0.05)] backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.blog.eyebrow}
                </span>
                <h1 className="mt-6 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
                  {t.blog.title}
                </h1>
                <p className="mt-6 text-lg leading-8 text-text-secondary">
                  {t.blog.description}
                </p>
              </div>
            </Reveal>

            {leadArticle ? (
              <Reveal delay={0.08}>
                <Link
                  to={`/blog/${leadArticle.slug}`}
                  className="group block overflow-hidden rounded-[2rem] border border-border-subtle bg-surface/95 shadow-[0_24px_60px_rgba(15,39,35,0.08)]"
                >
                  <OptimizedImage loading="eager"
                    src={leadArticle.image}
                    alt={leadArticle.imageAlt[language]}
                    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
                      {copy.featuredTitle}
                    </p>
                    <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em] text-text-primary">
                      {leadArticle.title[language]}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-text-secondary">
                      {leadArticle.description[language]}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-text-tertiary">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4" />
                        {leadArticle.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        {leadArticle.readTime} {t.blog.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="relative border-b border-border-subtle py-8 lg:py-10">
        <Container>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              aria-pressed={selectedCategory === null}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                selectedCategory === null
                  ? 'bg-brand-700 text-white'
                  : 'border border-border-subtle bg-surface text-text-primary hover:border-brand-300'
              }`}
            >
              {t.common.all}
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-brand-700 text-white'
                    : 'border border-border-subtle bg-surface text-text-primary hover:border-brand-300'
                }`}
              >
                {t.blog.categories[category as keyof typeof t.blog.categories]}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {featured.length > 0 ? (
        <section className="relative py-20 lg:py-24">
          <Container>
            <div className="mb-10 max-w-xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-[-0.04em] text-text-primary">
                {copy.featuredTitle}
              </h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {copy.featuredText}
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {featured.map((article, index) => (
                <Reveal key={article.id} delay={index * 0.08}>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="group block overflow-hidden rounded-[1.8rem] border border-border-subtle bg-white/80 shadow-[0_18px_44px_rgba(15,39,35,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_56px_rgba(24,119,103,0.12)] dark:bg-white/5"
                  >
                    <OptimizedImage
                      src={article.image}
                      alt={article.imageAlt[language]}
                      className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
                        {t.common.featured}
                      </p>
                      <h3 className="mt-3 font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                        {article.title[language]}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-text-secondary">
                        {article.description[language]}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="relative py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10 texture-dots opacity-70" aria-hidden />
        <Container>
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-[-0.04em] text-text-primary">
                {copy.regularTitle}
              </h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {language === 'en'
                  ? 'Practical reading for patients, families, and active people who want clearer guidance.'
                  : 'Lecturas prácticas para pacientes, familias y personas activas que buscan orientación más clara.'}
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {regular.map((article, index) => (
              <Reveal key={article.id} delay={index * 0.08}>
                <Link
                  to={`/blog/${article.slug}`}
                  className="group block overflow-hidden rounded-[1.6rem] border border-border-subtle bg-surface/95 shadow-[0_14px_36px_rgba(15,39,35,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_46px_rgba(24,119,103,0.12)]"
                >
                  <OptimizedImage
                    src={article.image}
                    alt={article.imageAlt[language]}
                    className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-text-tertiary">
                      {t.blog.categories[article.category]}
                    </p>
                    <h3 className="mt-3 font-heading text-xl font-extrabold tracking-[-0.03em] text-text-primary">
                      {article.title[language]}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-text-secondary">
                      {article.description[language]}
                    </p>
                    <p className="mt-4 text-xs text-text-tertiary">
                      {article.readTime} {t.blog.readTime}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-16">
            <div className="rounded-[2rem] border border-border-subtle bg-[linear-gradient(135deg,rgba(255,255,255,0.78),rgba(255,255,255,0.55))] p-8 shadow-[0_20px_52px_rgba(15,39,35,0.06)] backdrop-blur-sm dark:bg-[linear-gradient(135deg,rgba(17,24,23,0.92),rgba(17,24,23,0.72))] sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2 className="font-heading text-3xl font-extrabold tracking-[-0.04em] text-text-primary">
                    {copy.ctaTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {copy.ctaText}
                  </p>
                </div>
                <Button as="a" href="/contacto" size="lg">
                  {t.nav.cta}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
