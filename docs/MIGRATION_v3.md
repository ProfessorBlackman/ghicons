# Migration v3 — `0.2.x` → `0.3.0`

## `SankofaHeart` is now `Sankofa2`

Different traditional forms of one symbol are now numbered: the first form keeps the plain name, and later forms are numbered from 2. `Sankofa` (the bird) is unchanged; the heart form is renamed.

| Before | After |
|---|---|
| `SankofaHeart` | `Sankofa2` |
| slug `sankofa-heart` | slug `sankofa-2` |
| `ghicons/svg/adinkra/SankofaHeart.svg` | `ghicons/svg/Sankofa2.svg` |

```diff
- import { SankofaHeart } from '@ghicons/react';
+ import { Sankofa2 } from '@ghicons/react';
```

```diff
- getIcon('sankofa-heart');
+ getIcon('sankofa-2');
```

Search still finds it as "Sankofa Heart", which stays an alias.

## SVG files are flat (`ghicons`)

Published SVGs no longer sit in category folders. The category is still in the registry (`icon.category`); it is just not part of the path, so moving an icon between categories never moves its file.

| Before | After |
|---|---|
| `ghicons/svg/adinkra/GyeNyame.svg` | `ghicons/svg/GyeNyame.svg` |
| registry `file: "svg/adinkra/GyeNyame.svg"` | `file: "svg/GyeNyame.svg"` |

```diff
- <img src="node_modules/ghicons/svg/adinkra/GyeNyame.svg" alt="Gye Nyame">
+ <img src="node_modules/ghicons/svg/GyeNyame.svg" alt="Gye Nyame">
```

If you build paths yourself, use the registry's `file` rather than joining the category in. A copy step that globbed `svg/**/*.svg` keeps working.

## Icons are decorative by default (`@ghicons/react`)

An icon without an accessible name now renders with `aria-hidden="true"`, so screen readers skip it. Name an icon to make it meaningful:

```tsx
<GyeNyame title="Gye Nyame" />        {/* <title>, role="img" */}
<GyeNyame aria-label="Gye Nyame" />   {/* role="img" */}
```

If you relied on screen readers announcing an unnamed icon, add a `title` or `aria-label`. Explicit `role` and `aria-*` props still win.

## React API (`@ghicons/react`)

**Refs reach the `<svg>`.** Every icon now uses `forwardRef`, and has a `displayName`:

```tsx
const ref = useRef<SVGSVGElement>(null);
<GyeNyame ref={ref} />
```

**`color` sets CSS `color`, not `fill`.** The svg always has `fill="currentColor"`, and `color` becomes `style.color`. It looks the same, but:

- Without `color`, nothing is set, so a stylesheet can colour the icon: `.icon { color: gold }`.
- With both, `color` wins over `style.color`.
- To set `fill` directly, pass `fill`; it still wins.

**`size` strings.** A number, or a string of digits, is pixels; any other string is now used exactly as given. `"var(--icon-size)"` and `"calc(1em + 2px)"` work, where they used to get `px` appended.

**`IconComponent`** is now `React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>>`. If you typed a map of icons as `React.FC<IconProps>`, switch to `IconComponent` or `React.ComponentType<IconProps>`.

**`viewBox` is no longer documented as a prop.** Every icon is drawn on `0 0 24 24`; passing `viewBox` still works, as for any SVG attribute, but crops or pads the artwork.

## New registry field: `title`

Every registry entry has a `title`: the icon's display name in sentence case ("Gye Nyame", "Akoma ntoso", "Sankofa 2"). Use it wherever a person reads the name; `name` stays the identifier for code.

```diff
- const label = icon.meaning ?? icon.name;
+ const label = icon.meaning ?? icon.title;
```

## `references` are objects

Each reference is now an object instead of a string, so you can render a citation or a link without parsing prose. Every reference has a `title`, a `url` or both; `author`, `publisher` and `year` are optional.

```diff
- "references": ["Willis, W. Bruce. The Adinkra Dictionary: A Visual Primer on the Language of Adinkra (1998)", "https://www.adinkrasymbols.org/symbols/aya/"]
+ "references": [
+   { "title": "The Adinkra Dictionary: A Visual Primer on the Language of Adinkra", "author": "W. Bruce Willis", "year": 1998 },
+   { "publisher": "adinkrasymbols.org", "url": "https://www.adinkrasymbols.org/symbols/aya/" }
+ ]
```

TypeScript users get the new `Reference` type from `ghicons`. The registry's contract is published as a JSON Schema at `ghicons/registry.schema.json`.

## Contributors

- `references` in metadata are objects too; a plain string fails validation.
- A metadata file may set `title` to override the derived one, for proper nouns. It may change capitalisation and spacing, not spelling.
- Numbered names must start at 2, have no gaps, and have a plain form. Names may not end in a suffix reserved for style variants (`Outline`, `Filled`, `Duotone`, …). See [ICON-SPEC.md](ICON-SPEC.md#file-naming).
