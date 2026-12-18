# API Reference

Every public export of `ghicons` and `@ghicons/react`, and what each version promises about them. For a guided introduction, see [Using GHIcons](DOCUMENTATION.md); for how icons are drawn and named, the [Icon Specification](ICON-SPEC.md).

Anything not listed here is internal and may change in any release.

## `ghicons`

The framework-free package: the SVG files, the registry, and a small JavaScript API over the registry. It has no dependencies.

### Entry points

| Import | What it is |
|---|---|
| `ghicons` | The JavaScript API below. ESM (`import`) and CommonJS (`require`), with TypeScript types |
| `ghicons/registry.json` | The registry as plain JSON, for tools that don't run JavaScript |
| `ghicons/registry.schema.json` | The registry's contract, as a JSON Schema (draft 2020-12) |
| `ghicons/svg/<Name>.svg` | One SVG per icon, e.g. `ghicons/svg/GyeNyame.svg` |

```js
import { icons, getIcon } from 'ghicons';
const { icons, getIcon } = require('ghicons');
import registry from 'ghicons/registry.json' with { type: 'json' }; // Node ESM needs the attribute
```

The JavaScript entry points inline the registry, so they work in a browser bundle as well as in Node.

### `registry`

```ts
const registry: Registry
```

The whole registry, identical to `ghicons/registry.json`.

### `icons`

```ts
const icons: Icon[]
```

Every icon, sorted by `name`. The same array as `registry.icons`.

### `categories`

```ts
const categories: string[]
```

Every category that has at least one icon, sorted: currently `adinkra`, `general`, `national`. The same array as `registry.categories`.

### `getIcon()`

```ts
function getIcon(slug: string): Icon | undefined
```

The icon with this `slug`, or `undefined`. It looks up slugs only: `getIcon('gye-nyame')` finds Gye Nyame, `getIcon('GyeNyame')` doesn't.

### `iconsByCategory()`

```ts
function iconsByCategory(category: string): Icon[]
```

The icons in a category, sorted by `name`; an empty array for an unknown category.

### `Registry`

