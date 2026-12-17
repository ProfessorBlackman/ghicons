# @ghicons/react 🇬🇭

**Ghanaian symbols as typed, tree-shakeable React components**, generated from the [`ghicons`](https://www.npmjs.com/package/ghicons) SVG collection.

> ⚠️ Through `0.0.1` these components were published as `ghicons`. See the [migration guide](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/MIGRATION_v1.md).

## Install

```bash
npm install @ghicons/react
```

Requires React 18 or 19.

## Use

```tsx
import { GyeNyame, Sankofa } from '@ghicons/react';

<GyeNyame />
<Sankofa size={40} color="gold" />
```

Icons fill with `currentColor`, so they take the surrounding text colour, and CSS can colour them (`.icon { color: gold }`).

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number \| string` | `24` | A number, or a string of digits, is pixels. Any other string is used as given: `"1.5rem"`, `"100%"`, `"var(--icon-size)"` |
| `color` | `string` | inherited | Any CSS colour. Sets the svg's CSS `color`; omit it to inherit the text colour |
| `title` | `string` | — | Accessible name; marks the icon as meaningful |
| `className` | `string` | — | CSS classes |
| `style` | `React.CSSProperties` | — | Inline styles |

Any other SVG attribute passes through, and a `ref` reaches the `<svg>`. `IconProps` and `IconComponent` are exported for wrappers.

## Accessibility

Icons are decorative (`aria-hidden="true"`) unless you name them:

```tsx
<GyeNyame title="Gye Nyame" />              {/* meaningful: <title>, role="img" */}
<GyeNyame aria-label="Gye Nyame" />         {/* meaningful: role="img" */}
<button><GyeNyame /> Learn more</button>   {/* decorative */}
```

Explicit `role` or `aria-*` props override these defaults.

Not using React? Use [`ghicons`](https://www.npmjs.com/package/ghicons) for raw SVGs and the registry.

## Links

[Documentation](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/DOCUMENTATION.md) · [API reference](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/API.md) · [Contributing](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/CONTRIBUTING.md) · [Browse icons](https://ghicons.methuselah.site/icons)

## License

MIT © Methuselah Nwodobeh
