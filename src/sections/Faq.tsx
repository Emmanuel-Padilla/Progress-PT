import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/common/Accordion';
import { Reveal } from '@/components/common/Reveal';
import { useLanguage } from '@/hooks/useLanguage';

export function Faq() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(126,226,202,0.16),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(214,168,96,0.12),transparent_30%)]" aria-hidden />
      <Container narrow>
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <Reveal className="mt-12" delay={0.1}>
          <div className="rounded-[2rem] border border-border-subtle bg-white/80 shadow-[0_30px_70px_rgba(15,39,35,0.06)] backdrop-blur-sm dark:bg-white/5">
            <Accordion items={t.faq.items} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
