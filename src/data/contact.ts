import type { ContactInfo } from '@/types';

const ADDRESS = 'Hidalgo 126, Riberas del Pilar, 45906 San Antonio Tlayacapan, Jal.';
const WHATSAPP_NUMBER = '523317743647';
const WHATSAPP_DISPLAY = '+52 33 1774 3647';

export const contactInfo: ContactInfo = {
  phone: WHATSAPP_DISPLAY,
  phoneHref: `https://wa.me/${WHATSAPP_NUMBER}`,
  whatsapp: WHATSAPP_DISPLAY,
  whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}`,
  email: '',
  address: ADDRESS,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Progress Physical Therapy, ${ADDRESS}`)}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(`Progress Physical Therapy, ${ADDRESS}`)}&z=17&output=embed`,
  hours: [
    { day: 'Lunes – Viernes', hours: '9:00 a.m. – 6:00 p.m.' },
    { day: 'Sábados', hours: '9:00 a.m. – 2:00 p.m.' },
    { day: 'Domingo', hours: 'Cerrado' },
  ],
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61556146571806',
    instagram: 'https://www.instagram.com/clinicaprogress.pt/',
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
};

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
