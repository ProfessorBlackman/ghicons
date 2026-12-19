# Roadmap

GHIcons 1.0 is out. Icon names, the React props and the registry format are now stable, and they'll only change in a major version ([what that promise covers](https://github.com/ProfessorBlackman/ghicons/blob/dev/docs/API.md#stability)). From here I want to add more symbols, and then more frameworks.

| Version | Focus | Status |
|---|---|---|
| `v0.1` to `v0.4` | Framework-independent core, build pipeline, metadata, naming | Done |
| `v1.0` | Stable icons, registry and React API | Released |
| `v1.x` | More symbols, colour support, downloads and a CDN | Working on it |
| `v2.x` | Web Components, Vue, Svelte, Flutter | Planned |
| `v3.x` | Symbols from beyond Ghana | Maybe |

A few things I try to stick to:

- Each icon is drawn once, as an SVG. Framework packages are generated from it, never maintained by hand.
- Get one framework beyond React working well before adding lots of them.
- A correct icon matters more than a bigger collection.

## Done so far

**0.1:** Split the project into `ghicons` (SVGs and a registry, usable anywhere) and `@ghicons/react`. Fixed 103 icons that had a hardcoded white fill, and set up validation of the whole collection in CI.

**0.2:** Rebuilt the build pipeline so output is reproducible and renames don't leave old files behind. Added the `metadata/` folder, and wrote meanings, keywords and sources for all 106 icons. Made React icons accessible (decorative by default, named with `title` or `aria-label`), and added tests and Storybook.

**0.3 and 0.4:** Settled the naming rules (UpperCamelCase names, sentence-case titles, a second form of a symbol numbered from 2), flattened the published file paths, and published the registry format as a JSON Schema. In 0.4, fourteen Adinkra names were corrected to the spelling their sources use.

**1.0:** No contract changes since 0.4. Added a full [API reference](https://github.com/ProfessorBlackman/ghicons/blob/dev/docs/API.md) that's checked against the real exports on every release, and moved publishing to npm trusted publishing.

## v1.x: more symbols

The symbols I'd like to add next:

- **More Adinkra:** starting with Adwera, Ohene Aniwa, Mmra Krado and Abode Santann. Each one needs artwork, and its meaning checked against Willis or Arthur, before it goes in.
- **State symbols:** the coat of arms, the Independence Arch and others.
- **Money and trade:** cedi variants and trade motifs.
- **Ceremonial objects:** the Golden Stool and others.
- **Kente motifs.**
- **Ghanaian institutions and movements.**
- **Brands,** last of all, and only with permission and a clear way for an owner to ask for removal.

Many of these aren't a single colour in real life, which is why colour support comes first.

- [x] Website with search, category filters and a page for every icon
- [x] Website moved into this repository and deployed with each release
- [ ] Colour support, for icons flagged as multicolour in the registry
- [ ] Downloadable packs per category
- [ ] A versioned CDN run by the project (unpkg serves the files today), with a manifest
- [ ] Style variants (filled, outline, weights)

## v2.x: more frameworks

Web Components first, since they cover plain HTML, Django, Laravel, WordPress, Astro and Angular in one go. Then Vue, Svelte and Flutter, depending on demand and on whether someone can help maintain them. After that, maybe a CLI, an icon picker, and Figma or editor plugins.

## v3.x: beyond Ghana

Possibly symbols from the Akan diaspora and ones shared across West Africa, but only if the research is solid and people who know the symbols are involved. I don't want GHIcons to turn into a generic "African icon pack".

## Ongoing: checking the meanings

All 106 meanings cite their sources, but nobody who knows the symbols first-hand has checked them yet. If you can, please use the [cultural review form](https://github.com/ProfessorBlackman/ghicons/issues/new?template=cultural_review.yml) at any time. Releases don't wait on it. The [Cultural Guidelines](Cultural-Guidelines) explain what's useful.

## Suggestions

Open an [issue](https://github.com/ProfessorBlackman/ghicons/issues) or start a [discussion](https://github.com/ProfessorBlackman/ghicons/discussions). I'd especially like to hear which frameworks and which kinds of symbols you want first.
