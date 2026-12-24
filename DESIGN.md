# vmattraa.me: Design System

Personal site for Vansh Mattraa. Dark **Neo-City neon** base with restrained
**Y2K/OG** accents. Hand-built, dependency-free: system fonts, vanilla JS, no
frameworks, no build server. One signature element: a live Mandelbrot set.

## Taste direction (one, named)

**Neo-City terminal noir.** Deep blue-black grounds, electric neon accents that
actually glow, monospace display type with wide tracking, chrome/metallic Y2K
details used *sparingly* (2–3 elements max, so it reads intentional, not costume).
Vibe: a late-night control panel for someone who builds things because they're fun.

## Anti-slop contract (reject these on sight)

- No framework blue, no glassmorphism-everywhere, no default-Typeface flatness.
- No uniform drop shadow on every card; hierarchy comes from neon accent + spacing.
- No generic eyebrow/title/description card stacking.
- No bounce easing. Motion is smooth, purposeful, and reduced-motion aware.
- Body text never under 16px. No cramped 12px gray filler paragraphs.
- Neon is an accent *on dark*, never neon-on-neon soup. One hero effect per view.

## Palette (tokens)

| Token        | Hex       | Use                                  |
|--------------|-----------|--------------------------------------|
| `--bg`       | `#0a0e17` | page ground (deep blue-black)        |
| `--bg-2`     | `#0e1420` | gradient partner                     |
| `--surface`  | `#121a29` | cards / panels                       |
| `--surface-2`| `#182234` | raised / hover                       |
| `--border`   | `#232f45` | hairline borders                     |
| `--text`     | `#e7ebf3` | primary text (off-white)             |
| `--muted`    | `#8a93a6` | secondary text                       |
| `--cyan`     | `#00e5ff` | primary neon                         |
| `--magenta`  | `#ff2e88` | secondary neon                       |
| `--violet`   | `#a855f7` | tertiary neon                        |
| `--lime`     | `#c6ff4e` | sparse highlight (use rarely)        |

Glow: `text-shadow: 0 0 8px <c>66` · `box-shadow: 0 0 14px <c>40`.

## Type

- **Display** (headings, nav, hero, labels): monospace stack
  `"JetBrains Mono","SFMono-Regular","SF Mono",Menlo,Consolas,"Liberation Mono",monospace`.
  Headings UPPERCASE, letter-spacing `.08–.14em`.
- **Body**: `system-ui,-apple-system,"Segoe UI",Roboto,sans-serif`, 16–18px, line-height 1.65.
- **Scale**: 12 label · 14 meta · 16 body · 20 · 28 · 40 · 64 (hero, via `clamp`).

## Spacing

4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96. Section rhythm ~96px vertical.

## Signature: Mandelbrot

Live `<canvas>` in the hero rendering a seahorse-valley region, neon-mapped
iteration colors, slow drift. Static frame under `prefers-reduced-motion`.
This is the "cool math" centerpiece: it must paint on first load.

## Components

- **Nav**: sticky; monospace uppercase links; neon underline on hover/focus.
- **Hero**: full-viewport; Mandelbrot canvas behind; name + tagline + CTA.
- **Section**: `// label` monospace header + lede + content.
- **Card**: surface bg, hairline border, neon left-accent on hover (not shadowed everywhere).
- **Influence chip**: name + one line; cyan/magenta/violet accent rotates.
- **Media tracker**: "now reading" bar (Defiance of the Fall · book 14 → 15 next).
- **CTA / button**: neon outline, fills + glows on hover/focus.

## Motion

- Transitions 150–250ms ease-out. Neon glow pulse on interactive hover.
- Mandelbrot drifts slowly, or holds a static frame under reduced-motion.
- Global `prefers-reduced-motion: reduce` disables drift + pulses.

## Responsive

- Breakpoints: 375 (mobile) · 768 (tablet) · 1280 (desktop).
- Nav stays a compact row; hero text scales via `clamp`; cards 1 → 2 → 3 columns.

## Build (hybrid stack)

Hand-built HTML/CSS/JS shell + lightweight content pipeline (`build.py` renders
`content/*.md` + front-matter to static HTML). Generated HTML is committed and
served via GitHub Pages (legacy, no build server). *Pipeline lands next iteration;
this first pass is the hand-built shell.*