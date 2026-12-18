# Architecture

How GHIcons is put together. For icon rules see [ICON-SPEC.md](ICON-SPEC.md); for usage see [DOCUMENTATION.md](DOCUMENTATION.md).

GHIcons is a collection of SVG files, and everything else is generated from them. The React package is one output of that collection. If you're used to icon libraries that are React code with SVGs pasted in, this works the other way round.

```text
svg/**/*.svg + metadata/**/*.json        (hand-authored)
                 │
           Icon pipeline
                 │
      ┌──────────┴──────────┐
      ▼                     ▼
   ghicons            @ghicons/react
 SVGs + registry     generated components
      │                     │
 website, CDN,         React apps,
 any framework          Storybook
```

## Repository layout

A pnpm monorepo. `svg/` sits at the root because it belongs to every package equally.

```text
ghicons/
├── svg/                    CANONICAL artwork, one directory per category (published flat)
├── metadata/               Authored research, one JSON per icon, mirroring svg/
├── tools/
│   ├── canonical.mjs         SVG → canonical icon representation
│   ├── naming.mjs            Name → slug and title; naming rules
│   ├── metadata.mjs          Metadata contract and checks
│   ├── validate.mjs          Spec enforcement (local + CI)
│   ├── build-core.mjs        → the ghicons package, incl. registry.json
│   ├── verify-packages.mjs   Pre-publish gate
│   ├── clean.mjs             Delete generated output
│   ├── clean-filenames.mjs   Normalise filenames to PascalCase
│   └── generators/           react.mjs, stories.mjs
├── packages/
│   ├── core/               → npm: ghicons
│   │   └── registry.schema.json  hand-written registry contract (JSON Schema)
│   └── react/              → npm: @ghicons/react
│       └── src/              props.ts, SvgIcon.tsx, createIcon.ts: hand-written React contract
├── playground/             Vite dev app: icon browser
├── website/                Next.js public site, static export → GitHub Pages
├── .storybook/
├── .github/workflows/
└── docs/                   (wiki/ is mirrored to the GitHub wiki)
```

### Hand-written vs. generated

Committed: `svg/`, `metadata/`, `tools/`, `playground/`, `packages/core/registry.schema.json`, `packages/react/src/{props.ts,SvgIcon.tsx,createIcon.ts}` and their tests.

Generated and git-ignored: `packages/core/{svg,registry.json,index.*}`, `packages/react/src/icons/`, `packages/react/src/index.ts`, `packages/react/stories/`, `packages/react/dist/`.

A fresh clone has no components or registry until `pnpm run generate` runs. CI regenerates before every build, so published output can't drift from source.

## Packages

**`ghicons`:** optimised SVGs at flat paths (`svg/GyeNyame.svg`), `registry.json` with its JSON Schema, and ESM/CJS accessors (`getIcon`, `iconsByCategory`, …). No dependencies. The accessors inline the registry so they work in browsers too. The CDN, website and future adapters build on this package.

**`@ghicons/react`:** generated `.tsx` components that forward refs, plus the `IconProps` and `IconComponent` types. `react` is a peer dependency.

**Planned:** `@ghicons/vue`, `@ghicons/svelte`, `@ghicons/web-components`, and a Flutter package. Each one will be another generator over the same SVGs, with no copies of the artwork.

## The pipeline

```text
1. VALIDATE    enforce ICON-SPEC on the whole collection
2. OPTIMISE    SVGO, without changing appearance
3. NORMALISE   → { name, title, slug, category, viewBox, body, source, file, metadata }
4. REGISTRY    rebuild registry.json from scratch
5. GENERATE    per-target emitters (core, React, stories)
```

Stages 1–4 are framework-neutral, so a new framework needs one new emitter, not a new pipeline. The pipeline must be:

- **Reproducible:** `clean` followed by `generate` gives byte-identical output.
- **Complete:** indexes are rebuilt from scratch each time, so a deleted icon doesn't leave an old export behind.

## The registry

