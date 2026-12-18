# Roadmap

GHIcons 1.0 is a stable, framework-independent collection of Ghanaian symbols, growing from its React beginnings toward more symbols and frameworks.

| Phase | Goal | Status |
|---|---|---|
| `v0.1` | Framework-agnostic core: raw SVG + registry, monorepo, collection on-spec | ✅ Shipped |
| `v0.2` | Staged pipeline, authored metadata, registry-driven tooling | ✅ Done |
| `v1.0` | Stable icon contract, registry schema and React API | ✅ Shipped |
| `v1.x` | More symbols; search, downloads, CDN; multicolour | 🚧 Next; discovery mostly shipped |
| `v2.x` | Web Components, Vue, Svelte, Flutter; API and tooling | Planned |
| `v3.x` | Broader African cultural coverage | Exploratory |

**Next:** v1.x, more symbols and category packs, all within the [1.0 contract](https://github.com/ProfessorBlackman/ghicons/blob/dev/docs/API.md#stability).

## Principles

- One canonical SVG source; never a separately maintained per-framework copy.
- Prove the abstraction with one non-React consumer before building many adapters.
- Accuracy over icon count.

## ✅ v0.1 — Framework-agnostic core

- [x] pnpm monorepo; `ghicons` is the core, React moved to `@ghicons/react`
- [x] Optimised SVGs at stable paths, plus `registry.json`
- [x] Collection brought on-spec: 103 hardcoded fills fixed, `GhanaCedi` re-scoped and renamed, `Sankofa1` → `SankofaHeart`
- [x] Whole-collection validation in CI
- [x] LICENSE and package entry-point fixes

## ✅ v0.2 — Pipeline and metadata

- [x] Staged pipeline with a canonical icon representation
- [x] Rebuilt (not appended) exports; clean renames and deletions; reproducible output
- [x] Authored metadata in `metadata/`, validated and merged into the registry
- [x] Meanings, keywords and references for all 106 icons; aliases for 68
- [x] Playground and website read the registry
- [x] React: `aria-label`/`title` and `data-testid` support; icons decorative by default
- [x] React: tests (generator invariants, every icon renders) and verified tree-shaking
- [x] React: full Storybook coverage (accessibility stories, meanings, gallery; built in CI)

## ✅ v1.0 — Stable GHIcons

1.0 means the icon contract, registry format and React API are stable enough to depend on.

- [x] Naming: UpperCamelCase names, sentence-case titles, numbered shape variants (`Sankofa`, `Sankofa2`), reserved style suffixes
- [x] Flat published paths (`ghicons/svg/GyeNyame.svg`); category only in the registry
- [x] Registry contract published as a JSON Schema; `references` as objects
- [x] React API: `forwardRef`, `displayName`, `color` as CSS colour, a stated `size` rule; typed and tested
- [x] Release 0.3.0 with these changes
- [x] Release 0.4.0 with the spelling fixes from the icon review
- [x] Release 1.0 with no further contract changes
- [x] The most widely recognised Adinkra symbols, reviewed for consistency, names and descriptions
- [x] Complete public API reference, with a stability promise (docs/API.md), checked against the exports on every release

## v1.x — Collection and discovery

**New symbols:** Coat of Arms, Independence Arch and other state symbols; Cedi variants and trade motifs; the Golden Stool and ceremonial objects; Kente-inspired motifs; marks of Ghanaian institutions and movements. Ghanaian brands come last, and only with a clear permission and removal policy. Many of these need multicolour support.

**More Adinkra symbols:** well-known symbols not yet in the set, starting with Adwera, Ohene Aniwa, Mmra Krado and Abode Santann. Each needs artwork and its meaning checked against Willis or Arthur before it is added.

- [x] Website search, category filters, per-icon pages, meanings, copy/download, usage snippets, related icons
- [x] Website moved into the monorepo (`website/`), built from the workspace packages and deployed with each release
- [ ] Category packs and ZIPs
- [ ] Project-owned versioned CDN (unpkg serves the package today) and a manifest endpoint
- [ ] Multicolour/duotone support (only for icons flagged as multicolour in the registry)
- [ ] Icon variants (filled/outline/weight)

## v2.x — More frameworks

Web Components first (covering plain HTML, Django, Laravel, WordPress, Astro and Angular), then Vue, Svelte and Flutter, driven by demand and maintainer availability. Later: a read-only icon API, CLI, pickers, Figma and editor integrations.

## v3.x — Broader African scope

Possibly Akan diaspora and shared West African symbols, only if accurate research and community support exist. Not a generic "African icon pack".

## Ongoing: cultural review

All 106 meanings are sourced (Willis, Arthur, Rattray, institutions) but none has been checked by someone who knows the symbols first-hand. Reviews are welcome at any time through the [Cultural Review form](https://github.com/ProfessorBlackman/ghicons/issues/new?template=cultural_review.yml); they don't gate any release. See the [Cultural Guidelines](Cultural-Guidelines).

## Suggestions

Open an [issue](https://github.com/ProfessorBlackman/ghicons/issues) or [discussion](https://github.com/ProfessorBlackman/ghicons/discussions). Feedback on which frameworks and categories to prioritise is especially useful.
