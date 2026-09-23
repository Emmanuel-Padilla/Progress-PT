import { trackEvent } from '@/utils/analytics';
import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Send } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/common/Reveal';
import { useLanguage } from '@/hooks/useLanguage';
import { contactInfo } from '@/data/contact';
import { services } from '@/data/services';
import { FacebookIcon, InstagramIcon } from '@/components/common/SocialIcons';

export function Contact() {
  const { t, language } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const lines = [
      language === 'en' ? 'New website inquiry' : 'Nuevo contacto desde el sitio web',
      `${t.contact.form.name}: ${name}`,
      `${t.contact.form.phone}: ${phone}`,
      service && `${t.contact.form.service}: ${service}`,
      message && `${t.contact.form.message}: ${message}`,
    ].filter(Boolean);

    const url = `https://wa.me/523317743647?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    trackEvent('form_submit'); // WhatsApp handoff, not a confirmed message or appointment.
    setSending(false);
  }

  return (
    <section id="contacto" className="relative py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(40% 45% at 90% 10%, color-mix(in oklab, var(--color-brand-300) 40%, transparent) 0%, transparent 100%)',
        }}
        aria-hidden
      />
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10 xl:gap-16">
          <Reveal className="min-w-0">
            <Badge>{t.contact.eyebrow}</Badge>
            <h2 className="mt-4 text-balance font-heading text-3xl font-extrabold leading-[1] tracking-[-0.05em] text-text-primary sm:text-4xl lg:text-[3rem]">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-text-secondary">{t.contact.description}</p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3.5 rounded-[1.25rem] border border-border-subtle bg-white/60 p-3.5 shadow-[0_10px_25px_rgba(15,39,35,0.02)] dark:bg-white/5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-500/10 text-brand-700 dark:text-brand-300">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0 break-words">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-tertiary">{t.contact.phoneLabel}</p>
                  <a href={contactInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm font-semibold text-text-primary hover:text-brand-600">
                    {contactInfo.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3.5 rounded-[1.25rem] border border-border-subtle bg-white/60 p-3.5 shadow-[0_10px_25px_rgba(15,39,35,0.02)] dark:bg-white/5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-500/10 text-brand-700 dark:text-brand-300">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0 break-words">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-tertiary">{t.contact.addressLabel}</p>
                  <p className="mt-1 text-sm font-semibold text-text-primary">{contactInfo.address}</p>
                </div>
              </li>
            </ul>

            <div className="mt-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-tertiary">{t.contact.socialLabel}</p>
              <div className="mt-3 flex items-center gap-3">
                <a href={contactInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-border-strong bg-white/70 text-text-secondary transition-colors hover:border-brand-400 hover:text-brand-600 dark:bg-white/5">
                  <FacebookIcon className="h-4.5 w-4.5" />
                </a>
                <a href={contactInfo.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-border-strong bg-white/70 text-text-secondary transition-colors hover:border-brand-400 hover:text-brand-600 dark:bg-white/5">
                  <InstagramIcon className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="min-w-0">
            <form
              onSubmit={handleSubmit}
              className="@container mx-auto w-full min-w-0 max-w-3xl rounded-[1.5rem] border border-border-subtle bg-white/75 p-4 shadow-[0_30px_70px_rgba(15,39,35,0.08)] backdrop-blur-sm sm:rounded-[2rem] sm:p-8 dark:bg-white/5"
            >
              <div className="grid min-w-0 grid-cols-1 gap-5 @min-[28rem]:grid-cols-2">
                <label className="block min-w-0">
                  <span className="text-sm font-semibold text-text-primary">
                    {t.contact.form.name} <span className="text-red-500">*</span>
                  </span>
                  <input
                    required
                    type="text"
                    name="name" autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.form.namePlaceholder}
                    className="mt-2 min-h-12 w-full min-w-0 max-w-full rounded-2xl border border-border-strong bg-bg px-4 py-3 text-base text-text-primary outline-none transition-all duration-200 placeholder:text-text-tertiary focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                  />
                </label>

                <label className="block min-w-0">
                  <span className="text-sm font-semibold text-text-primary">
                    {t.contact.form.phone} <span className="text-red-500">*</span>
                  </span>
                  <input
                    required
                    type="tel"
                    name="phone" autoComplete="tel" inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.form.phonePlaceholder}
                    className="mt-2 min-h-12 w-full min-w-0 max-w-full rounded-2xl border border-border-strong bg-bg px-4 py-3 text-base text-text-primary outline-none transition-all duration-200 placeholder:text-text-tertiary focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                  />
                </label>
              </div>

              <label className="mt-5 block min-w-0">
                <span className="text-sm font-semibold text-text-primary">{t.contact.form.service}</span>
                <select
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-2 min-h-12 w-full min-w-0 max-w-full cursor-pointer rounded-2xl border border-border-strong bg-bg px-4 py-3 text-base text-text-primary outline-none transition-all duration-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                >
                  <option value="">—</option>
                  {services.map((s) => (
                    <option key={s.key} value={t.services.items[s.key].name}>
                      {t.services.items[s.key].name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mt-5 block min-w-0">
                <span className="text-sm font-semibold text-text-primary">{t.contact.form.message}</span>
                <textarea
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  rows={4}
                  className="mt-2 min-h-36 w-full min-w-0 max-w-full resize-y rounded-2xl border border-border-strong bg-bg px-4 py-3 text-base text-text-primary outline-none transition-all duration-200 placeholder:text-text-tertiary focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                />
              </label>

              <Button type="submit" disabled={sending} className="mt-6 min-h-12 w-full gap-3 px-4" icon={<Send className="h-4 w-4 shrink-0" />}>
                {sending ? t.common.loading : t.contact.form.submit}
              </Button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
