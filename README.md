# AstroSincronía

Sitio web de astrología psicológica y evolutiva: lecturas de carta natal online, reservas y una bitácora editorial.

- Producto y marca: [PRODUCT.md](PRODUCT.md)
- Sistema visual: [DESIGN.md](DESIGN.md)
- Plan de desarrollo por fases: [docs/PLAN.md](docs/PLAN.md)

## Requisitos

Node.js ≥ 22.

## Comandos

| Comando | Acción |
| :-- | :-- |
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor local en `http://localhost:4321` |
| `npm run build` | Genera el sitio estático en `./dist/` |
| `npm run preview` | Sirve el build localmente |
| `npx astro check` | Revisión de tipos y diagnósticos |

## Estructura

```text
src/
├── config/site.ts         Datos del sitio: nombre, correo, redes, calendario, newsletter
├── content/               Contenido en Markdown
│   ├── sesiones/          Una ficha por sesión (duración, modalidad, para quién…)
│   └── blog/              Artículos de la Bitácora Astral
├── content.config.ts      Esquemas de las colecciones
├── components/            Logo, Header, Footer, SkyWheel, SessionCard, Newsletter, BookingEmbed…
├── layouts/BaseLayout.astro
├── lib/
│   ├── sky.ts             Efeméride del Sol y la Luna (posiciones, fase, lunaciones)
│   ├── wheel.ts           Geometría de la rueda zodiacal
│   └── sky-copy.ts        Textos del cielo de hoy
├── pages/                 Rutas del sitio
└── styles/                tokens.css (marca) y global.css
```

## Contenido pendiente

Los datos que aún no están confirmados llevan la marca `[PENDIENTE]` o el componente `PendingNote`. Búscalos con:

```sh
git grep -n "PENDIENTE"
```

## Despliegue

Vercel detecta Astro automáticamente: importa el repositorio y despliega `main`. No necesita adaptador porque la salida es estática.
