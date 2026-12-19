# SVG Style Guide

This page is the practical side of drawing and preparing an icon. The rules themselves are in the [icon specification](../blob/dev/docs/ICON-SPEC.md), and that's what the validator checks.

## Starting point

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path d="..." />
</svg>
```

## Colour

Don't hardcode any colour, including `#000`, `black`, `white` or Ghana gold. Use `currentColor` so whoever uses the icon can set the colour. A hardcoded fill can hide in React but shows up in the raw SVG. That's how 103 of the first 106 icons once shipped with `fill='#fff'`.

Symbols that have several colours in real life (the flag, the coat of arms, Kente) are drawn as single-colour silhouettes for now. Use `GhanaFlag` as the example to follow.

## Fill vs stroke

Use fills where you can. If a symbol needs strokes, use `stroke="currentColor" fill="none"` with a `stroke-width` of `1.5` or `2`.

## Canvas

Fill the 24×24 canvas, leaving 1 to 2px of margin. Anything right at the edge can get clipped, and a symbol with lots of empty space around it looks smaller than the icons next to it. The validator rejects anything closer than 0.5px to an edge.

## Level of detail

Being recognisable matters more than being an exact copy. Simplify details that turn to noise at small sizes, use the simplified form people already know if there is one, and look at the icon at 24px and 48px before you submit it.

## Clean paths

Before you submit, remove:

- editor metadata (`<metadata>`, `sodipodi:*`, `inkscape:*`, `<desc>`)
- unnecessary `<g>` groups and wrapper transforms (apply them to the path)
- empty elements

Also merge paths that make up a single shape.

```svg
<!-- Before -->
<svg xmlns:inkscape="...">
  <metadata>...</metadata>
  <g transform="translate(0,-1028.3)"><g transform="scale(0.5)"><path fill="#000000" d="M..." /></g></g>
</svg>

<!-- After -->
<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path d="M..." />
</svg>
```

## Not allowed

No `<image>` elements, base64 data, external URLs, `<script>` or `@import`. If you started from a raster image, trace it as vector paths.

## Naming

Name the file after the symbol, in UpperCamelCase: `GyeNyame.svg`, without an `Icon` suffix. If a symbol has a second traditional form, number it from 2, so `Sankofa2.svg` sits next to `Sankofa.svg` (there's no `Sankofa1.svg`). Don't end a name with a word reserved for style variants, like `Outline`, `Filled` or `Duotone`. Put the file in `svg/adinkra/`, `svg/general/` or `svg/national/`.

The file name becomes the icon's name everywhere, including the React component, so changing it later is a breaking change. It's worth getting right the first time.

Run `pnpm run validate` before you push. It runs the same checks as CI.

## Tools

- [Inkscape](https://inkscape.org): a free vector editor, good for tracing and cleaning up
- [Vectorizer.ai](https://vectorizer.ai): turns a raster image into an SVG
- [SVGOMG](https://jakearchibald.github.io/svgomg/): an SVG optimiser that runs in the browser
- [SVG Viewer](https://www.svgviewer.dev): preview an SVG and inspect its code

If you're not sure about something, post your SVG in [Discussions](../discussions) or open a draft pull request and I'll take a look.
