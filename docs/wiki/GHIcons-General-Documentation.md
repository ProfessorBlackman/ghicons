# GHIcons General Documentation

This page explains how GHIcons is put together and where to find things in this wiki.

## What GHIcons is

A collection of Ghanaian symbols for developers to use as icons. That's mostly Adinkra for now, plus the cedi sign and national emblems. Every icon is a single-colour 24×24 SVG that uses `currentColor`, and each one has a registry entry with its name, category and a meaning with sources.

## How it works

```text
svg/<category>/<Name>.svg + metadata/<category>/<Name>.json   (written by hand)
        ▼  validate → optimise → normalise → registry → generate
ghicons (SVGs + registry.json)        @ghicons/react (components)
```

I write the SVGs and the metadata by hand. Everything else, including the React components, is generated from them. That's why contributing an icon only takes an SVG, and contributing research only means editing one JSON file. Vue, Svelte, Web Components and Flutter packages would be more generators on top of the same files.

## Pages in this wiki

| Page | Read it if you want to… |
|---|---|
| [Home](Home) | find your way around |
| [How You Can Help](How-You-Can-Help) | pick a way to contribute, with or without code |
| [SVG Style Guide](SVG-Style-Guide) | draw or clean up an icon |
| [Cultural Guidelines](Cultural-Guidelines) | research a symbol and source its meaning |
| [Release Process](Release-Process) | understand versions and how releases reach npm |
| [Roadmap](Roadmap) | see what's done and what's next |
| [FAQ](FAQ) | get quick answers about using or contributing |

## Docs in the repository

The technical rules sit next to the code:

- [Icon specification](../blob/dev/docs/ICON-SPEC.md): what makes a valid icon. If this wiki and the spec ever disagree, the spec is right.
- [Contributing](../blob/dev/docs/CONTRIBUTING.md): how to submit an icon or a change
- [Usage](../blob/dev/docs/DOCUMENTATION.md): installing and using the packages
- [Architecture](../blob/dev/docs/ARCHITECTURE.md) and [Development](../blob/dev/docs/DEVELOPMENT.md): for working on the tooling
- [Migration](../blob/dev/docs/MIGRATION.md): upgrading from older versions
