# Design

Visual system of AstroSincronía as built in phase 0. Brand authority: the owner's identity guide (summarised in PRODUCT.md, "Brand Commitments"). Tokens live in `src/styles/tokens.css`; components use the semantic names, never raw hex.

> Written by hand from the built code. Regenerate with `/impeccable document` once the Impeccable plugin is installed, which also writes `.impeccable/design.json`.

## World

An ephemeris plate on warm paper: hairline violet drawings, flat lavender fields, ink-blue reading text, one sapphire for action. Calm, legible, no darkness except the footer.

## Color

| Token | Value | Role |
|---|---|---|
| `--color-canvas` | #F6F5F2 Blanco Nube Cálido | Page ground (~80%), with a faint paper grain |
| `--color-text` | #13294B Azul Tinta Profundo | All body text; never pure black |
| `--color-heading` | #330072 Violeta Evolutivo | H1–H3, logo, line art, wheel |
| `--color-surface` | #E8E1F4 Lavanda Niebla | Session cards, about box, quotes, empty states |
| `--color-action` | #2C5282 Azul Zafiro Medio | Primary buttons and links; text on it is #F6F5F2 |
| `--color-footer` | #13294B | Footer only; secondary footer text in Lavanda |
| `--color-line` | violet 24% on canvas | Hairlines, dividers |

## Type

- Display: Cormorant Garamond 600 (500 for italics). H1 44→52px, H2 32→36px, H3 26px, line-height ~1.1. One italic word per title marks the emotional or astrological idea.
- Body: Plus Jakarta Sans Variable 400, 17→18px, line-height 1.6, measure ≤ 62ch.
- UI (menu, buttons): Plus Jakarta Sans 500, 15px, 0.5px tracking. Sentence case, never all caps.

## Shape and space

- Radius 8px on controls, 12px on cards and boxes. No shadows anywhere.
- Spacious scale (4px base up to 128px); sections separated by `--section-gap` (64–128px).

## Components

- **Logo**: "Astr" + ringed planet glyph + italic "Sincronía". The glyph's sphere fill follows `--glyph-bg` so the ring passes behind it on any ground.
- **SkyWheel**: signature element. Zodiac ring with Spanish sign names set on the arc, 5° ticks, Sun (circle and dot) and Moon (phase-accurate) at real longitudes, dashed chord between them. Draws in once on load.
- **SessionCard**: lavender field, line diagram, title, italic "moment" line, summary, definition list (duration, modality, for whom), outline sapphire button.
- **Button**: filled sapphire (primary) or `button--quiet` outline; 48px minimum height.
- **PendingNote / `.pending`**: dashed marker for placeholder content that must be replaced before launch.

## Motion

Only the wheel animates on its own (stroke draw-in, then the bodies settle with a short blur-to-sharp). UI responses use 200ms ease-out. `prefers-reduced-motion` shows the final state.
