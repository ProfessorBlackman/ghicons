# Contributing to GHIcons 🇬🇭

Thanks for wanting to help! To contribute an icon you only need to send an SVG. The packages are generated from it, so you never write React or any other framework code.

Before you start drawing, please read the [icon specification](ICON-SPEC.md), which has the rules, and the [SVG Style Guide](wiki/SVG-Style-Guide.md), which has practical tips.

## What you can contribute

- New icons: Ghanaian symbols that aren't in the collection yet.
- Fixes to existing icons: proportions, cleaner paths, or a drawing that's more faithful to the original.
- Research: better meanings and sources for existing icons. No drawing needed.
- Code: the build pipeline, the validator, tests, the playground, the website, or a new framework package.
- Documentation.

## Adding an icon

1. **Check it isn't already there.** If you're not sure it belongs in GHIcons, start a [discussion](https://github.com/ProfessorBlackman/ghicons/discussions) first.
2. **Research it.** Find its name, other names, meaning, traditional form, and sources you can cite. Don't guess at a meaning; if you're unsure, say so. The [Cultural Guidelines](wiki/Cultural-Guidelines.md) have more.
3. **Pick a category:** `svg/adinkra/`, `svg/general/` or `svg/national/`. Please ask before adding a new one.
4. **Draw the SVG** following the spec:
   ```xml
   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
     <path d="…" />
   </svg>
   ```
   The `viewBox` must be exactly `0 0 24 24`, the only colour allowed is `currentColor`, and it has to be vector paths with no scripts, imports or remote references.
5. **Name it** after the symbol, in UpperCamelCase (`GyeNyame.svg`). A second traditional form of an existing symbol takes the next number (`Sankofa2.svg`). Don't add an `Icon` suffix or one of the [reserved suffixes](ICON-SPEC.md#reserved-suffixes). The file name becomes the icon's name everywhere, so changing it later is a breaking change.
6. **Add metadata** in `metadata/<category>/<Name>.json`, if you have it:
   ```json
   { "meaning": "…", "keywords": ["…"], "aliases": ["…"], "references": [{ "title": "…", "author": "…", "year": 1998 }] }
   ```
   A `meaning` needs `references`. For a web page, use `{ "publisher": "…", "url": "…" }`. The full rules are in [ICON-SPEC.md](ICON-SPEC.md#authoring-metadata).

You can also improve the metadata of existing icons. Some rest on a single website, and adding a source like Willis, Arthur, Rattray or a Ghanaian institution makes a real difference. If you'd rather not edit JSON, open an issue with your research and I'll add it.

## Checking your work

```bash
pnpm install
pnpm run generate     # needed on a fresh clone
pnpm run validate     # the same checks CI runs
pnpm run dev          # look at it in the playground
pnpm run lint && pnpm run build
```

Then look at your icon. Is it recognisable and clear at 16px and 48px? Does it pick up the text colour? Is anything clipped? Does it sit well next to the other icons? If the generated output looks wrong, fix the SVG or the generator. Don't edit generated files; they get overwritten.

## Opening a pull request

```bash
git checkout -b feat/add-nkyinkyim
git add svg/ metadata/
git commit -m "feat: add Nkyinkyim icon"
```

Open the pull request against `dev`. Only commit source files: you'll see untracked generated files, and that's expected, so leave them out. In the description, include the symbol's category, its cultural context and your references. The pull request template has a checklist.

## Code contributions

Start with [DEVELOPMENT.md](DEVELOPMENT.md) and [ARCHITECTURE.md](ARCHITECTURE.md). Please keep each pull request to one change, add tests for new behaviour, keep the generated output reproducible, update the docs, and point out anything that breaks existing users.

Changes to the spec, the naming rules, the registry format or the generated APIs affect everyone who uses GHIcons, so please open an issue or a discussion before you start on one.

## Don't commit

Please leave out generated files (components, stories, `registry.json`, `dist/`), build output, editor settings, scratch SVGs, screenshots, unrelated formatting changes and, of course, credentials.

## Getting help

Ask in [Discussions](https://github.com/ProfessorBlackman/ghicons/discussions), or open a draft pull request if you'd like early feedback. If you're looking for something to work on, try the [good first issues](https://github.com/ProfessorBlackman/ghicons/issues?q=label%3A%22good+first+issue%22).
