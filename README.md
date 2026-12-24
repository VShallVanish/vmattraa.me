# vmattraa.me

Personal site for **Vansh Mattraa**: ideas, influences, media, and papers.
Dark Neo-City neon, hand-built, no frameworks.

## Stack

Hybrid, dependency-light:

- Hand-built HTML/CSS/JS shell (`index.html`, `assets/`).
- Live Mandelbrot hero (`assets/js/mandelbrot.js`): renders one neon frame on
  load; ambient drift is a CSS transform, static under `prefers-reduced-motion`.
- Content pipeline (`build.py` + `content/*.md`) lands in the next iteration;
  this first pass is the hand-built shell.
- Served by GitHub Pages (legacy, no build server). Generated HTML is committed.

## Design

See `DESIGN.md` for the token contract: palette, type, spacing, components,
motion, and the anti-slop rules this site holds itself to.

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Domain

`vmattraa.me` (see `CNAME`). Portfolio lives at
[vshallvanish.github.io](https://vshallvanish.github.io).