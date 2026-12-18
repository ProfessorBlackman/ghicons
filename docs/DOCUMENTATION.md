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

If you're upgrading from `ghicons` `0.0.x`, back when it was the React package, see [MIGRATION_v1.md](MIGRATION_v1.md).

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

The paths are flat and won't change, so a build step can safely copy them. An icon's category is only recorded in the registry, so moving an icon to another category never moves its file.

To set the colour, paste the SVG inline. Icons use `fill="currentColor"`, and an `<img>` can't inherit a colour from the page:

```html
<span class="icon">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="…" /></svg>
</span>
```

```css
.icon { color: #b8860b; }
.icon svg { width: 2rem; height: 2rem; }
```

A build-time inliner such as `vite-plugin-svg-icons` or `svg-inline-loader` works too.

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
//   meaning: "Except God: the omnipotence and supremacy of God in all affairs",
//   keywords: ["god", "supremacy", "omnipotence", "faith"],
//   references: [{ title: "The Adinkra Dictionary", author: "W. Bruce Willis", year: 1998 }, …]
// }
```

You can also use the helper functions: `import { icons, categories, getIcon, iconsByCategory } from "ghicons"`.

`name`, `title`, `slug`, `category`, `viewBox` and `file` are always there. Show people the `title` (in sentence case, like "Gye Nyame"); `name` is the identifier for code. `meaning`, `note`, `keywords`, `aliases` and `references` are optional, so write your code to cope without them:

```js
const label = icon.meaning ?? icon.title;
```

A reference has a `title`, a `url` or both, plus optional `author`, `publisher` and `year`:

```js
const cite = (r) => [r.author, r.title ?? r.publisher, r.year].filter(Boolean).join(", ");
```

The registry's format is published as a JSON Schema at `ghicons/registry.schema.json`.

Every field and function is listed in the [API reference](API.md#ghicons), and the schema is explained in [ICON-SPEC.md](ICON-SPEC.md#the-icon-registry).

## React

```tsx
import { GyeNyame, Sankofa } from "@ghicons/react";

<GyeNyame />
<Sankofa size={40} color="#b30000" />
<GyeNyame size="2.5rem" className="my-icon" style={{ marginTop: 10 }} />
```

Icons are named exports, so your bundler leaves out the ones you don't import. They fill with `currentColor`, so they take the colour of the surrounding text. To change it, pass `color` or set the CSS `color` on the icon.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number \| string` | `24` | A number, or a string of digits, is pixels. Any other string is used as given: `"1.5rem"`, `"100%"`, `"var(--icon-size)"` |
| `color` | `string` | inherited | Any CSS colour. Sets the svg's CSS `color`; omit it to inherit the text colour |
| `title` | `string` | none | Accessible name. Setting it marks the icon as meaningful |
| `className` | `string` | none | CSS classes |
| `style` | `React.CSSProperties` | none | Inline styles |

Any other SVG attribute (`onClick`, `aria-*`, `data-*`, `role` and so on) is passed through to the `<svg>`, and so is a `ref`, which is handy for measuring, focus or animation libraries. `IconProps` and `IconComponent` are exported in case you want to build your own wrappers:

```tsx
import { GyeNyame, type IconProps } from "@ghicons/react";

const IconButton = ({ label, ...icon }: IconProps & { label: string }) => (
  <button><GyeNyame {...icon} />{label}</button>
);
```

Icons work in both Client and Server Components in Next.js, and you don't need to import any CSS. Every prop and type is in the [API reference](API.md#ghiconsreact).

## Accessibility

By default an icon is treated as decoration: it renders with `aria-hidden="true"`, so screen readers skip it. If the icon means something, give it an accessible name:

```tsx
<GyeNyame title="Gye Nyame" />                    {/* <title> + role="img" + aria-labelledby */}
<GyeNyame aria-label="Gye Nyame" />               {/* role="img" + aria-label */}
<button><GyeNyame /> Learn more</button>         {/* decorative: hidden automatically */}
```

`title` also shows up as a tooltip when you hover. If you pass `role` or `aria-*` props yourself, they win over these defaults. `data-testid` is passed through, for your tests.

If you paste SVGs inline, you'll need to add these attributes yourself.

## Categories

- `adinkra`: 103 traditional Adinkra symbols.
- `general`: Ghanaian symbols outside Adinkra. For now that's just the cedi sign.
- `national`: the Black Star and the flag. Symbols with several colours are drawn as single-colour silhouettes until [colour support](wiki/Roadmap.md) arrives.

Every meaning comes from a cited source. Where sources disagree, the icon's `note` says so.

## Help

Ask questions in [Discussions](https://github.com/ProfessorBlackman/ghicons/discussions). For bugs and symbol requests, open an [issue](https://github.com/ProfessorBlackman/ghicons/issues).
