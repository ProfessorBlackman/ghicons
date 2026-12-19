# Migration Guides

There's one guide for each release that broke something. The guide numbers aren't GHIcons versions: `MIGRATION_v2.md` is the second guide, not a guide for GHIcons `2.0`.

| You are on | Upgrading to | Guide |
|---|---|---|
| `ghicons` `0.0.x` (the React package) | `0.1.0` | [MIGRATION_v1.md](MIGRATION_v1.md) |
| `ghicons` or `@ghicons/react` `0.1.x` | `0.2.0` | [MIGRATION_v2.md](MIGRATION_v2.md) |
| `ghicons` or `@ghicons/react` `0.2.x` | `0.3.0` | [MIGRATION_v3.md](MIGRATION_v3.md) |
| `ghicons` or `@ghicons/react` `0.3.x` | `0.4.0` | [MIGRATION_v4.md](MIGRATION_v4.md) |
| `ghicons` or `@ghicons/react` `0.4.x` | `1.0.0` | None: 1.0 has no breaking changes |

Check your version with `npm ls ghicons @ghicons/react`, start at the matching guide, and follow each later one in order. New installs need none of them.

Old guides are removed once nobody is on the version they migrate from; they remain in git history.
