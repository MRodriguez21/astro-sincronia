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
| `pnpm install` | Instala dependencias |
| `pnpm dev` | Servidor local en `http://localhost:3000` |
| `pnpm build` | Build de producción en `./.next/` (todas las rutas se prerenderizan) |
| `pnpm start` | Sirve el build localmente |
| `pnpm typecheck` | Revisión de tipos con TypeScript |

## Estructura

```text
src/
├── app/                   Rutas (App Router): layout.tsx, page.tsx de cada ruta, not-found.tsx, fuentes
├── components/            Logo, Header, Footer, SkyWheel, SessionCard, Newsletter, BookingEmbed… (cada uno con su .module.css)
├── config/site.ts         Datos del sitio: nombre, correo, redes, calendario, newsletter
├── content/               Contenido en Markdown
│   ├── sesiones/          Una ficha por sesión (duración, modalidad, para quién…)
│   └── blog/              Artículos de la Bitácora Astral
├── lib/
│   ├── content.ts         Carga y valida el contenido (esquemas zod) y convierte el Markdown a HTML
│   ├── metadata.ts        Título, descripción, URL canónica y Open Graph de cada página
│   ├── sky.ts             Efeméride del Sol y la Luna (posiciones, fase, lunaciones)
│   ├── wheel.ts           Geometría de la rueda zodiacal
│   └── sky-copy.ts        Textos del cielo de hoy
└── styles/                tokens.css (marca) y global.css
```

## Contenido pendiente

Los datos que aún no están confirmados llevan la marca `[PENDIENTE]` o el componente `PendingNote`. Búscalos con:

```sh
git grep -n "PENDIENTE"
```

## Despliegue

Vercel detecta Next.js automáticamente: importa el repositorio y despliega `main`. Hoy todas las rutas son estáticas; el proyecto queda listo para sumar rutas de servidor (API, pagos, acceso de clientes) sin cambiar de plataforma.
