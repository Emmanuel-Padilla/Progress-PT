import { InitialsAvatar } from '@/components/common/InitialsAvatar';
import { ExternalLink } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Carousel } from '@/components/common/Carousel';
import { testimonials } from '@/data/testimonials';
import { contactInfo } from '@/data/contact';
import { useLanguage } from '@/hooks/useLanguage';

function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className}>
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.6H24v9h11.9c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.9 6.5-9.6 6.5-16.6Z" />
      <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.3-9H4.3v5.7C7.9 40.9 15.3 46 24 46Z" />
      <path fill="#FBBC05" d="M11.7 28.3c-.5-1.3-.7-2.8-.7-4.3s.3-3 .7-4.3v-5.7H4.3C2.8 16.9 2 20.3 2 24s.8 7.1 2.3 10l7.4-5.7Z" />
      <path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.3 3.3l6.2-6.2C34.9 4.3 29.9 2 24 2 15.3 2 7.9 7.1 4.3 14l7.4 5.7c1.8-5.2 6.6-9 12.3-9Z" />
    </svg>
  );
}

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section id="testimonios" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(126,226,202,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(214,168,96,0.12),transparent_28%)]" aria-hidden />
      <Container>
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} description={t.testimonials.description} />
      </Container>

      <div className="mt-14">
        <Carousel
          ariaLabel={t.testimonials.title}
          items={testimonials}
          renderItem={(testimonial) => (
            <div className="glow-card relative rounded-[1.75rem] border border-border-subtle bg-white/80 p-6 text-center shadow-[0_20px_40px_rgba(15,39,35,0.06)] backdrop-blur-sm sm:p-8 lg:p-9 dark:bg-white/5">
              <InitialsAvatar name={testimonial.name}
                className="mx-auto h-14 w-14 rounded-full border-3 border-brand-400/80 object-cover shadow-[0_8px_24px_rgba(24,119,103,0.16)] sm:h-16 sm:w-16"
              />
              <p className="mt-4 text-sm font-heading font-extrabold tracking-[-0.03em] text-text-primary sm:text-base">{testimonial.name}</p>
              <span className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-border-subtle bg-brand-50/50 px-3 py-1.5 text-[11px] font-semibold text-brand-700 shadow-[0_8px_16px_rgba(24,119,103,0.06)] dark:bg-brand-950/30 dark:text-brand-300 sm:text-xs">
                <GoogleG className="h-3.5 w-3.5" />
                {t.testimonials.verifiedBadge}
              </span>
            </div>
          )}
        />
      </div>

      <Container>
        <div className="mt-10 flex justify-center">
          <Button as="a" href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" variant="secondary" icon={<ExternalLink className="h-4 w-4" />}>
            {t.testimonials.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}
