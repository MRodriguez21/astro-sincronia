# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router, TypeScript, CSS Modules), deployed on Vercel. Every route is prerendered today; server features (payments, client login, API routes) can be added later. The owner first chose Astro and switched to Next.js on 2026-12-04. Booking calendar and newsletter provider are undecided: components must accept either Calendly or Cal.com, and any email provider, through configuration.

## Users

Spanish-speaking adults across Latin America (neutral Spanish, "tú") who are curious about astrology as a tool for self-knowledge, often arriving during a moment of change: a breakup, a career turn, a birthday year, a relationship question. They read on their phone, often at night, and decide slowly. They are wary of fortune-telling and want depth, not predictions.

## Product Purpose

The website of an independent astrologer who reads natal charts through a psychological and evolutionary lens. It explains in seconds what a session offers, lets visitors book an online reading without back-and-forth messages, and builds trust through an editorial blog (transits, full moons, archetypes) that also brings search traffic.

Success: a visitor understands the offer, picks the right session, and books it; returning readers subscribe to the lunation notes.

## Positioning

Astrology as introspection, not prediction. "Claridad astral": calm, legible, psychologically grounded readings, in contrast to the dark, mystical, cosmic-black aesthetic common in the category.

## Operating Context

- Sessions are online (video call), recorded and delivered afterwards.
- Before a session the client provides birth date, exact time and place of birth.
- Booking happens through an embedded scheduler; the visitor's time zone varies across Latin America.
- The blog ("Bitácora Astral") publishes around lunations and important transits.

## Capabilities and Constraints

- Three sessions at launch (maximum four): Carta Astral Natal (base session), Revolución Solar y Tránsitos (annual cycles, moments of change), Sinastría / Carta de pareja.
- Each session states duration, modality (online), who it is for, and a "Ver detalles y reservar" action.
- Pages: Inicio, Sesiones (with step-by-step process and booking), Blog / Bitácora Astral, Contacto / Preguntas frecuentes, privacy policy and an ethical consultation notice.
- Undecided: prices, session durations, scheduler provider, newsletter provider, domain.

## Brand Commitments

Binding, from "Guía de Identidad Visual: AstroSincronía" (owner-supplied):

- Name: AstroSincronía. Wordmark: "Astr" + a ringed-planet glyph in place of the "o" + "Sincronía" in italic, fine lines, violet #330072.
- Palette: Blanco Nube Cálido #F6F5F2 (canvas, ~80%), Azul Tinta Profundo #13294B (all body text; never pure black), Violeta Evolutivo #330072 (H1/H2, logo, key icons), Lavanda Niebla #E8E1F4 (testimonials, astrological quotes, service cards), Azul Zafiro Medio #2C5282 (primary buttons, with #F6F5F2 text).
- Type: Cormorant Garamond for titles and logo (H1 SemiBold 44–52px, H2 SemiBold 32–36px, violet; italic for emotional or astrological words inside a title). Plus Jakarta Sans for body (400, 17–18px, line-height 1.6, ink blue) and for menu/buttons (500, 15px, 0.5px letter-spacing).
- Imagery: fine line art in #330072, luminous natural-light photography, soft textures (paper, clear sky). No black space backgrounds.
- Shapes: softly rounded corners (8px or 12px) on cards and buttons.
- Generous white space around text blocks.
- Footer is the only dark area: #13294B background, #F6F5F2 text.
- Voice: poetic in headlines, clear and plain in explanations; "sin misticismo confuso".

## Evidence on Hand

- Brand guide PDF (owner-supplied, not in repo) and its logo reference image.
- No real biography, credentials, photo, prices, testimonials or articles yet. All such content is placeholder and marked `[PENDIENTE]`; future work must not invent credentials, testimonials, client counts or prices.

## Product Principles

1. Clarity before mystique: every page should say plainly what happens, how long, and for whom.
2. Calm is a feature: the visitor often arrives unsettled; the experience should lower the pulse, never rush or pressure.
3. Psychological depth earns trust: show the method and the thinking (blog, process), not promises.
4. Booking without friction: from any session to a confirmed slot in as few steps as possible.

## Accessibility & Inclusion

WCAG 2.2 AA. Long-form reading on mobile at night: comfortable text size, strong contrast on the light canvas, respected reduced-motion preference.
