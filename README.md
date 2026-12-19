# GHIcons 🇬🇭

[![Build Status](https://img.shields.io/github/actions/workflow/status/ProfessorBlackman/ghicons/release.yml?branch=master&label=build)](https://github.com/ProfessorBlackman/ghicons/actions)
[![npm version](https://img.shields.io/npm/v/ghicons)](https://www.npmjs.com/package/ghicons)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Ghanaian symbols as icons for developers: Adinkra, the cedi sign, the flag and other national emblems, all drawn to the same 24×24 grid.

I started GHIcons because every time I needed a Gye Nyame or a cedi sign in a project, I ended up with a blurry PNG or a hand-traced SVG that didn't match anything else on the page. Each icon here exists once, as an SVG, and the packages are generated from those files.

## Packages

| Package | What it is |
|---|---|
| [`ghicons`](packages/core) | The SVG files and a JSON registry. No dependencies, works with any framework. |
| [`@ghicons/react`](packages/react) | React components with TypeScript types. |

I'm planning Vue, Svelte, Web Components and Flutter packages too ([roadmap](docs/wiki/Roadmap.md)).

## Quick start

Without a framework:

```bash
npm install ghicons
```

```html
<img src="node_modules/ghicons/svg/GyeNyame.svg" alt="Gye Nyame">
```

```js
import registry from "ghicons/registry.json";
const adinkra = registry.icons.filter(i => i.category === "adinkra");
```

With React:

```bash
npm install @ghicons/react
```

```tsx
import { GyeNyame, Sankofa } from "@ghicons/react";

<GyeNyame />
<Sankofa size={40} color="gold" />
```

Icons use `currentColor`, so they take the colour of the text around them. The [documentation](docs/DOCUMENTATION.md) covers props, accessibility and the rest.

## The collection

There are 106 icons so far: 103 Adinkra symbols, the cedi sign (`general`) and two national emblems (`national`). You can [browse them on the website](https://ghicons.methuselah.site/icons), where each one has its meaning, its sources and code you can copy.

## Development

```bash
git clone https://github.com/ProfessorBlackman/ghicons.git
cd ghicons
pnpm install
pnpm run generate     # run this first; generated files aren't committed
pnpm run dev          # icon browser playground
pnpm build && pnpm run website:dev   # the website, at http://localhost:3000
```

See [DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Contributing

To add an icon you only need an SVG; you don't write any React. Read the [icon specification](docs/ICON-SPEC.md) and then [CONTRIBUTING.md](docs/CONTRIBUTING.md). If you know these symbols well, corrections to the meanings help me just as much.

## Documentation

| Document | For |
|---|---|
| [Documentation](docs/DOCUMENTATION.md) | Using GHIcons |
| [API Reference](docs/API.md) | Every export, prop and registry field, and what each version promises |
| [Icon Specification](docs/ICON-SPEC.md) | What makes a valid icon |
| [Contributing](docs/CONTRIBUTING.md) | Submitting icons and code |
| [Development](docs/DEVELOPMENT.md) | Commands and workflow |
| [Architecture](docs/ARCHITECTURE.md) | How the project is structured |
| [Migration](docs/MIGRATION.md) | Upgrading between releases |
| [Roadmap](docs/wiki/Roadmap.md) | What's planned |

For questions and ideas, use [Discussions](https://github.com/ProfessorBlackman/ghicons/discussions). For bugs, open an [issue](https://github.com/ProfessorBlackman/ghicons/issues).

## License

MIT © [Methuselah Nwodobeh](https://github.com/ProfessorBlackman)
