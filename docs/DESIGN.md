# Design system

This document records the currently agreed visual direction. It is a guide, not a reason to force every visual effect into every screen.

## Art direction

**SIGNAL × SYSTEM**

Combine a warm, personal atmosphere with a restrained technical interface language.

References and qualities:
- Minimalism inspired by Nothing interfaces.
- Carefully limited liquid-glass details.
- Editorial composition and generous negative space.
- A subtle system / signal aesthetic.
- Red as a deliberate accent, not a dominant background color.

The result should feel calm, tactile, and cinematic — not like a sci-fi control panel.

## Color

- Use a neutral base for both light and dark appearances.
- Use red as the primary accent for selected highlights, indicators, and important actions.
- Keep text contrast high.
- Avoid introducing many competing accent colors.
- Do not hardcode unrelated color values throughout components; use shared CSS variables or tokens.

Exact color values may be refined during implementation. Do not treat illustrative values as final brand specifications.

## Typography

- **Geist Sans:** primary interface and general text.
- **Pixel / matrix-style typography:** small labels, metadata, counters, or selected decorative details.
- **NDOT 55 57:** a liked visual reference.
- **NType 82:** a liked reference whose suitable alternative may be explored.

Rules:
- Keep body text readable at normal viewing distances.
- Pixel fonts are for accents, not long paragraphs.
- Maintain a clear hierarchy between title, supporting text, labels, and metadata.
- Avoid using too many typefaces in one scene.

## Layout

- Prefer full-screen compositions.
- Give each scene one dominant focal point.
- Use negative space intentionally.
- Keep controls visually quiet and easy to find.
- Align elements consistently across scenes.
- Adapt composition for narrow screens rather than merely shrinking desktop layouts.

## Motion

- Use Framer Motion for scene transitions and interface animation.
- Favor smooth, deliberate camera-like transitions.
- Avoid excessive bounce, overshoot, constant motion, or long blocking animations.
- Keep transitions short enough that navigation remains responsive.
- Respect `prefers-reduced-motion`; provide a reduced-motion experience.

## Glass and effects

- Liquid-glass styling may be used for a small number of controls or surfaces.
- Keep blur and transparency subtle.
- Avoid layering many translucent panels.
- Avoid strong CRT distortion, ripple, scanline, or glow effects unless specifically requested for a particular element.
- Effects must not reduce readability or hurt performance.

## Icons and controls

- Use lucide-react icons consistently.
- Controls should have clear hover, focus, active, and disabled states.
- Music and theme controls should remain understandable without relying on icons alone.

## Quality bar

Every visual element should serve the story, hierarchy, navigation, or atmosphere. Remove effects and decoration that do not contribute.
