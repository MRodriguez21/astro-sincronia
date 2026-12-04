# Plan de desarrollo: AstroSincronía

Referencia de marca: *Guía de Identidad Visual: AstroSincronía* (resumida en [PRODUCT.md](../PRODUCT.md) y [DESIGN.md](../DESIGN.md)).
Stack: Next.js 16 (App Router, rutas prerenderizadas) + CSS Modules con tokens propios, contenido en Markdown, despliegue en Vercel. Migrado desde Astro 7 el 2026-12-04 por decisión de la dueña o el dueño, pensando en pagos y otras funciones de servidor.

## Principios que guían cada fase

1. **La guía de identidad manda.** Paleta, tipografías, radios, footer oscuro y estructura del Home no se reinterpretan.
2. **Claridad antes que misticismo.** Cada página dice qué pasa, cuánto dura y para quién es.
3. **Nada inventado.** Biografía, formación, precios y testimonios se publican solo cuando son reales. Mientras tanto se marcan con `[PENDIENTE]` (estilo subrayado discontinuo) o con el componente `PendingNote`.
4. **Una pieza memorable, el resto en calma.** La rueda del cielo de hoy es la firma del sitio; no se suman efectos decorativos.

## Flujo de diseño obligatorio para cada pantalla nueva

Para no caer en una web genérica hecha con IA, toda UI nueva pasa por los tres skills:

| Momento | Skill | Uso |
|---|---|---|
| Antes de diseñar | `frontend-design` | Plan breve de color, tipo y layout (con wireframe ASCII), revisado contra los patrones genéricos antes de escribir código. |
| Antes de diseñar | `ui-ux-pro-max` | Consultas puntuales por dominio (`--domain ux`, `--stack nextjs`) para accesibilidad, formularios y navegación. La paleta y las fuentes que sugiera **no** sustituyen a las de la guía. |
| Durante y al terminar | `impeccable` | Contrato de dirección por superficie (`.impeccable/surfaces/`), `craft-floor`, detector (`impeccable detect`), capturas (`first-viewport`) y, al cerrar una fase, `critique`, `audit` y `polish`. |

> El plugin Impeccable (v4.13.1) está instalado a nivel de proyecto. `/impeccable` y sus agentes quedan disponibles al abrir una sesión nueva de Claude Code.

---

## Fase 0: Bases ✅ (esta entrega)

- Proyecto Astro 7 estático (migrado a Next.js 16 el 2026-12-04), TypeScript estricto, MDX, fuentes autoalojadas (Cormorant Garamond y Plus Jakarta Sans).
- Tokens de diseño desde la guía (`src/styles/tokens.css`) y estilos base: selección, foco visible, caret, scrollbar y subrayados con la paleta, textura de papel suave.
- Componentes de marca: logotipo con el planeta como "o", header con menú móvil accesible, footer en Azul Tinta con aviso ético.
- **Rueda "El cielo de hoy"**: carta en línea fina con el Sol y la Luna en su posición real, fase lunar dibujada y la próxima luna nueva o llena. Efeméride propia (`src/lib/sky.ts`), verificada contra los eclipses de 2026 con un error de ~3 minutos.
- Home completo según la sección 5 de la guía: hero, catálogo de sesiones, sobre mí, newsletter y footer.
- Páginas interiores base: Sesiones (proceso paso a paso y reservas), detalle de cada sesión, Bitácora Astral (lista y artículo), Preguntas frecuentes y contacto, Privacidad, Aviso ético y 404.
- Colecciones de contenido con esquema: `sesiones` y `blog`.
- Contexto de producto para los skills: `PRODUCT.md` y el brief de superficie del Home.

## Fase 1: Contenido real

Objetivo: eliminar todos los `[PENDIENTE]`.

- [ ] Nombre profesional, correo y redes → `src/config/site.ts`.
- [ ] Biografía, historia de cómo se unieron psicología y astrología, y formación → `src/app/page.tsx` (sección Sobre mí).
- [ ] Retrato con luz natural (sin poses rígidas), exportado en AVIF/WebP con `next/image`.
- [ ] Duración, precio, moneda y qué incluye cada sesión → `src/content/sesiones/*.md`.
- [ ] Plataforma de videollamada, plazo de entrega de la grabación, medios de pago y política de cancelación → sesiones y FAQ.
- [ ] Ampliar las preguntas frecuentes con dudas reales de clientes.
- [ ] Buscar `PENDIENTE` en todo el repo y confirmar que no quede ninguno.

## Fase 2: Reservas y newsletter

- [ ] Elegir el calendario: **Calendly** (más conocido) o **Cal.com** (más ligero y abierto). Crear un tipo de evento por sesión, con zona horaria automática y preguntas de admisión (fecha, hora y lugar de nacimiento).
- [ ] Configurar `site.bookingUrl` o el `bookingUrl` de cada sesión; `BookingEmbed` ya adapta los colores de marca.
- [ ] Elegir el proveedor de newsletter (Buttondown, MailerLite, Brevo…), con doble confirmación, y configurar `site.newsletterAction`.
- [ ] Confirmación de suscripción y mensajes de error con el tono de la marca.
- [ ] Pasarela de pago si se cobra al reservar (integrada en Calendly o Cal.com).

