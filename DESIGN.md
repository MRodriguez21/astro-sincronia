---
name: AstroSincronía
description: Astrología psicológica y evolutiva, dibujada en línea fina sobre papel cálido.
colors:
  blanco-nube: "#F6F5F2"
  azul-tinta: "#13294B"
  azul-tinta-suave: "#374A68"
  violeta-evolutivo: "#330072"
  lavanda-niebla: "#E8E1F4"
  azul-zafiro: "#2C5282"
  azul-zafiro-hondo: "#274A78"
  lamina: "#F2EFF3"
  linea: "#C1BCD5"
  linea-marcada: "#8075AF"
  linea-lavanda: "#C3BADE"
  seleccion: "#ABA0CE"
  campo: "#FAF9F7"
  rojo-error: "#9B1C31"
typography:
  display:
    fontFamily: "Cormorant Garamond, Cormorant, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.75rem, 2.35rem + 1.6vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Cormorant, Georgia, Times New Roman, serif"
    fontSize: "clamp(2rem, 1.85rem + 0.6vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Cormorant Garamond, Cormorant, Georgia, Times New Roman, serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  moment:
    fontFamily: "Cormorant Garamond, Cormorant, Georgia, Times New Roman, serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Plus Jakarta Sans Variable, Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.03rem + 0.15vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Plus Jakarta Sans Variable, Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.5px"
  subhead:
    fontFamily: "Cormorant Garamond, Cormorant, Georgia, Times New Roman, serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.15
  small:
    fontFamily: "Plus Jakarta Sans Variable, Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "8px"
  card: "12px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
  "10": "128px"
components:
  button-primary:
    backgroundColor: "{colors.azul-zafiro}"
    textColor: "{colors.blanco-nube}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.azul-zafiro-hondo}"
    textColor: "{colors.blanco-nube}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.azul-zafiro}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
    height: "48px"
  button-quiet-hover:
    backgroundColor: "{colors.azul-zafiro}"
    textColor: "{colors.blanco-nube}"
  sky-plate:
    backgroundColor: "{colors.lamina}"
    rounded: "{rounded.card}"
    padding: "clamp(16px, 3vw, 32px)"
  session-card:
    backgroundColor: "{colors.lavanda-niebla}"
    textColor: "{colors.azul-tinta}"
    rounded: "{rounded.card}"
    padding: "16px 16px 24px"
  session-card-figure:
    backgroundColor: "{colors.blanco-nube}"
    textColor: "{colors.violeta-evolutivo}"
    rounded: "{rounded.control}"
    padding: "16px"
  about-box:
    backgroundColor: "{colors.lavanda-niebla}"
    rounded: "{rounded.card}"
    padding: "clamp(16px, 3vw, 32px)"
  input-email:
    backgroundColor: "{colors.campo}"
    textColor: "{colors.azul-tinta}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "48px"
  footer:
    backgroundColor: "{colors.azul-tinta}"
    textColor: "{colors.blanco-nube}"
---

# Design System: AstroSincronía

Brand authority is the owner's identity guide, summarised in PRODUCT.md ("Brand Commitments"). This file records how that guide landed in the build. Tokens live in `src/styles/tokens.css`; components use the semantic custom properties (`--color-canvas`, `--color-heading`, `--color-plate`…), never raw hex.

## Overview

**Creative North Star: "La lámina de efemérides"**

The site reads as an ephemeris plate: a sheet of warm paper where the sky is drawn in hairline violet, annotated with care and framed like a plate in an old atlas. Astrology appears as a map you can read, not a mystery you have to believe. The one signature piece is today's sky wheel, set in its own plate in the first view; everything else stays still and calm.

Density is spacious. Text blocks breathe, sections are separated by generous gaps, and each section title is ruled out to the margin with a single hairline, like the heading of a plate. Fields are soft and close rather than technical: flat lavender cards with 12px corners hold the sessions and the about section, and inside them the line drawings sit on pale paper insets, so precision lives in the stroke and warmth lives in the surfaces.

Confirmed rejections, from the guide: no black space backgrounds, no glowing gradients, no mystic stock imagery. The only dark area is the footer.

**Key Characteristics:**
- Warm paper canvas with a faint grain; hairline violet drawing.
- Today's sky wheel framed as a plate; the only element that moves on its own.
- Section titles ruled out to the margin with one hairline.
- Flat lavender fields with pale insets for diagrams and portraits; no shadows.
- One sapphire for action; ink-blue for reading; violet for titles and line art.

## Colors

