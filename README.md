# Progress PT Medical Group — Sitio Web 2.0

Rediseño completo del sitio web de Progress PT Medical Group (progressptmx.com), construido con React, TypeScript, Vite, Tailwind CSS y Framer Motion.

## Requisitos

- Node.js 20.19+ (recomendado: usar `nvm use` — hay un `.nvmrc` en la raíz)

## Uso

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # build de producción (tsc + vite build)
npm run preview   # previsualizar el build de producción
```

## Estructura

```
src/
  assets/         imágenes reales (WebP) extraídas del sitio original
  components/
    ui/           primitivas de UI (Button, Container, Badge, Logo…)
    layout/       Navbar, Footer, MobileMenu, WhatsAppButton
    common/       piezas reutilizables (Carousel, Lightbox, Reveal, Seo…)
  context/        ThemeContext (claro/oscuro), LanguageContext (es/en)
  data/           datos reales centralizados (contacto, servicios, galería…)
  hooks/          hooks compartidos
  layouts/        MainLayout
  pages/          Home, ServiceDetail, NotFound
  sections/       secciones de la home (Hero, Services, Gallery…)
  translations/   es.ts / en.ts — todos los textos de la UI
  types/          tipos compartidos
  utils/          helpers (cn, motion variants)
public/
  videos/         video tour real (comprimido con ffmpeg)
  robots.txt, sitemap.xml
```

## Notas de contenido

- Toda la información de contacto, horarios, servicios, fotografías y video son reales, extraídos de progressptmx.com.
- El sitio original tenía secciones con contenido roto (claves de traducción sin poblar: testimonios, FAQ, diferenciadores, paquetes). Ese contenido se reconstruyó con copy genérico y profesional para las categorías de servicio reales — nunca se inventaron precios, certificaciones, estadísticas ni citas de testimonios.
- La sección de testimonios muestra nombres con iniciales (sin fotos ni citas atribuidas) y un enlace a las reseñas de Google.
- La página `/paquetes` del sitio original era contenido de plantilla de panadería sin editar — no se reconstruyó; en su lugar hay un CTA de cotización por WhatsApp.
- Las páginas huérfanas `/services` y `/terms` del sitio original (demo de plantilla AstroWind, sin relación con el negocio) no se migraron.

Hecho por [UDigital Business](https://udigitalbusiness.com/).

## SEO, idiomas y Analytics

La versión actual genera HTML por ruta durante `npm run build`, sin migrar de framework. Las URLs españolas existentes se conservan; las inglesas usan `/en` (por ejemplo `/en/servicios`). El idioma lo determina la URL. El selector enlaza versiones equivalentes, con canonical propio y `hreflang` recíproco.

- `src/data/seo.ts`: metadata, rutas indexables y JSON-LD.
- `scripts/prerender.mjs`: 34 páginas, dos errores 404 y sitemap generado.
- `npm start`: servidor de producción local con status correctos y compresión.
- `npm run optimize:images`: regenerar variantes WebP y dimensiones al añadir fotos.
- `npm test`: pruebas de navegador (requiere el servidor activo; configurar Chrome en `playwright.config.ts`).
- `npm run audit:lighthouse`: medición móvil sobre el servidor local.

GA4 usa `G-T1RG0KN9XB`; el código nunca envía campos de formularios ni mensajes a Analytics. Revisar la configuración de Medición mejorada y los pasos externos en [DEPLOYMENT.md](docs/DEPLOYMENT.md) antes de publicar. Los resultados y límites de la auditoría están en [SEO-AUDIT.md](docs/SEO-AUDIT.md).

### Fotografías de la clínica

La web utiliza las fotografías nuevas de `src/assets/images/clinic` y las tomas anteriores de las instalaciones de Progress PT. Las imágenes de stock de `pexels`, los antiguos recursos de `services` y los avatares de `testimonials` no se importan ni se incluyen en el catálogo generado. `npm run import:photos` prepara las fotografías nuevas y sus variantes adaptables. Para cuidado dental se utiliza una foto de la recepción, ya que la nueva sesión no incluye fotografías de atención dental.

### Videos de la clínica

`npm run optimize:videos` convierte los cinco originales de cámara a MP4 H.264 con audio AAC, genera portadas y actualiza las imágenes adaptables (requiere FFmpeg). Los videos conservan su orientación; el clip de fuerza se presenta vertical. Se reproducen al pulsar, tienen controles nativos y se pausan al salir de pantalla o al iniciar otro video.

Ubicación: rehabilitación en servicios del inicio, cámara en su sección, gimnasio en Nosotros, alberca en Instalaciones y fuerza en el detalle de rehabilitación deportiva. La galería reúne los cinco en bloques separados. La compilación conserva los originales de cámara en el proyecto y excluye esos archivos pesados de `dist`; publica las versiones optimizadas.
