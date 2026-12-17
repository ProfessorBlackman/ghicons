# Using GHIcons

## Which package?

| You use | Install |
|---|---|
| React | `@ghicons/react` |
| Anything else, or you want the SVG files or registry | `ghicons` |

```bash
npm install ghicons            # SVGs + registry, no dependencies
npm install @ghicons/react     # React components
```

Upgrading from `ghicons` `0.0.x`, when it was the React package? See [MIGRATION_v1.md](MIGRATION_v1.md).

## The core package

```text
ghicons/
├── svg/<Name>.svg
├── registry.json
└── index.js / index.cjs / index.d.ts
```

### Raw SVG files

```html
<img src="node_modules/ghicons/svg/GyeNyame.svg" alt="Gye Nyame">
```

Paths are flat and stable, so a build step can copy them. The category is in the registry, not the path, so recategorising an icon never moves its file.

**To set the colour, inline the SVG.** Icons use `fill="currentColor"`, which an `<img>` cannot inherit from the page:

```html
<span class="icon">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="…" /></svg>
</span>
```

```css
.icon { color: #b8860b; }
.icon svg { width: 2rem; height: 2rem; }
```

A build-time inliner (`vite-plugin-svg-icons`, `svg-inline-loader`, etc.) works too.

### The registry

```js
import registry from "ghicons/registry.json";

registry.icons.find(i => i.slug === "gye-nyame");
// {
//   name: "GyeNyame",
//   title: "Gye Nyame",
//   slug: "gye-nyame",
//   category: "adinkra",
//   viewBox: "0 0 24 24",
//   file: "svg/GyeNyame.svg",
//   meaning: "Except God — the omnipotence and supremacy of God in all affairs",
//   keywords: ["god", "supremacy", "omnipotence", "faith"],
//   references: [{ title: "The Adinkra Dictionary", author: "W. Bruce Willis", year: 1998 }, …]
// }
```

Or use the accessors: `import { icons, categories, getIcon, iconsByCategory } from "ghicons"`.

`name`, `title`, `slug`, `category`, `viewBox` and `file` are always present. Show people the `title` (sentence case, e.g. "Gye Nyame"); `name` is the identifier for code. `meaning`, `note`, `keywords`, `aliases` and `references` are optional — treat them that way:

```js
const label = icon.meaning ?? icon.title;
```

A reference has a `title`, a `url` or both, plus optional `author`, `publisher` and `year`:

```js
const cite = (r) => [r.author, r.title ?? r.publisher, r.year].filter(Boolean).join(", ");
```

The full contract is the JSON Schema at `ghicons/registry.schema.json`.

Every field and function: [API Reference](API.md#ghicons). Full schema: [ICON-SPEC.md](ICON-SPEC.md#the-icon-registry).

## React

```tsx
import { GyeNyame, Sankofa } from "@ghicons/react";

<GyeNyame />
<Sankofa size={40} color="#b30000" />
<GyeNyame size="2.5rem" className="my-icon" style={{ marginTop: 10 }} />
```

Icons are named exports, so bundlers tree-shake the ones you don't use. They fill with `currentColor`, so they take the surrounding text colour; `color`, or CSS `color` on the icon, changes it.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number \| string` | `24` | A number, or a string of digits, is pixels. Any other string is used as given: `"1.5rem"`, `"100%"`, `"var(--icon-size)"` |
| `color` | `string` | inherited | Any CSS colour. Sets the svg's CSS `color`; omit it to inherit the text colour |
| `title` | `string` | — | Accessible name; marks the icon as meaningful |
| `className` | `string` | — | CSS classes |
| `style` | `React.CSSProperties` | — | Inline styles |

Any other SVG attribute (`onClick`, `aria-*`, `data-*`, `role`…) passes through, and a `ref` reaches the `<svg>` (for measuring, focus or animation libraries). `IconProps` and `IconComponent` are exported for building wrappers:

```tsx
import { GyeNyame, type IconProps } from "@ghicons/react";

const IconButton = ({ label, ...icon }: IconProps & { label: string }) => (
  <button><GyeNyame {...icon} />{label}</button>
);
```

Works in Next.js Client and Server Components. No CSS import is needed. Every prop and type: [API Reference](API.md#ghiconsreact).

## Accessibility

Icons are decorative by default: they render with `aria-hidden="true"` and screen readers skip them. Give one an accessible name to make it meaningful:

```tsx
<GyeNyame title="Gye Nyame" />                    {/* <title> + role="img" + aria-labelledby */}
<GyeNyame aria-label="Gye Nyame" />               {/* role="img" + aria-label */}
<button><GyeNyame /> Learn more</button>         {/* decorative: hidden automatically */}
```

`title` also shows as a tooltip on hover. Explicit `role` or `aria-*` props always win over these defaults. `data-testid` passes through for tests.

On inlined SVGs, add these attributes yourself.

## Categories

- **adinkra** — 100+ traditional Adinkra symbols.
- **general** — Ghanaian concepts outside Adinkra; currently the Ghana Cedi.
- **national** — Black Star and Ghana Flag. Multicolour symbols ship as monochrome silhouettes until [multicolour support](wiki/Roadmap.md) lands.

Meanings are researched and sourced, never invented; contested readings are noted as such.

## Help

[Discussions](https://github.com/ProfessorBlackman/ghicons/discussions) for questions, [Issues](https://github.com/ProfessorBlackman/ghicons/issues) for bugs and symbol requests.