Five brand colors from the guide, plus a few tints mixed from them in OKLab for lines and grounds.

### Primary
- **Violeta Evolutivo** (violeta-evolutivo): titles H1–H3, the wordmark, every line drawing (wheel, session diagrams, planet glyph), list markers and definition terms.
- **Azul Zafiro Medio** (azul-zafiro): actions only: filled primary buttons, outlined quiet buttons, links, focus rings. Text on it is Blanco Nube. Hover deepens toward ink (azul-zafiro-hondo).

### Secondary
- **Lavanda Niebla** (lavanda-niebla): session cards, the about box, astrological quotes and pending-content notes. Always a flat field, never a gradient.

### Neutral
- **Blanco Nube Cálido** (blanco-nube): the page ground (about 80% of any screen), with a faint neutral paper grain centred on the same colour, so the net paper stays #F6F5F2; also the pale insets inside lavender fields and the text on dark and on sapphire.
- **Azul Tinta Profundo** (azul-tinta): all body text, never pure black; the footer ground.
- **Tinta suave** (azul-tinta-suave): secondary text such as placeholders and helper lines (8.2:1 on the canvas).
- **Lámina** (lamina): the ground of the sky plate, lavender breathed onto the canvas.
- **Línea** (linea): hairlines, dividers, the header rule and the plate frame.
- **Línea marcada** (linea-marcada): input borders and pending-content dashes (3.8:1 on the canvas).
- **Línea lavanda** (linea-lavanda): dividers and inset frames inside lavender fields.
- **Selección** (seleccion): text selection highlight, with violet text.
- **Campo** (campo): the ground of text inputs, a touch lighter than the paper.

### Functional
- **Rojo error** (rojo-error): form errors only (input border and message, 7.4:1 on the canvas). Not a brand color; approved by the owner on 2026-12-04 as a functional token (`--color-error`).

### Named Rules
**The One Sapphire Rule.** Azul Zafiro marks what you can act on and nothing else. A decorative sapphire line or fill is a bug.

**The Footer-Only Dark Rule.** Azul Tinta is a ground only in the footer. Every other surface is paper, plate or lavender.

## Typography

**Display Font:** Cormorant Garamond (with Georgia)
**Body Font:** Plus Jakarta Sans Variable (with system-ui)

**Character:** A literary, calligraphic serif for titles and the lettering on the wheel, paired with a clear, open sans for reading and controls. The serif carries the poetry; the sans carries the explanation.

### Hierarchy
- **Display** (600, 44→52px, 1.08): the H1 of each page.
- **Headline** (600, 32→36px, 1.12): section titles (H2).
- **Title** (600, 26px, 1.15): card and subsection titles (H3).
- **Moment** (Cormorant italic 500, 19px, 1.3): the one-line "moment of life" under a session title.
- **Body** (400, 17→18px, 1.6): all reading text, measure at most 62ch.
- **Label** (500, 15px, 0.5px tracking): menu and buttons. Sentence case.
- **Subhead** (600, 22px, 1.15): a subhead inside a section, such as "Formación" (`--text-h4`).
- **Small** (400, 14px, 1.5): session facts, captions, helper text, the pending note.
- Plus Jakarta is loaded upright only: never set it in italic (the browser would fake the slant). Italic always means Cormorant.

### Named Rules
**The One Italic Word Rule.** Each title carries at most one italic word (Cormorant 500 italic), and it marks the emotional or astrological idea: *naciste*, *momento*, *cielo*, *lunación*.

**The No Shouting Rule.** No all-caps labels, no kickers or eyebrows above titles. A title speaks for itself.

## Layout

A centred column up to 75rem wide with fluid gutters (20→48px). Sections are separated by a fluid gap of 64→128px. The home hero is a two-column grid: copy on the left (max 34rem), the sky plate on the right (max 36rem); below 56rem it stacks, with the plate on the same left edge as the copy. On phones the copy comes first and the plate follows: a deliberate trade-off so the promise and the action are read in the first screen. Sessions sit in a three-column grid that becomes a single full-width column below 64rem, where each card turns horizontal. The about box is a two-column grid (portrait 0.8fr, text 1.2fr) that stacks below 56rem. The header collapses behind "Menú" below 56rem; the newsletter stacks below 56rem.

Section titles are a grid of the heading plus a 1px rule that fills the remaining width; under 30rem the rule is dropped and the title stands alone. Spacing uses a 4px base scale up to 128px; groups are tight inside, generous between.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth comes from tonal layering: paper canvas, then the faintly lavender plate or a lavender field, then a pale paper inset inside that field. Hairline frames (1px) mark where a plate begins.

