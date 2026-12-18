# @ghicons/react 🇬🇭

Ghanaian symbols as React components, with TypeScript types. They're generated from the SVGs in [`ghicons`](https://www.npmjs.com/package/ghicons), and your bundler only includes the icons you import.

(Up to `0.0.1` these components were published as `ghicons`. See the [migration guide](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/MIGRATION_v1.md) if you're upgrading from that.)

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

Icons fill with `currentColor`, so they take the colour of the surrounding text, and you can colour them from CSS (`.icon { color: gold }`).

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number \| string` | `24` | A number, or a string of digits, is pixels. Any other string is used as given: `"1.5rem"`, `"100%"`, `"var(--icon-size)"` |
| `color` | `string` | inherited | Any CSS colour. Sets the svg's CSS `color`; omit it to inherit the text colour |
| `title` | `string` | none | Accessible name. Setting it marks the icon as meaningful |
| `className` | `string` | none | CSS classes |
| `style` | `React.CSSProperties` | none | Inline styles |

Any other SVG attribute is passed through to the `<svg>`, and so is a `ref`. `IconProps` and `IconComponent` are exported if you want to wrap icons in your own components.

## Accessibility

Icons are treated as decoration (`aria-hidden="true"`) unless you give them a name:

```tsx
<GyeNyame title="Gye Nyame" />              {/* meaningful: <title>, role="img" */}
<GyeNyame aria-label="Gye Nyame" />         {/* meaningful: role="img" */}
<button><GyeNyame /> Learn more</button>   {/* decorative */}
```

If you pass `role` or `aria-*` props yourself, they win over these defaults.

If you're not using React, [`ghicons`](https://www.npmjs.com/package/ghicons) has the raw SVGs and the registry.

## Links

[Documentation](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/DOCUMENTATION.md) · [API reference](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/API.md) · [Contributing](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/CONTRIBUTING.md) · [Browse icons](https://ghicons.methuselah.site/icons)

## License

MIT © Methuselah Nwodobeh
