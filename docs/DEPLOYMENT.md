# Publicación y verificación externa

El proyecto conserva React, Vite y React Router. `npm run build` genera HTML estático para 17 páginas en dos idiomas (34 URLs), 404 en español e inglés, sitemap y recursos comprimidos. Publicar **todo `dist/`**. No desplegar `.prerender/`, fuentes TypeScript ni herramientas de pruebas.

## Node detrás de un proxy HTTPS

Requiere Node >=20.19. Ejecutar `npm ci`, `npm run build`, `npm start`. El puerto predeterminado es 4173, ligado a 127.0.0.1; `PORT` y `HOST` permiten configurarlo. Para contenedores, `HOST=0.0.0.0`. El servidor incluido entrega 200 para páginas reales, 301 para variantes con slash/index.html y rutas antiguas, 404 para inexistentes, rangos de video, Brotli/gzip y caché de assets. El proxy debe apuntar a este proceso, preservar rutas y consultas, y terminar HTTPS.

Configurar en hosting: redirección permanente de HTTP a HTTPS y de `www.progressptmx.com` a `progressptmx.com`, conservando ruta y parámetros. Estas redirecciones y el certificado no pueden verificarse localmente. No configurar una regla universal que responda el inicio con 200 para cualquier ruta.

## Hosting estático

El hosting debe servir `/servicios` desde `dist/servicios/index.html` con 200 y sin redirigirla a una variante con slash. Lo mismo aplica a las demás entradas de `dist/routes.json`. Usar `dist/404.html` como documento de error con **status 404**; para `/en/*`, usar `dist/en/404/index.html`. Mantener las respuestas 404 también para `/servicios/inexistente` y `/blog/inexistente`.

Aplicar las correspondencias de `scripts/redirects.mjs` con **301**, tanto con slash final como sin él. `/videos` apunta a `/galeria#videos`. No redirigir contenido de plantilla sin equivalencia al inicio. Las antiguas rutas `/paquetes`, `/services` y `/terms` requieren revisión editorial si se desea conservar contenido específico.

No sustituir esta configuración por `/* /index.html 200`. En plataformas con normalización automática de slash, ajustar esa opción antes de publicar; las URLs canónicas actuales usan slash únicamente en la raíz española.

Verificaciones sugeridas sobre producción:

```sh
curl -I https://progressptmx.com/servicios
curl -I https://progressptmx.com/servicios/
curl -I https://progressptmx.com/info/terapia-fisica/
curl -I https://progressptmx.com/blog/no-existe
curl -I https://progressptmx.com/en/blog/no-existe
curl -I https://progressptmx.com/sitemap.xml
curl -I -H 'Accept-Encoding: br' https://progressptmx.com/
```

Resultados esperados: 200, 301, 301, 404, 404, 200, 200 con `Content-Encoding: br` si el hosting usa los archivos precomprimidos. Si usa compresión propia, activar gzip/Brotli allí. Cachear `/assets/` por un año (nombres con hash) y revalidar HTML. No usar caché inmutable para archivos sin hash.

## GA4: configuración obligatoria del flujo web

El código instala `G-T1RG0KN9XB` una sola vez y envía `page_view` manualmente al cambiar de ruta. La carga es asíncrona, solo en builds de producción ejecutados en `progressptmx.com` o `www.progressptmx.com`. Desarrollo, localhost y previews externos no envían datos. `VITE_ANALYTICS_DISABLED=true` desactiva la integración en el build.

En Administrar → Flujos de datos → flujo web → Medición mejorada, **desactivar cambios de página basados en historial**. `send_page_view: false` por sí solo no los desactiva. Para asegurar la política de datos de esta integración, desactivar también medición automática de formularios, clics salientes y búsqueda del sitio; estos mecanismos pueden capturar URLs o datos que el código no envía. Si no se necesitan otras mediciones automáticas, desactivar Medición mejorada completa. Revisar que no existan etiquetas duplicadas en GTM, plugins del hosting o código inyectado. [Documentación de Google](https://developers.google.com/analytics/devguides/collection/ga4/views).

El código no habilita Google Signals, personalización publicitaria ni datos proporcionados por usuarios. No hay IDs de usuario ni parámetros arbitrarios de eventos. Se envían URLs canónicas de rutas conocidas, títulos públicos y, en la entrada, solo el origen del referente externo. Consultas, fragmentos y rutas desconocidas no se transmiten. El formulario sigue abriendo WhatsApp con los datos que el visitante decide enviar; esos campos **no** pasan a Analytics.

Eventos activos: `page_view`, `whatsapp_click`, `location_click`, `social_click`, `cta_click`, `form_submit`. `phone_click` y `email_click` están preparados, pero el sitio no tiene enlaces `tel:` ni correo activo. `form_submit` significa intento de abrir el mensaje en WhatsApp, **no** mensaje enviado, lead confirmado ni cita reservada. No hay reservas ni conversiones inventadas.

Después de publicar, comprobar en **Realtime** o **DebugView**: entrada, Servicios, servicio específico, Atrás/Adelante, cambio de idioma, WhatsApp, Maps, redes y formulario. Verificar un único `page_view` por navegación real. Hashes y consultas sin cambio de página no crean vistas nuevas. Para DebugView se puede utilizar Google Analytics Debugger en un navegador de prueba; no dejar modo debug permanente en producción. No se verificó recepción en la propiedad desde este entorno.

Revisar el aviso de privacidad y las preferencias de consentimiento del negocio antes de publicar; este trabajo no añade una CMP ni presupone una política de consentimiento. [Evitar información personal en Analytics](https://support.google.com/analytics/answer/6366371).

## Search Console y contenido

Verificar la propiedad del dominio y enviar `https://progressptmx.com/sitemap.xml`. Inspeccionar URLs españolas e inglesas, renderizado, canonical seleccionado y cobertura de indexación. Validar el JSON-LD con Rich Results Test y Schema Markup Validator después del despliegue. Los esquemas no garantizan resultados enriquecidos.

Dirección, horarios, nombre y contactos se contrastaron con el sitio original. Las coordenadas se excluyeron del JSON-LD por falta de verificación independiente. Las citas, estrellas, localidades y resultados personales de testimonios no tenían respaldo en la fuente original y se retiraron; se conservaron nombres y acceso a Google Maps. Los avatares genéricos fueron sustituidos por iniciales.

Las fechas, contenido clínico, capacidades de instalaciones y atribución editorial presentes en el proyecto deben ser revisados por el negocio. No se añadieron autores, certificaciones ni ratings al Schema. Las fotos de Pexels y las antiguas imágenes genéricas de servicios se retiraron de la web y del catálogo de exportación. Solo se utilizan fotografías de la clínica; los archivos antiguos se conservan sin publicar.

Lighthouse local es una prueba de laboratorio. Repetir sobre producción con el hosting y GA4 reales. LCP, CLS e INP de campo requieren tráfico y datos de Search Console/CrUX; no se afirma que esos indicadores ya estén aprobados.
