export interface NavItem {
  labelKey: 'home' | 'services' | 'about' | 'facilities' | 'gallery' | 'testimonials' | 'contact' | 'blog';
  href: string;
}

export const navItems: NavItem[] = [
  { labelKey: 'home', href: '/' },
  { labelKey: 'services', href: '/servicios' },
  { labelKey: 'about', href: '/acerca-de' },
  { labelKey: 'facilities', href: '/instalaciones' },
  { labelKey: 'gallery', href: '/galeria' },
  { labelKey: 'testimonials', href: '/testimonios' },
  { labelKey: 'blog', href: '/blog' },
  { labelKey: 'contact', href: '/contacto' },
];