Generated at stage 4 and published in `ghicons`. Required fields come from the filename, directory and SVG; optional fields come from `metadata/`. One index feeds the website, playground, generators and future CDN. Schema: [ICON-SPEC.md](ICON-SPEC.md#the-icon-registry).

## The React integration

Each component is a thin wrapper over inlined paths, rendered through the shared `SvgIcon` (`packages/react/src/SvgIcon.tsx`):

```tsx
const GyeNyame = /* @__PURE__ */ createIcon('GyeNyame', function GyeNyame(props, ref) {
  return <SvgIcon ref={ref} viewBox="0 0 24 24" {...props}>{/* paths */}</SvgIcon>;
});
```

- `createIcon` wraps the render function in `forwardRef` and sets `displayName`. The `@__PURE__` annotation lets bundlers drop unused icons; without it, the call and the property assignment count as side effects and every icon is kept. `verify-packages` checks this.
- `SvgIcon` fills with `currentColor`; `color` sets CSS `color`. It handles `size` (`trueSize`: numbers and digit strings become pixels, other strings pass through) and accessibility (decorative unless named).
- Explicit props are spread last, so `fill`, `role` or `aria-*` still win.
- No sprite sheet, stylesheet or network request.

## Build and publishing

Build tooling lives in the root package (one lockfile, one dependency set); package manifests declare only runtime/peer deps and publishing metadata.

- **`ghicons`:** no compile step. `build-core.mjs` writes everything.
- **`@ghicons/react`:** `tsc` for the types, and Vite in library mode for the ESM and UMD builds. React is left external.

`tools/verify-packages.mjs` checks that the packages agree before publishing: every icon has a registry entry and a component, the registry matches `registry.schema.json`, published SVGs are flat, declared files exist, no dev or test files leaked into `dist/`, slugs are unique, versions match, and importing one React icon doesn't bundle the rest.

Adapters publish before the core, so a half-finished release never strands React users. See the [Release Process](wiki/Release-Process.md).

## CI

| Workflow | Trigger | Does |
|---|---|---|
| `validate-svgs.yml` | Every PR | Validate the collection, tests, build, verify packages, build Storybook |
| `release.yml` | Push/PR to `master` | Lint, tests, build, verify packages; publishes on push |
| `dev-pre-release.yml` | Push to `dev` | Builds a GitHub pre-release |
| `deploy-website.yml` | Push to `master`; PRs touching the site or icons | Builds and checks the website; deploys it on push |

## Storybook, playground and website

- **Storybook** (`pnpm run storybook`): a generated story for each icon in the React package.
- **Playground** (`pnpm run dev`): a searchable local browser for the collection. It's never published.
- **Website** ([ghicons.methuselah.site](https://ghicons.methuselah.site)): a Next.js app in `website/`. It uses the workspace packages and reads `registry.json`, so a new icon gets its own page without any change to the site. It's a static export, deployed to GitHub Pages from `master`, so it updates with each release.

## Design decisions

| Decision | Why | Cost |
|---|---|---|
| Collection at the repo root | All packages are peers over one source | Monorepo tooling, coordinated releases |
| `ghicons` names the core, not React | The headline name should mean the collection | A breaking change at `0.1.0` ([MIGRATION_v1.md](MIGRATION_v1.md)) |
| Generated code not committed | Keeps `svg/` authoritative; no hand-edit drift | Generated output isn't reviewable in PRs |
| Staged pipeline | New framework = one emitter | More moving parts |
| One flat barrel per package | Ergonomic imports with tree-shaking | Non-tree-shaking bundlers get everything |
| Categories as source directories, flat published paths | Cheap to extend; recategorising never moves a published file | Names must be unique across categories |
| Monochrome `currentColor` | Icons behave like text | Multicolour is deferred |

## Status

Done (1.0): monorepo, staged pipeline, registry and its JSON Schema, whole-collection validation, naming rules, reproducible generation, metadata for all 106 icons, the v1.0 React API, tests for the pipeline and components, Storybook in CI, and the [API Reference](API.md) with its stability rules.

Next: v1.x, more symbols and category packs within the 1.0 contract. Tracked in the [Roadmap](wiki/Roadmap.md).

## Where do I make my change?

| I want to… | Touch |
|---|---|
| Add or fix an icon | `svg/<category>/<Name>.svg` (never the generated component) |
| Add a category | Create `svg/<category>/` |
| Add meanings, keywords, aliases | `metadata/` |
| Change the icon rules | `ICON-SPEC.md` **and** `tools/validate.mjs` |
| Change the registry schema | `packages/core/registry.schema.json`, `tools/build-core.mjs` and `ICON-SPEC.md` |
| Change React props | `packages/react/src/props.ts`, `SvgIcon.tsx` **and** `tools/generators/react.mjs` (`createIcon.ts` for how components are made) |
| Change component or story output | `tools/generators/` |
| Add a framework | New emitter in `tools/generators/` + new package |
| Change what a package ships | Its `package.json` |
| Change CI or releases | `.github/workflows/` |
| Change the website | `website/` |

Rule of thumb: what an icon *is* belongs to the icon system; how a platform *uses* it belongs to that integration.