## Fase 3: Diseño fino con los skills

- [x] Instalar el plugin Impeccable y ejecutar `/impeccable document` para generar el DESIGN.md formal y `.impeccable/design.json` (North Star: "La lámina de efemérides").
- [x] Elegir la dirección del Home entre dos propuestas: "La lámina de efemérides" (elegida) y "La sala de lectura en calma".
- [x] `/impeccable critique` (28/40) y `/impeccable audit` (15/20) sobre el Home; `/impeccable polish` aplicado.
- [ ] `/impeccable critique` y `/impeccable audit` sobre Sesiones y detalle de sesión.
- [ ] Pendientes del Home que dependen de contenido real: retrato más pequeño mientras no haya foto (C19) y control previo al lanzamiento que falle si quedan `[PENDIENTE]` (C20).
- [x] Revisión final del Home con `impeccable-finish-reviewer`: resultado "fix"; corregidos el tono del papel (la textura lo teñía de violeta), la cita de lo que fija el brief y dos desajustes de DESIGN.md.
- [ ] Revisión final de Sesiones y detalle de sesión.
- [ ] Ilustraciones de línea fina en `#330072` para las sesiones y las portadas del blog, hechas a mano en SVG, no iconos genéricos.
- [ ] Dirección fotográfica: luz natural, cielo despejado, texturas de papel.
- [ ] Revisar el ritmo vertical en todas las páginas a 375, 768, 1024 y 1440 px.

## Fase 4: Bitácora Astral (blog)

- [ ] Componentes MDX editoriales: cita astrológica sobre Lavanda Niebla, tabla de tránsitos y **mini rueda del cielo para una fecha concreta** (reutilizando `SkyWheel` con una fecha fija para los artículos de lunaciones).
- [ ] Categorías (tránsitos, lunaciones, arquetipos), tiempo de lectura y artículos relacionados.
- [ ] RSS (`@astrojs/rss`).
- [ ] Imágenes Open Graph por artículo, generadas con la tipografía de la marca.
- [ ] Calendario editorial alineado con las lunaciones (la efeméride ya calcula las fechas).

## Fase 5: SEO, rendimiento y accesibilidad

- [ ] `@astrojs/sitemap`, `robots.txt` y URLs canónicas con el dominio definitivo.
- [ ] Datos estructurados JSON-LD: `Person`, `Service` por sesión, `FAQPage` y `Article`.
- [ ] Precarga de las fuentes críticas y subset latino (ya aplicado); medir con Lighthouse (objetivo ≥ 95 en todo).
- [ ] Auditoría WCAG 2.2 AA: contraste, teclado, lectores de pantalla y `prefers-reduced-motion`.
- [ ] Analítica respetuosa con la privacidad (Vercel Web Analytics o Plausible).

## Fase 6: Legal y lanzamiento

- [ ] Política de privacidad redactada con asesoría legal para el país de residencia; aviso de cookies si la analítica lo requiere.
- [ ] Revisar y confirmar el aviso ético de consulta.
- [ ] Proyecto en Vercel conectado a `main`, con previews por pull request.
- [ ] Dominio propio, HTTPS y redirecciones.
- [ ] Prueba completa: reservar, recibir la confirmación, suscribirse y darse de baja.

---

## Decisiones de diseño tomadas en la Fase 0

- **Firma visual:** la rueda del cielo de hoy en lugar de fondos espaciales negros (prohibidos por la guía) o de iconos genéricos de astrología. Muestra el oficio en vez de describirlo.
- **Signos como tipografía**, no emojis: los nombres en Cormorant itálica siguen el anillo, porque los glifos Unicode se ven como emoji en muchos móviles.
- **Tarjetas de sesión en Lavanda sin sombra**, cada una con un diagrama que explica la técnica: una carta (natal), una carta con el Sol que regresa (revolución solar) y dos cartas que se cruzan (sinastría).
- **Botones:** Azul Zafiro relleno para la acción principal; versión de contorno para "Ver detalles y reservar", para no saturar la página de botones primarios.
- **Movimiento:** un solo momento orquestado (la rueda se dibuja y los astros se asientan). Ningún otro elemento se anima solo. Con `prefers-reduced-motion` se muestra el estado final.
- **Cursiva en titulares:** la exige la guía. El detector de Impeccable la marca como patrón frecuente en webs hechas con IA; se mantiene porque manda la marca, y se limita a una palabra emocional o astrológica por título.
- **Sin etiquetas en mayúsculas sobre los títulos** ni numeraciones decorativas: los números solo aparecen en "Cómo funciona una sesión", que es una secuencia real.