| Field | Type | Description |
|---|---|---|
| `version` | `string` | The package version that produced it |
| `count` | `number` | Number of icons |
| `categories` | `string[]` | As [`categories`](#categories) |
| `icons` | `Icon[]` | As [`icons`](#icons) |

### `Icon`

| Field | Type | Always present | Description |
|---|---|:---:|---|
| `name` | `string` | ✅ | UpperCamelCase identifier: the React component and the SVG file name (`GyeNyame`) |
| `title` | `string` | ✅ | Display name in sentence case (`Gye Nyame`, `Sankofa 2`). Use it wherever a person reads the name |
| `slug` | `string` | ✅ | Kebab-case identifier for URLs and lookups (`gye-nyame`) |
| `category` | `string` | ✅ | One of [`categories`](#categories) |
| `viewBox` | `string` | ✅ | Always `0 0 24 24` |
| `file` | `string` | ✅ | Path to the SVG inside the package (`svg/GyeNyame.svg`) |
| `meaning` | `string` | | The documented meaning, one line |
| `note` | `string` | | Longer context: origin, variations, contested readings |
| `keywords` | `string[]` | | Lowercase search terms |
| `aliases` | `string[]` | | Other names and spellings of the symbol. Never the icon's own name |
| `references` | `Reference[]` | | Sources. Present whenever `meaning` or `note` is |

An optional field is left out, not set to `null` or an empty array.

### `Reference`

| Field | Type | Description |
|---|---|---|
| `title` | `string` | Title of the book, article or page |
| `author` | `string` | |
| `publisher` | `string` | The organisation or site that published it |
| `year` | `number` | Year of publication |
| `url` | `string` | An `http(s)` link |

Every field is optional, but each reference has a `title`, a `url`, or both.

### SVG files

Each file is a single optimised `<svg>` with `xmlns`, `viewBox="0 0 24 24"`, `width="24"`, `height="24"` and `fill="currentColor"`. It carries no `<title>`, `role` or `aria-*`: give it an accessible name where you use it (`alt` on an `<img>`, or `role="img"` and `aria-label` on inline SVG). An `<img>` can't inherit the text colour, so inline the SVG to colour it with CSS.

Files sit flat in `svg/`; the category is only in the registry. Build paths from `icon.file` rather than from the name.

## `@ghicons/react`

One React component per icon, for React 18 and 19. ESM and UMD builds with TypeScript types; `sideEffects: false`, so unused icons are tree-shaken away.

### Components

```tsx
import { GyeNyame } from '@ghicons/react';

<GyeNyame size={32} color="#b30000" title="Gye Nyame" />
```

Every icon in the registry is a named export with the same `name`. Each is an [`IconComponent`](#iconcomponent): it accepts [`IconProps`](#iconprops), forwards its `ref` to the `<svg>` element, and has a `displayName` equal to its name, so it reads correctly in React DevTools even after minification. Icons render the same in Client and Server Components, and need no CSS import.

### `IconProps`

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number \| string` | `24` | Width and height. A number, or a string of digits, is pixels (`24`, `"24"` → `24px`). Any other string is used as given: `"1.5rem"`, `"100%"`, `"var(--icon-size)"` |
| `color` | `string` | inherited | Any CSS colour. Sets the svg's CSS `color`, which the artwork follows through `currentColor`. It overrides `style.color`. Omit it to inherit the surrounding text colour |
| `title` | `string` | none | Accessible name, rendered as a `<title>` inside the svg. See [Accessibility](#accessibility) |
| `className` | `string` | none | CSS classes on the `<svg>` |
| `style` | `React.CSSProperties` | none | Inline styles on the `<svg>` |

Every other SVG attribute and event handler (`onClick`, `id`, `aria-*`, `data-*`, `role`, …) is passed to the `<svg>`. Anything you pass explicitly wins over the component's defaults.

### Accessibility

- **Decorative by default.** With no accessible name, the svg gets `aria-hidden="true"`, so screen readers skip it.
- **Named with `title`.** The svg gets `role="img"` and a `<title>`, and is labelled by that `<title>` through `aria-labelledby`. The title's `id` is `<id>-title` if you pass an `id`, otherwise a generated one.
- **Named with `aria-label` or `aria-labelledby`.** The svg gets `role="img"` and uses your label. If you pass both `title` and `aria-labelledby`, yours wins and the `<title>` is still rendered.
- Passing `role` or `aria-hidden` yourself overrides these defaults.

### `IconComponent`

```ts
type IconComponent = React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>>
```

The type of every icon. Use it to accept an icon as a prop:

```tsx
import type { IconComponent } from '@ghicons/react';

function Badge({ icon: Icon, label }: { icon: IconComponent; label: string }) {
  return <span><Icon size={16} /> {label}</span>;
}
```

### `IconMap`

```ts
interface IconMap { [name: string]: IconComponent }
```

A lookup of icons by name, for picking an icon at runtime. A namespace import has this shape, though it keeps every icon in the bundle:

```tsx
import * as Icons from '@ghicons/react';
import type { IconMap } from '@ghicons/react';

const Icon = (Icons as unknown as IconMap)[icon.name];
```

The package exports only the icons at runtime; `IconProps`, `IconComponent` and `IconMap` are types.

## Stability

Both packages share one version number and follow [Semantic Versioning](https://semver.org). From `1.0.0`:

| Change | Version |
|---|---|
| Removing or renaming an icon (its `name`, `slug` or file) | Major |
| Removing or renaming an export, prop or registry field, or changing its type | Major |
| Changing a default (`size`, decorative-by-default, `currentColor`) | Major |
| A new validation rule that published icons would fail | Major (or fix the icons first) |
| New icons or categories | Minor |
| New optional props, registry fields or exports | Minor |
| Fixing an icon's geometry | Patch |
| Authored metadata: `meaning`, `note`, `keywords`, `aliases`, `references`, and the capitalisation of a `title` | Patch |

Not covered, and free to change in any release: the internals of the built files (`dist/` layout, helper names), the exact path data inside an SVG, the order of keys in the registry JSON, and undocumented props. Code should depend on what this page documents.

The full release policy is in the [Release Process](wiki/Release-Process.md). Every breaking release has a [migration guide](MIGRATION.md).
