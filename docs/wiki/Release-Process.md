# Release Process

This is how changes get from a pull request to npm. Every published package comes out of the build pipeline (validate → optimise → normalise → registry → generate → build). I never publish anything by hand.

## Packages

| Package | Contents |
|---|---|
| `ghicons` | Optimised SVGs + `registry.json` |
| `@ghicons/react` | Generated components; `react` as peer |
| *Planned* | `@ghicons/vue`, `@ghicons/svelte`, `@ghicons/web-components`, Flutter on pub.dev |

All packages share one version number and are released together, even if one of them didn't change. That way it's obvious which `ghicons` version a framework package goes with. If there are ever many more packages, I'll rethink this.

## Branches

```text
feature branch → dev (GitHub pre-release) → master (npm release)
```

Open pull requests against `dev`. `master` only gets changes that are ready for users, and merging into it is what publishes a release. (The workflows use `master`, not `main`.)

## Versioning

GHIcons follows Semantic Versioning. The biggest change in a release decides which number goes up.

| Bump | Examples |
|---|---|
| **Major** | Removing or renaming an icon; changing a public API, package name or exports; tightening validation so published icons fail |
| **Minor** | New icons, categories, optional props, integrations, or registry fields |
| **Patch** | Fixing geometry, SVG issues or generated output; docs and packaging fixes; **authored metadata** |

Changing metadata values (`meaning`, `note`, `keywords`, `aliases`, `references`) is a patch. The format stays the same, and I don't want research to sit waiting for a minor release. Adding a new registry field is a minor.

The [API reference](../blob/dev/docs/API.md#stability) defines exactly what counts as public and is covered by these rules. Before 1.0, breaking changes could go out in a minor release. From 1.0 on, they wait for a major.

## Publishing

```text
master
  ▼  lint → validate → generate → build → verify packaging
  ▼  publish @ghicons/* adapters
  ▼  wait until npm serves them
  ▼  publish ghicons (core)
  ▼  tag v<version> and create the GitHub release
  ▼  deploy the website
```

The framework packages go first. Nothing depends on the core at runtime, and a core release that went out without its React package would leave React users stuck halfway through an upgrade. If a framework package ever depends on `ghicons`, that order will have to flip.

Publishing uses npm [trusted publishing](https://docs.npmjs.com/trusted-publishers). npm swaps the workflow's OIDC token for a short-lived credential, so there's no npm token to store or renew, and every version gets a provenance attestation. On npmjs.com, each package lists `ProfessorBlackman/ghicons` and the `release.yml` workflow as its trusted publisher. npm can't set that up for a package that doesn't exist yet, so a brand-new package has to be published once by hand first.

The GitHub release uses the body of the `dev` → `master` pull request as its notes, so I write that pull request as the release notes.

If a release fails partway through, re-run the release job. Each publish step skips a version npm already has, and the tag step skips a release that already exists, so a re-run carries on from where the last one stopped. npm can take several minutes to start serving a new version, and the job waits up to ten minutes for it before publishing the core.

An `E403` ("OIDC permission denied") or `E404` on `PUT` while publishing usually means the trusted publisher settings on npmjs.com don't match the repository or the workflow file name. That's what happened during the 1.0.0 release.

## Checklist

- [ ] The whole collection validates, and new icons have had their meanings checked
- [ ] A clean regeneration matches CI's, with no leftover entries
- [ ] Lint, tests and builds pass, and the packages contain only the files they should
- [ ] The README and ICON-SPEC describe what the code actually does
- [ ] Any breaking change has a new `docs/MIGRATION_v<n>.md` and a row in `MIGRATION.md`
- [ ] `(unreleased)` is removed from `MIGRATION.md` after publishing
- [ ] The release notes are written in the `dev` → `master` pull request (Added, Fixed, Breaking)
- [ ] Every package has the same version

## Breaking changes

Every breaking change needs a **new** migration guide (`MIGRATION_v<n>.md`, the next number in the series) that says what changed, why, what to do about it, and shows a before and after example. Existing guides are never rewritten.

Where possible, deprecate an icon for at least one minor release before removing it in a major. Fixing an icon's drawing is a patch, but mention visible changes in the release notes.

## Hotfixes

Branch from `master`, make only the fix, validate and build, and release a patch. Then merge it back into `dev`, or the next release will bring the bug back.

## Failed releases

Don't publish by hand to get around a failure. Fix the stage that failed instead: validation (the SVG), generation (the source or a generator), the build, or publishing (the trusted publisher settings on npmjs.com, or org permissions).

If only some packages got published, publish the rest at the same version. Don't unpublish anything: npm never lets you reuse a version number.

## Verifying a release

Check from a fresh project outside the monorepo:

```bash
npm install ghicons @ghicons/react
```

Make sure `registry.json` loads, the SVGs are where the docs say, React icons render, resize and pick up the text colour, the types resolve, and the npm page looks right. Then check that [the website](https://ghicons.methuselah.site) deployed and shows the new version.
