# GHIcons Icon Specification

What makes a valid GHIcon. This describes the canonical SVG, not any framework's API; integrations must not redefine it.

> **Status:** `v1`, stable from GHIcons 1.0.0. The [validation](#validation) rules are enforced in CI, and the [registry schema](#the-icon-registry) is covered by the [stability rules](API.md#stability).

## Core rules

1. **The SVG is canonical.** Every icon lives at `svg/<category>/<IconName>.svg`. Components, the registry and published assets are derived from it and never edited by hand.
2. **No framework assumptions.** Platform-specific behaviour belongs in the integration.
3. **24 × 24 canvas**, `viewBox="0 0 24 24"`.
4. **Monochrome**, using `currentColor`.

## SVG requirements

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
  <path d="…" />
</svg>
```

- Valid SVG with a single `<svg>` root
- `viewBox` exactly `0 0 24 24`
- `width`/`height` of `24` (only a hint, since integrations set their own)
- Vector geometry only

Strip editor metadata, redundant groups and empty elements where you can; the pipeline also optimises with SVGO.

The exact viewBox matters because the generated components assume `0 0 24 24`. An icon drawn on any other canvas gets clipped without any warning. That's why `GhanaCedisIcon` rendered blank in every `0.0.x` release.

## Colour

Filled geometry uses `fill="currentColor"`; stroked geometry uses `fill="none" stroke="currentColor"`. No other colour value is allowed anywhere: not on the root, on paths, or in a `<style>`.

This lets the icon inherit colour like text in every integration. A hardcoded colour breaks that: a white fill is hidden in React (the generator replaces the root tag) but renders white-on-white as a raw SVG.

Symbols with several colours in real life (the flag, the coat of arms, Kente) are single-colour silhouettes for now, following `GhanaFlag`. Please don't add colours before [colour support](#future-extensions) exists.

## Geometry

- Use the canvas, with roughly 1–2px of margin. Validation fails a drawing closer than 0.5px to any edge, measured along the curves themselves (stroke included), not their control points.
- Avoid hairlines that vanish at 16px.
- Prefer fills; where strokes are needed, `1.5` or `2` reads well.

See the [SVG Style Guide](wiki/SVG-Style-Guide.md).

## File naming

An icon's **name** is UpperCamelCase. It is the filename and the component name, and every other identifier is derived from it:

```text
svg/adinkra/GyeNyame.svg
  → import { GyeNyame } from "@ghicons/react"     name   UpperCamelCase
  → slug "gye-nyame"                               slug   kebab-case
  → title "Gye Nyame"                              title  sentence case
  → ghicons/svg/GyeNyame.svg                      published file, flat
```

**Everywhere a person reads the name** (the website, docs, Storybook, accessible names) use the **title**, in sentence case. It is derived from the name: the first word keeps its capital, later words are lower-cased, and acronyms stay upper case (`UACNkanea` → "UAC nkanea"). Derivation can't know proper nouns, so an icon's metadata may override the title, changing capitalisation and spacing but never spelling (`GyeNyame` → "Gye Nyame", since Nyame is God).

Use the symbol's recognised name; keep it descriptive and free of abbreviations.

### Shape variants

When a symbol has more than one traditional form, as Sankofa does (the bird and the heart), the forms are **numbered**. The first keeps the plain name; later forms are numbered from 2, consecutively:

```text
Sankofa      the bird      title "Sankofa"
Sankofa2     the heart     title "Sankofa 2"
Sankofa3     a third form  (only once Sankofa2 exists)
```

Adding a form never renames an existing icon. `Sankofa1`, `Sankofa02`, a gap (`Sankofa3` without `Sankofa2`) and a number without its plain form are all rejected.

### Reserved suffixes

Style variants (filled/outline/weight/duotone) will be named with a suffix, so no name may end in one of: `Outline`, `Outlined`, `Filled`, `Solid`, `Duotone`, `Thin`, `Light`, `Regular`, `Bold`. An `Icon` suffix (`GhanaCedisIcon`) is also rejected; every entry is an icon.

The rules live in `tools/naming.mjs`.

Renaming a published icon is a **breaking change**.

## Categories

A category is a directory under `svg/` (`adinkra`, `general`, `national`). Its name flows into the registry and the website, but not into published paths: published files are flat (`ghicons/svg/GyeNyame.svg`), so moving an icon between categories never moves its file or breaks an import. A new directory is picked up automatically.

## The icon registry

`registry.json` is generated and ships in the `ghicons` package:

```json
{
  "version": "1.0.0",
  "count": 106,
  "categories": ["adinkra", "general", "national"],
  "icons": [
    {
      "name": "GyeNyame",
      "title": "Gye Nyame",
      "slug": "gye-nyame",
      "category": "adinkra",
      "viewBox": "0 0 24 24",
      "file": "svg/GyeNyame.svg",
      "meaning": "Except God: the omnipotence and supremacy of God in all affairs",
      "keywords": ["god", "supremacy", "omnipotence", "faith"],
      "references": [
        { "title": "The Adinkra Dictionary", "author": "W. Bruce Willis", "year": 1998 },
        { "publisher": "adinkrasymbols.org", "url": "https://www.adinkrasymbols.org/symbols/gye-nyame/" }
      ]
    }
  ]
}
```

| Field | Source | Required |
|---|---|---|
| `name` | Filename | ✅ |
| `title` | `name` in sentence case, or the authored override | ✅ |
| `slug` | `name` in kebab-case | ✅ |
| `category` | Directory | ✅ |
| `viewBox` | The SVG | ✅ |
| `file` | Path in the package, flat: `svg/<Name>.svg` | ✅ |
| `meaning`, `note`, `keywords`, `aliases` | Authored | Optional |
| `references` | Authored | With `meaning` or `note` |

The registry describes icons; it never holds a copy of the artwork.

The contract is published as a JSON Schema, [`ghicons/registry.schema.json`](../packages/core/registry.schema.json), and every release is checked against it. Fields may be added in a minor release; none is removed or changes meaning without a major one.

### Authoring metadata

Authored fields live in `metadata/`, one JSON file per icon mirroring its SVG path (`metadata/adinkra/GyeNyame.json`). Don't edit the generated registry; it's rebuilt on every run.

```json
{
  "meaning": "Except God: the omnipotence and supremacy of God in all affairs",
  "note": "Regional readings differ in emphasis; see the references.",
  "keywords": ["god", "supremacy", "omnipotence", "faith"],
  "references": [
    { "title": "The Adinkra Dictionary", "author": "W. Bruce Willis", "year": 1998 }
  ]
}
```

| Field | Rule |
|---|---|
| `title` | Only to override the derived title, e.g. for a proper noun. ≤ 80 characters; may change capitalisation and spacing, not letters |
| `meaning` | One line, ≤ 240 characters |
| `note` | ≤ 1200 characters: origin, variations, contested readings |
| `keywords` | ≤ 24 entries, each ≤ 32 chars; lowercase letters, digits, spaces, hyphens |
| `aliases` | Other names for the symbol, such as other spellings (`Nokware`: "Nokore"). Never the icon's own name respaced or recased (`GyeNyame`: not "Gye Nyame"), which search already matches |
| `references` | Objects with `title`, `author`, `publisher`, `year`, `url`, each optional but every reference needs a `title` or a `url`. Text ≤ 200 characters, `url` http(s). **Required with `meaning` or `note`** |

Validation fails on:

- a derived field (`name`, `slug`, `category`, `viewBox`, `file`)
- an unknown field
- a `meaning` or `note` without `references`
- a metadata file with no matching icon
- an empty file

Wikipedia as the only source is flagged. Contested meanings must be described as contested. See [Cultural Guidelines](wiki/Cultural-Guidelines.md).

```bash
node tools/validate.mjs metadata/adinkra/GyeNyame.json
```

## Accessibility

Source SVGs must not hardcode `aria-hidden`, `role` or `<title>`. Integrations must let consumers supply an accessible name or hide the icon.

## SVG safety

Icons are inlined into host pages, so these are prohibited:

- `<script>` elements
- `@import` in `<style>`
- `<image>` elements, `data:` URIs, base64 payloads
- Remote references in `href`, `fill` or `stroke`

## Optimisation

The pipeline runs SVGO. Optimisation must never change how an icon looks; a visual diff is a pipeline bug.

## Validation

`pnpm run validate` runs locally and in CI, and it checks the whole collection every time. When only changed files were checked, 103 icons ended up with `fill='#fff'` without anyone noticing.

| Check | Requirement |
|---|---|
| Parseable | Valid XML, single `<svg>` root |
| `viewBox` | Exactly `0 0 24 24` |
| Margin | The drawing stays at least 0.5px inside every edge |
| Colour | Only `currentColor` or `none` |
| Raster / base64 | None |
| Scripts / imports | None, and no remote references |
| Filename | UpperCamelCase; variants numbered from 2, consecutively, with the plain form present; no reserved or `Icon` suffix |

## Adding or modifying an icon

1. Add or edit the SVG in `svg/<category>/`.
2. `pnpm run validate`, then `pnpm run generate`.
3. Check it: proportions, colour inheritance, legible at 16px, not clipped, consistent with neighbours.
4. Update `metadata/` if the documented information changed.

Never edit generated components or keep per-framework copies of an SVG.

## Known exceptions

None. Every icon meets this spec. If an exception is ever needed, it goes in `tools/validate.mjs`, where it produces a warning instead of a failure. New violations still fail.

Fixed in `0.1.0`: `GhanaCedisIcon` (off-canvas, rendered blank) became `GhanaCedi`; 103 hardcoded `fill='#fff'` became `currentColor`; `Sankofa1` became `SankofaHeart`.

In `0.3.0`: `SankofaHeart` became `Sankofa2` under the shape-variant rule.

In `0.4.0`: 14 icons were renamed to the spelling their references use (`AkomaNtoso` → `AkomaNtoaso`, `Osramnensoromma` → `OsramNeNsoromma`, …); see [MIGRATION_v4.md](MIGRATION_v4.md). `GhanaFlag` was drawn edge to edge; it now spans x 1–23, the same 3:2 flag scaled by 11/12.

## Versioning

| Change | Version |
|---|---|
| Fixing an icon's geometry | Patch |
| Adding icons or a category | Minor |
| Renaming or removing an icon | Major |
| Changing a stable API or icon contract | Major |
| Tightening a rule existing icons fail | Major (or fix the icons first) |

Full policy: [Release Process](wiki/Release-Process.md).

## Future extensions

- **Colour and duotone:** opt-in, with a declared palette and a registry flag
- **Style variants:** filled, outline, weights and duotone, named with the [reserved suffixes](#reserved-suffixes)
- **16px-optimised set**, if needed
- **Structured provenance** and **localised names** in Ghanaian languages
