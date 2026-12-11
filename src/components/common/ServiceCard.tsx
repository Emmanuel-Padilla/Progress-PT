import { OptimizedImage } from '@/components/common/OptimizedImage';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/common/Reveal';
import { useLanguage } from '@/hooks/useLanguage';
import type { ServiceDef } from '@/data/services';

interface ServiceCardProps {
  service: ServiceDef;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const { t, language } = useLanguage();
  const copy = t.services.items[service.key];

  return (
    <Reveal delay={index * 0.08} className="group relative h-full">
      <Link
        to={`/servicios/${service.slug}`}
        className="glow-card card-highlight relative flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-border-subtle bg-surface shadow-[0_18px_42px_rgba(15,39,35,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(24,119,103,0.2)] dark:hover:shadow-[0_40px_80px_rgba(34,169,141,0.15)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <OptimizedImage
            src={service.image}
            alt={service.imageAlt[language]}
            loading="lazy"
            style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.12]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,23,0.08),rgba(17,24,23,0.72))] group-hover:bg-[linear-gradient(180deg,rgba(17,24,23,0.18),rgba(17,24,23,0.82))] transition-colors duration-300" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(126,226,202,0.2),transparent_60%)] transition-opacity duration-300" aria-hidden />
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
            {copy.tagline}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-heading text-xl font-extrabold tracking-[-0.04em] text-text-primary">{copy.name}</h3>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border-subtle bg-brand-700 text-white shadow-[0_12px_28px_rgba(29,169,141,0.32)] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[0_20px_40px_rgba(29,169,141,0.48)]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">{copy.description}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300">
            {t.services.cta}
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
