# ghicons 🇬🇭

Ghanaian symbols (Adinkra, the cedi sign, national emblems) as optimised SVG files, plus a JSON registry that describes each one. It has no dependencies and works with any framework.

If you use React, install [`@ghicons/react`](https://www.npmjs.com/package/@ghicons/react) instead. (Before `0.1.0`, this package was the React one. The [migration guide](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/MIGRATION_v1.md) explains the move.)

## Install

```bash
npm install ghicons
```

## SVG files

```html
<img src="node_modules/ghicons/svg/GyeNyame.svg" alt="Gye Nyame">
```

Each icon is at `svg/<Name>.svg`. Categories are recorded in the registry, so they aren't part of the path. Every icon uses a `0 0 24 24` viewBox and `fill="currentColor"`. An `<img>` can't pick up your CSS colour, so paste the SVG inline if you want to colour it.

## Registry

```js
import { icons, categories, getIcon, iconsByCategory } from 'ghicons';
// or: import registry from 'ghicons/registry.json';
// or: const { icons } = require('ghicons');

getIcon('gye-nyame');
// { name: 'GyeNyame', slug: 'gye-nyame', category: 'adinkra',
//   viewBox: '0 0 24 24', file: 'svg/GyeNyame.svg', meaning: '…', … }

iconsByCategory('national');   // [BlackStar, GhanaFlag]
```

| Field | Always present | Description |
|---|:---:|---|
| `name` | ✅ | UpperCamelCase identifier for code |
| `title` | ✅ | Display name in sentence case, e.g. "Gye Nyame" |
| `slug` | ✅ | Kebab-case identifier |
| `category` | ✅ | `adinkra`, `general`, `national` |
| `viewBox` | ✅ | `0 0 24 24` |
| `file` | ✅ | Path to the SVG in this package |
| `meaning` | | Documented meaning |
| `note` | | Origin, variations or contested readings |
| `keywords` | | Search terms |
| `aliases` | | Alternate names |
| `references` | | Sources, as `{ title?, author?, publisher?, year?, url? }` with a title or url; present wherever a meaning is |

The registry also has `version`, `count` and `categories`, and its format is published as a JSON Schema at `ghicons/registry.schema.json`. Every meaning cites its sources. If you spot a mistake, the [cultural guidelines](https://github.com/ProfessorBlackman/ghicons/wiki/Cultural-Guidelines) explain how to send a correction.

## Links

[Documentation](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/DOCUMENTATION.md) · [API reference](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/API.md) · [Icon specification](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/ICON-SPEC.md) · [Contributing](https://github.com/ProfessorBlackman/ghicons/blob/master/docs/CONTRIBUTING.md) · [Browse icons](https://ghicons.methuselah.site/icons)

## License

MIT © Methuselah Nwodobeh
