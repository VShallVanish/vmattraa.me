# DESIGN.md : vmattraa.me

## Overview

One primary direction, named per the taste contract: **bold / expressive**,
executed as a *field atlas of the infinite Mandelbrot coastline*. The site is
an explorer's survey of an unbounded, self-similar world: ideas, influences,
media, and papers are four regions you reach by diving into the fractal. The
Mandelbrot is not decoration; it is the map, and the zoom is the travel.

Palette concept: **bioluminescence in a deep sea**. The set interior is the
dark landmass ("abyss"), the escaping exterior is water that lights up as it approaches the coast. At
atlas scale the whole sea glows cool seafoam, and the warm gold emerges when
you dive down to the coastline itself, so exploring is rewarded with warmth. Cool seafoam
and warm ember are the two accents; neither is neon, neither is a single acid
on black.

This is a statement surface, not an operational tool, so the bold/expressive
direction is the right home. Everything else stays disciplined and quiet so the
fractal and the type lead.

## Anti-slop rules (reject on sight)

Carried from the taste contract, made checkable against a screenshot:

- No near-black ground with one bright acid accent. Ground is deep *petrol*
  (a hue, not a void); accents are two (seafoam + ember), layered.
- No cream + serif + terracotta house style. The serif here is Fraunces,
  quirky and wonky, on a dark sea ground, not a cream editorial page.
- No uniform 3/4-card rows. Region entries are an editorial ledger, not
  identical rounded cards with matching shadows.
- No template chrome: no letter-spaced ALL-CAPS eyebrows, no middle-dot meta
  strings, no `//` kickers, no `→` on buttons, no monospace-as-decoration.
- No glassmorphism, no cyan-to-purple gradients, no framework blue.
- Hierarchy is carried by an oversized display face doing one job loudly;
  body and labels stay quiet.
- Motion is one orchestrated moment (the dive) plus small, purposeful hover
  states. Nothing bounces for decoration. `prefers-reduced-motion` disables
  the dive and the ambient drift.

## Colors (tokens)

Deep-sea grounds, cool-to-warm accents. Every layer has a name.

| token         | hex       | role                                         |
|---------------|-----------|----------------------------------------------|
| `--abyss`     | `#040d14` | set interior, deepest ground, page footer    |
| `--sea-900`   | `#07161f` | page ground                                  |
| `--sea-800`   | `#0a1f2b` | raised surface, nav bar, page header band    |
| `--sea-700`   | `#0f2c3d` | hover surface, ledger row hover              |
| `--sea-600`   | `#17415a` | hairline borders, dividers                   |
| `--foam`      | `#e2ece7` | primary text (soft ivory-seafoam)            |
| `--foam-dim`  | `#9cb3b6` | secondary text                               |
| `--foam-faint`| `#5e747c` | annotations, coordinates, tertiary           |
| `--glow`      | `#3ad9c5` | luminous seafoam accent (the bioluminescence)|
| `--glow-deep` | `#1c9c8d` | dimmed seafoam, links, focus ring            |
| `--ember`     | `#e9b455` | warm gold accent (the coastline, lantern)    |
| `--ember-soft`| `#f2cd7e` | gold highlight, hover on primary actions     |

Contrast note: `--foam` on `--sea-900` passes AA comfortably. `--ember` on
`--sea-900` passes for large text; use it for accents and headings, not long
body runs. `--glow` on `--sea-900` passes for large text and UI.

## Typography

- **Display / signature:** `"Fraunces"`, with its soft, wonky old-style
  character. Used oversized for the name, region titles, and the one loud
  statement per page. Fallback `Georgia, "Times New Roman", serif`.
- **Body / UI:** `"Figtree"`, a clean warm humanist sans. Carries reading
  copy, labels, and controls. Fallback `system-ui, -apple-system, sans-serif`.
- **Instrument readouts:** a system monospace stack, reserved *only* for true
  coordinate / zoom-depth readouts (part of the survey-instrument conceit).
  Never used as decorative small-caps labels.

Scale: display runs 40-96px fluid; body 16-18px; a strict step between sizes
so hierarchy reads at a glance. One weight does one job.

## Geometry

- Radius: `--r: 4px` (small, instrument-like). Not zero (avoids the
  broadsheet tell), not pill-soft.
- Spacing: 8px base scale (`--s1` 8, `--s2` 16, `--s3` 24, `--s4` 32, `--s6` 48,
  `--s8` 64, `--s12` 96).
- Borders: 1px `--sea-600` hairlines for dividers, used sparingly; 2px for a
  deliberate emphasis edge.
- The Mandelbrot canvas is full-bleed on the hub; region pages carry a small
  rendered "specimen" of the region they were reached from.

## Motion

- **The dive:** the one orchestrated moment. Camera glides from the current
  view into a region over ~2.2s on an ease-in-out curve, then the page
  transition fires. Skippable by click. Disabled under reduced motion.
- Ambient: the hero breathes with a very slow transform drift (disabled under
  reduced motion). Static frame otherwise.
- Hover / focus: 150-220ms color and translate shifts. No bounce easing.

## Content voice

Wonderstruck, personal, plain. The coastline conceit carries the quirk:
"the coastline has no end, and neither does this." No corporate filler, no
lorem, no invented stats. The regions keep Vansh's real entries.