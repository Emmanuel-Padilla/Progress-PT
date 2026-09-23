# Auditoría SEO y GA4 — Progress PT Medical Group

Fecha: 8 de septiembre de 2026. Trabajo implementado y validado localmente; no publicado en producción.

## 1. SEO auditado

React 19 + TypeScript + Vite + React Router; originalmente SPA con HTML vacío, navegación mixta entre enlaces React y enlaces normales. No había Analytics. Solo Home, detalle de servicio, artículo y 404 utilizaban el componente SEO; las demás páginas podían conservar metadata de la navegación anterior. El sitemap contenía 6 URLs, frente a 17 páginas existentes. El cambio de idioma dependía del navegador/localStorage y compartía URLs. OG apuntaba a una imagen inexistente y algunos servicios usaban imágenes relativas. Había `main` anidados, imágenes sin dimensiones, fuentes sin uso, un video de fondo de 64.892.299 bytes y animaciones iniciales que ocultaban contenido. Los servicios desconocidos redirigían a Home y no había configuración de hosting para 404 reales.

El README decía que no existían citas originales verificables, pero el código contenía citas, estrellas, resultados y localidades de pacientes. Se contrastó el contenido con el [sitio original](https://progressptmx.com/); sus testimonios todavía mostraban claves de traducción, sin respaldo para esas citas.

## 2. SEO implementado

Prerender durante el build sin migrar de framework: HTML completo para 34 URLs indexables (17 en español + 17 en inglés), con hidratación React y carga por ruta. La ruta inicial se carga antes de hidratar para evitar sustituir contenido por un fallback. URLs españolas conservadas; inglesas bajo `/en`. Selector con enlaces reales, idioma determinado por URL y hreflang recíproco `es`, `en`, `x-default`.

Canonical absoluto por idioma, sin query strings ni fragmentos; títulos y descripciones únicos; OG y Twitter Cards; sitemap generado desde los mismos datos. Robots verificado y conservado con rastreo permitido y sitemap correcto. Página 404 bilingüe, `noindex`, navegación útil y sin redirección al inicio. Servidor Node con 200/301/404, normalización de slash/index.html, rutas antiguas verificadas y streaming de video con Range. Breadcrumbs visibles y estructurados.

## 3. Google Analytics

`G-T1RG0KN9XB` integrado mediante una carga asíncrona e inicialización única. Se desactiva el pageview automático de configuración y se emite una vista por cambio efectivo de ruta, después de actualizar metadata. La deduplicación no impide contar regresar a una página. Hashes y consultas no generan vistas extra. Solo habilitado en builds de producción bajo los dominios reales; existe interruptor de build `VITE_ANALYTICS_DISABLED`.

Los eventos aceptan únicamente nombres predefinidos, sin parámetros arbitrarios. No se incluyen nombres, correos, teléfonos de pacientes, mensajes, servicio seleccionado, historial médico ni campos del formulario. Las URLs se obtienen del catálogo público; rutas desconocidas se generalizan a `/404`. Referentes externos se reducen a su origen. Google Signals y personalización publicitaria desactivados en código.

**Pendiente en la propiedad:** desactivar cambios de historial en Medición mejorada y revisar captura automática de formularios/clics/búsqueda. `send_page_view: false` no sustituye ese ajuste. [Documentación oficial](https://developers.google.com/analytics/devguides/collection/ga4/views). No se verificó la recepción dentro de GA4. Las pruebas interceptan toda comunicación externa y no envían eventos de prueba a Google ni mensajes a WhatsApp.

## 4. Eventos configurados

| Evento | Acción real | Alcance |
|---|---|---|
| `page_view` | Entrada y navegación | URL y título públicos saneados |
| `whatsapp_click` | Enlace a WhatsApp | No incluye teléfono destino, URL ni mensaje |
| `location_click` | Enlace a Maps | No incluye URL ni coordenadas |
| `social_click` | Enlace a redes | Sin datos de usuario |
| `cta_click` | CTA de servicios en Hero | Una acción genérica |
| `form_submit` | Apertura del mensaje de contacto en WhatsApp | No confirma envío ni reserva |
| `phone_click`, `email_click` | Preparados para futuros enlaces `tel:` / `mailto:` | No activos: no hay esos enlaces en la web actual |

No se crean conversiones, compras, reservas ni leads confirmados inexistentes.

## 5. Metadata y temática por página

Cada entrada tiene versiones española e inglesa, canonical propio, tres alternates y metadata única. No se añadió meta keywords ni se forzaron palabras en el contenido.

| Ruta española | Intención principal | Conceptos secundarios presentes |
|---|---|---|
| `/` | Fisioterapia y rehabilitación en Chapala | Clínica, San Antonio Tlayacapan, movilidad |
| `/servicios` | Servicios de fisioterapia | Evaluación, rehabilitación, cuidado dental |
| `/acerca-de` | Conocer la clínica | Misión, valores, atención |
| `/instalaciones` | Instalaciones de la clínica | Alberca, rehabilitación, cámara hiperbárica, sauna |
| `/galeria` | Fotos y videos | Espacios, equipo, recorrido |
| `/testimonios` | Opiniones de pacientes | Reseñas, Google Maps |
| `/blog` | Artículos de fisioterapia | Recuperación, movilidad, ejercicio |
| `/contacto` | Contacto y ubicación | WhatsApp, dirección, horarios |
| `/servicios/terapia-fisica` | Terapia física | Movilidad, ejercicio terapéutico |
| `/servicios/rehabilitacion-deportiva` | Rehabilitación deportiva | Fuerza, estabilidad, retorno deportivo |
| `/servicios/manejo-del-dolor` | Manejo del dolor | Terapia manual, movimiento |
| `/servicios/fisioterapia-postoperatoria` | Fisioterapia postoperatoria | Recuperación, progresión |
| `/servicios/cuidado-dental` | Cuidado dental | Atención odontológica |
| `/blog/dolor-espalda-prevencion` | Prevención del dolor de espalda | Hábitos, movilidad |
| `/blog/recuperacion-post-cirugia` | Recuperación tras cirugía | Etapas, rehabilitación |
| `/blog/ejercicios-fortalecimiento` | Fortalecimiento cotidiano | Fuerza, estabilidad |
| `/blog/terapia-manual-beneficios` | Terapia manual | Ejercicio, movilidad |

## 6. Structured Data

JSON-LD con `MedicalClinic` (Home y Contacto), `Service` (cinco servicios), `Article` (cuatro artículos) y `BreadcrumbList` en páginas interiores. Nombre, dirección, teléfono y horarios coinciden con información pública y visible. No se añadieron `Review`, `AggregateRating`, coordenadas, certificaciones, autores ni credenciales sin comprobar. Fechas de artículos conservadas del contenido existente. Los datos se validaron como JSON y se revisó su coherencia con las rutas; Rich Results Test y validación externa quedan pendientes.

## 7. Performance

Video completo de fondo comprimido a aproximadamente 4,5 MiB frente a 61,9 MiB originales (cerca de 93% menos), 960 px, 24 fps, H.264 y faststart. En móvil, ahorro de datos o movimiento reducido se usa solo el poster; escritorio carga el video después de la carga inicial y permite pausarlo. Se retiró el original pesado de `public/`.

Fotos JPEG convertidas a WebP y variantes responsive de 320, 640 y 960 px cuando aplica. Dimensiones explícitas, `srcset`, `sizes`, lazy loading fuera del contenido principal y prioridad alta para el Hero. OG generado con una fotografía real de la recepción, 1200×630; favicon e icono Apple basados en el logo existente. Manrope variable WOFF2 local con licencia OFL, preload y `font-display: swap`; familias no utilizadas retiradas.

Carga por rutas; WebGL del footer se importa y activa al acercarse al viewport, con animación suspendida fuera de pantalla y en pestañas ocultas. HTML, CSS y JS precomprimidos en Brotli/gzip; assets con hash cacheables. Preguntas frecuentes usan HTML nativo y conservan todas las respuestas en el documento.

Los resultados finales de laboratorio se registran al final de este informe. No son mediciones de campo ni garantía de un puntaje en producción. INP de campo requiere datos reales de uso.

## 8. Accesibilidad y validación

Un `main` y un H1 por página, jerarquía mejorada, breadcrumbs, salto al contenido con destino enfocable, foco visible, diálogo móvil y lightbox con cierre Escape, ciclo de foco y devolución al disparador. Acordeón nativo accesible sin JavaScript. Controles de pausa para video, cinta y carrusel; slides inactivos no reciben foco. Contraste mejorado, controles seleccionados identificables, campos con labels/autocomplete y formulario que abre WhatsApp dentro del gesto del usuario.

Pruebas automatizadas: 34 páginas sin JavaScript; títulos y descripciones únicos; canonicals/hreflang/JSON-LD; recursos y enlaces internos; errores 404 y redirecciones; rangos de video; hidratación; 7 anchos (320, 375, 390, 430, 768, 1024 y 1440); reglas axe WCAG 2 A/AA, 2.1 AA y 2.2 AA; teclado, idioma y persistencia de tema; carga única de GA4, eventos genéricos y exclusión de marcadores QA privados. Seis pruebas completas aprobadas, con evidencias en `artifacts/full-suite-results.json`.

La revisión visual detectó además contraste insuficiente en el CTA secundario del Hero; se corrigió y se ejecutó nuevamente la suite completa, incluida una comprobación adicional del título a 320 px. Una pasada automática no equivale a certificación integral WCAG: lector de pantalla y dispositivos físicos siguen siendo validaciones manuales recomendadas. `npm run build` aprobado. Lint sin errores; cinco advertencias sobre exportaciones compartidas para Fast Refresh y sincronización inicial de tema con localStorage.

## 9. Archivos modificados

Inventario exacto del código y recursos a continuación; también disponible en `artifacts/changed-files.json`. `dist/` y `.prerender/` se regeneran y no se enumeran individualmente.

### Modificados

- `.gitignore`
- `README.md`
- `index.html`
- `package-lock.json`
- `package.json`
- `public/sitemap.xml`
- `src/App.tsx`
- `src/components/common/Accordion.tsx`
- `src/components/common/Carousel.tsx`
- `src/components/common/Lightbox.tsx`
- `src/components/common/MeshDriftBackground.tsx`
- `src/components/common/Reveal.tsx`
- `src/components/common/Seo.tsx`
- `src/components/common/ServiceCard.tsx`
- `src/components/common/VideoCard.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/layout/MobileMenu.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/LanguageToggle.tsx`
- `src/components/ui/Logo.tsx`
- `src/context/LanguageContext.tsx`
- `src/context/ThemeContext.tsx`
- `src/data/blog.ts`
- `src/data/facilities.ts`
- `src/data/gallery.ts`
- `src/data/pageContent.ts`
- `src/data/services.ts`
- `src/data/testimonials.ts`
- `src/hooks/useReducedMotion.ts`
- `src/index.css`
- `src/layouts/MainLayout.tsx`
- `src/main.tsx`
- `src/pages/About.tsx`
- `src/pages/Blog.tsx`
- `src/pages/BlogPost.tsx`
- `src/pages/Contact.tsx`
- `src/pages/Facilities.tsx`
- `src/pages/Gallery.tsx`
- `src/pages/Home.tsx`
- `src/pages/NotFound.tsx`
- `src/pages/ServiceDetail.tsx`
- `src/pages/Services.tsx`
- `src/pages/Testimonials.tsx`
- `src/sections/About.tsx`
- `src/sections/Contact.tsx`
- `src/sections/Gallery.tsx`
- `src/sections/Hero.tsx`
- `src/sections/Hyperbaric.tsx`
- `src/sections/Marquee.tsx`
- `src/sections/Testimonials.tsx`
- `src/translations/en.ts`
- `src/translations/es.ts`

### Añadidos

- `docs/SEO-AUDIT.md`
- `.env.example`
- `docs/DEPLOYMENT.md`
- `playwright.config.ts`
- `public/apple-touch-icon.png`
- `public/favicon-32.png`
- `public/fonts/OFL-Manrope.txt`
- `public/fonts/manrope-latin-variable.woff2`
- `public/images/logo-progress-pt.webp`
- `public/og-image.jpg`
- `public/videos/clinica-progress-pt-fondo.mp4`
- `scripts/compress.mjs`
- `scripts/lighthouse.mjs`
- `scripts/optimize-images.mjs`
- `scripts/prerender.mjs`
- `scripts/redirects.mjs`
- `scripts/serve.mjs`
- `src/assets/images/pexels/aquatic-rehab.webp`
- `src/assets/images/pexels/leg-rehabilitation.webp`
- `src/assets/images/pexels/modern-sauna.webp`
- `src/assets/images/pexels/sauna-wood.webp`
- `src/assets/images/pexels/therapy-stretch.webp`
- `src/assets/images/pexels/therapy-woman.webp`
- `src/assets/images/responsive/alberca-1-320.webp`
- `src/assets/images/responsive/alberca-1-640.webp`
- `src/assets/images/responsive/alberca-1-960.webp`
- `src/assets/images/responsive/alberca-2-320.webp`
- `src/assets/images/responsive/alberca-2-640.webp`
- `src/assets/images/responsive/alberca-2-960.webp`
- `src/assets/images/responsive/alivio-320.webp`
- `src/assets/images/responsive/alivio-640.webp`
- `src/assets/images/responsive/alivio-960.webp`
- `src/assets/images/responsive/aquatic-rehab-320.webp`
- `src/assets/images/responsive/aquatic-rehab-640.webp`
- `src/assets/images/responsive/aquatic-rehab-960.webp`
- `src/assets/images/responsive/avatar1-320.webp`
- `src/assets/images/responsive/avatar2-320.webp`
- `src/assets/images/responsive/avatar3-320.webp`
- `src/assets/images/responsive/avatar5-320.webp`
- `src/assets/images/responsive/avatar6-320.webp`
- `src/assets/images/responsive/camara-320.webp`
- `src/assets/images/responsive/camara-640.webp`
- `src/assets/images/responsive/camara-960.webp`
- `src/assets/images/responsive/camara-hiperbarica-320.webp`
- `src/assets/images/responsive/camara-hiperbarica-640.webp`
- `src/assets/images/responsive/camara-hiperbarica-960.webp`
- `src/assets/images/responsive/chamber-poster-320.webp`
- `src/assets/images/responsive/chamber-poster-640.webp`
- `src/assets/images/responsive/chamber-poster-960.webp`
- `src/assets/images/responsive/clinica-320.webp`
- `src/assets/images/responsive/clinica-640.webp`
- `src/assets/images/responsive/clinica-960.webp`
- `src/assets/images/responsive/dentista3-320.webp`
- `src/assets/images/responsive/dentista3-640.webp`
- `src/assets/images/responsive/dentista3-960.webp`
- `src/assets/images/responsive/ejercicio-320.webp`
- `src/assets/images/responsive/ejercicio-640.webp`
- `src/assets/images/responsive/ejercicio-960.webp`
- `src/assets/images/responsive/entrada-320.webp`
- `src/assets/images/responsive/estiramientos-320.webp`
- `src/assets/images/responsive/estiramientos-640.webp`
- `src/assets/images/responsive/estiramientos-960.webp`
- `src/assets/images/responsive/facility-01-320.webp`
- `src/assets/images/responsive/facility-01-640.webp`
- `src/assets/images/responsive/facility-01-960.webp`
- `src/assets/images/responsive/facility-02-320.webp`
- `src/assets/images/responsive/facility-02-640.webp`
- `src/assets/images/responsive/facility-02-960.webp`
- `src/assets/images/responsive/facility-03-320.webp`
- `src/assets/images/responsive/facility-03-640.webp`
- `src/assets/images/responsive/facility-03-960.webp`
- `src/assets/images/responsive/gym-poster-320.webp`
- `src/assets/images/responsive/gym-poster-640.webp`
- `src/assets/images/responsive/gym-poster-960.webp`
- `src/assets/images/responsive/health-320.webp`
- `src/assets/images/responsive/health-640.webp`
- `src/assets/images/responsive/health-960.webp`
- `src/assets/images/responsive/inicio-320.webp`
- `src/assets/images/responsive/inicio-640.webp`
- `src/assets/images/responsive/inicio-960.webp`
- `src/assets/images/responsive/leg-rehabilitation-320.webp`
- `src/assets/images/responsive/leg-rehabilitation-640.webp`
- `src/assets/images/responsive/leg-rehabilitation-960.webp`
- `src/assets/images/responsive/modern-sauna-320.webp`
- `src/assets/images/responsive/modern-sauna-640.webp`
- `src/assets/images/responsive/modern-sauna-960.webp`
- `src/assets/images/responsive/operatorio-320.webp`
- `src/assets/images/responsive/operatorio-640.webp`
- `src/assets/images/responsive/operatorio-960.webp`
- `src/assets/images/responsive/pool-poster-320.webp`
- `src/assets/images/responsive/pool-poster-640.webp`
- `src/assets/images/responsive/pool-poster-960.webp`
- `src/assets/images/responsive/recuperacion-320.webp`
- `src/assets/images/responsive/recuperacion-640.webp`
- `src/assets/images/responsive/recuperacion-960.webp`
- `src/assets/images/responsive/rendimiento-320.webp`
- `src/assets/images/responsive/rendimiento-640.webp`
- `src/assets/images/responsive/rendimiento-960.webp`
- `src/assets/images/responsive/sauna-320.webp`
- `src/assets/images/responsive/sauna-640.webp`
- `src/assets/images/responsive/sauna-960.webp`
- `src/assets/images/responsive/sauna-wood-320.webp`
- `src/assets/images/responsive/sauna-wood-640.webp`
- `src/assets/images/responsive/sauna-wood-960.webp`
- `src/assets/images/responsive/terapia-fisica-320.webp`
- `src/assets/images/responsive/terapia-fisica-640.webp`
- `src/assets/images/responsive/terapia-fisica-960.webp`
- `src/assets/images/responsive/therapy-stretch-320.webp`
- `src/assets/images/responsive/therapy-stretch-640.webp`
- `src/assets/images/responsive/therapy-stretch-960.webp`
- `src/assets/images/responsive/therapy-woman-320.webp`
- `src/assets/images/responsive/therapy-woman-640.webp`
- `src/assets/images/responsive/therapy-woman-960.webp`
- `src/components/common/AnalyticsEvents.tsx`
- `src/components/common/Breadcrumbs.tsx`
- `src/components/common/OptimizedImage.tsx`
- `src/data/imageInfo.ts`
- `src/data/seo.ts`
- `src/entry-server.tsx`
- `src/hooks/useDialogFocus.ts`
- `src/utils/analytics.ts`
- `src/utils/locale.ts`
- `tests/seo.spec.ts`

### Retirados/reemplazados

- `public/videos/Fondo.mp4`

## 10. Pendientes externos

1. Publicar el build y aplicar las reglas del hosting: HTTPS, dominio canónico, 301 y 404 reales. No se modificaron DNS ni producción.
2. Configurar Medición mejorada para evitar duplicados/captura automática no deseada; comprobar GA4 en Realtime/DebugView y revisar etiquetas inyectadas por GTM/hosting.
3. Verificar dominio en Search Console, enviar sitemap e inspeccionar cobertura, canonical e idiomas.
4. Validar JSON-LD y vistas previas de redes sobre las URLs públicas; medir Core Web Vitals reales tras recibir tráfico.
5. Revisión del negocio: autoría/fechas/contenido del blog, capacidades de instalaciones, correspondencia de retratos y fuentes verificables para testimonios. Las citas, estrellas y resultados no respaldados ya se retiraron.

Pasos operativos en [DEPLOYMENT.md](DEPLOYMENT.md). No se verificaron todas las redes externas (pueden requerir sesión o bloquear crawlers); se conservaron los destinos oficiales ya presentes. Las pruebas de WhatsApp validan la apertura y el evento, no un envío efectivo.

## Medición Lighthouse conservada

Última medición móvil aislada: Performance **86**, Accessibility **100**, Best Practices **100**, SEO **100**. LCP **3,7 s**, CLS **0**, TBT **10 ms**. Ejecutada en Chrome contra localhost con throttling móvil de Lighthouse; no es una medición de campo ni incluye GA4 en producción. El ajuste tipográfico posterior se limita a pantallas menores de 390 px, fuera del viewport de 412 px de esta medición. Las mediciones aisladas variaron entre 79 y 86 en rendimiento; una ejecución simultánea con Playwright cayó a 70 y se conservó solo como diagnóstico de interferencia.

[Informe Lighthouse HTML](../artifacts/lighthouse-mobile.html) · [Datos JSON](../artifacts/lighthouse-mobile.json) · [Captura móvil](../artifacts/home-mobile.png) · [Captura de escritorio](../artifacts/home-desktop.png).