### Named Rules
**The Flat Paper Rule.** Surfaces never lift. If something needs to stand apart, give it a field, a hairline or space, never a shadow.

## Shapes

Softly rounded, per the guide: 8px on controls (buttons, inputs, insets, the menu toggle), 12px on cards, plates and boxes. Lines are 1px hairlines; drawings use a 1.1px stroke with round caps. Circles and arcs come from the astrological material itself (the wheel, the session diagrams, the ringed planet), never as decoration.

## Components

### Buttons
Soft and close, with a 48px minimum height.
- **Shape:** gently rounded (8px).
- **Primary:** filled Azul Zafiro with Blanco Nube label, 12px × 24px padding. One per view: the main next step.
- **Hover / Focus:** background deepens toward ink over 200ms ease-out; focus shows a 2px sapphire outline offset 3px.
- **Quiet:** sapphire outline and label on a transparent ground; fills with sapphire on hover. Used for "Ver detalles y reservar" so cards don't compete with the primary action, and for the header's "Agendar lectura" on the home page, where the hero's "Ver las sesiones" is the one filled button. On every other page the header button is filled.
- **Disabled:** 55% opacity and a not-allowed cursor.

### Cards / Containers
- **Session card:** lavender field (12px), 16px padding with the text indented a further 8px. On top, the session diagram sits on a pale paper inset (8px corners, lavender hairline frame). Then title, italic moment line, summary and "Para quién" at reading size (the deciding fact), then duration and modality side by side in small type under a lavender hairline. The quiet button sits at the bottom. When the card is 34rem wide or more (one per row), it turns horizontal: a square diagram plate on the left, the text beside it.
- **About box:** lavender field holding a pale portrait inset (4:5, hairline frame) and the biography text.
- **Shadow Strategy:** none (see Elevation & Depth).

### Inputs / Fields
- **Style:** 48px tall, 8px corners, 1px border in Línea marcada, Campo ground.
- **Focus:** sapphire focus ring; hover turns the border violet.
- **Error:** the border and the helper line turn Rojo error, and the message names the expected format; it clears as soon as the address is valid.
- **Not yet available:** while no provider is connected, the field and button are disabled (dashed border) and the helper line says so before anyone types.

### Navigation
A header with a hairline bottom rule: the wordmark on the left, then four sentence-case links (Inicio, Sesiones, Blog, Preguntas; 15px, 500) and the "Agendar lectura" button. The current page carries a violet underline; hover shows a softer one. Below 56rem a bordered "Menú" toggle opens the list; it closes with Esc, a tap outside or tabbing away. Without JavaScript the list simply stays open. In the dark footer the focus ring turns Blanco Nube.

### Sky plate (signature component)
Today's sky wheel framed as a plate: a 1px Línea frame with 12px corners on the Lámina ground. The wheel has Spanish sign names set on the arc in Cormorant italic, 5° ticks, the Sun (circle and dot) and the phase-accurate Moon at their real longitudes, and a dashed chord joining the two bodies. Under it, a drawn key (Sol, Luna) and a caption that names today's signs and phase and the next lunation; the link to the lunation notes appears once the newsletter is connected. The build-time caption names its own date ("Cielo del…") and the browser replaces it with today's. On load the rings draw in once, then the bodies settle; with reduced motion it shows the final state.

### Pending content
Placeholder content is marked with a faint lavender wash and a dotted Línea marcada underline (`.pending`, so it never reads as a link), or with a dashed-border note (`PendingNote`), so it can be found and replaced before launch.

## Do's and Don'ts

### Do:
- **Do** use the semantic tokens from `src/styles/tokens.css`; never raw hex in components.
- **Do** draw new illustrations as hairline violet SVG (1.1px stroke, round caps), set on paper or a pale inset.
- **Do** rule section titles out to the margin with one 1px Línea hairline on the home page (the shared `.rule-head` pattern).
- **Do** keep lavender fields flat, with 12px corners and pale insets for figures.
- **Do** respect `prefers-reduced-motion`: show the final state.

### Don't:
- **Don't** add shadows, gradients or glass effects.
- **Don't** use black or dark space backgrounds anywhere except the footer.
- **Don't** add another self-running animation or scroll reveal; the sky wheel is the only one.
- **Don't** use Unicode zodiac glyphs or emoji as icons; signs are set as words.
- **Don't** put a kicker, eyebrow or all-caps label above a title, or number sections that aren't a real sequence.
- **Don't** use sapphire for anything that is not an action.
