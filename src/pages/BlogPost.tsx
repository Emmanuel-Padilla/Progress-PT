import { OptimizedImage } from '@/components/common/OptimizedImage';
import { NotFound } from './NotFound';
import { ArrowLeft, CalendarDays, Clock, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { blogArticles } from '@/data/blog';
import { whatsappLink } from '@/data/contact';
import { useLanguage } from '@/hooks/useLanguage';

export function BlogPost() {
  const { slug } = useParams();
  const { t, language } = useLanguage();
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) return <NotFound />;

  const relatedArticles = blogArticles
    .filter((item) => item.category === article.category && item.id !== article.id)
    .slice(0, 3);

  const message =
    language === 'en'
      ? `Hi! I read "${article.title.en}" and would like guidance for my case.`
      : `Hola, leí "${article.title.es}" y me gustaría orientación para mi caso.`;

  return (
    <>

      <section className="relative overflow-hidden py-14 lg:py-20">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.14),transparent_30%)]" aria-hidden />

        <Container>
          <Reveal>
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-300">
              <ArrowLeft className="h-4 w-4" />
              {t.common.backToBlog}
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <Reveal delay={0.08}>
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full border border-border-subtle bg-white/75 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 dark:border-white/10 dark:bg-white/5 dark:text-brand-300">
                  {t.blog.categories[article.category]}
                </span>
                <h1 className="mt-5 text-balance font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-text-primary sm:text-5xl lg:text-[4rem]">
                  {article.title[language]}
                </h1>
                <p className="mt-5 text-lg leading-8 text-text-secondary">
                  {article.description[language]}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-text-secondary">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {article.readTime} {t.blog.readTime}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="overflow-hidden rounded-[2rem] border border-border-subtle shadow-[0_24px_60px_rgba(15,39,35,0.12)]">
                <OptimizedImage loading="eager"
                  src={article.image}
                  alt={article.imageAlt[language]}
                  className="h-72 w-full object-cover lg:h-[26rem]"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-20 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <div className="rounded-[2rem] border border-border-subtle bg-surface/95 p-8 shadow-[0_20px_52px_rgba(15,39,35,0.06)]">
                <div className="space-y-6">
                  {article.content[language].map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-text-secondary">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="space-y-6">
              <Reveal>
                <div className="rounded-[1.8rem] border border-border-subtle bg-white/80 p-6 shadow-[0_16px_40px_rgba(15,39,35,0.05)] dark:bg-white/5">
                  <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                    {language === 'en' ? 'Key takeaways' : 'Ideas clave'}
                  </h2>
                  <div className="mt-5 space-y-3">
                    {article.takeaways[language].map((item) => (
                      <div key={item} className="rounded-2xl border border-border-subtle bg-surface/80 px-4 py-3 text-sm text-text-secondary">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-[1.8rem] border border-border-subtle bg-[linear-gradient(135deg,rgba(16,135,111,0.98),rgba(11,77,69,0.98))] p-6 text-white shadow-[0_22px_56px_rgba(12,77,69,0.28)]">
                  <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em]">
                    {language === 'en' ? 'Need help applying this to your case?' : '¿Necesitas ayuda para llevar esto a tu caso?'}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/75">
                    {language === 'en'
                      ? 'We can help you decide whether you need physical therapy, rehabilitation, or a more specific evaluation.'
                      : 'Podemos ayudarte a decidir si necesitas terapia física, rehabilitación o una valoración más específica.'}
                  </p>
                  <Button
                    as="a"
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    className="mt-5 w-full"
                    icon={<MessageCircle className="h-4 w-4" />}
                    iconPosition="left"
                  >
                    {t.hero.ctaPrimary}
                  </Button>
                </div>
              </Reveal>

              {relatedArticles.length > 0 ? (
                <Reveal delay={0.12}>
                  <div className="rounded-[1.8rem] border border-border-subtle bg-surface/90 p-6 shadow-[0_16px_40px_rgba(15,39,35,0.05)]">
                    <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-text-primary">
                      {t.common.relatedArticles}
                    </h2>
                    <div className="mt-5 space-y-4">
                      {relatedArticles.map((related) => (
                        <Link
                          key={related.id}
                          to={`/blog/${related.slug}`}
                          className="block rounded-[1.3rem] border border-border-subtle bg-white/70 p-4 transition-colors hover:border-brand-300 dark:bg-white/5"
                        >
                          <p className="font-semibold text-text-primary">{related.title[language]}</p>
                          <p className="mt-2 text-sm text-text-secondary">{related.description[language]}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
