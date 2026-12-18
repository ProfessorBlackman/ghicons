# Cultural Guidelines

Many of the symbols in GHIcons, Adinkra especially, are cultural heritage. An icon with a perfect drawing and the wrong name or meaning does real harm, and because the meanings ship in the registry, a mistake ends up on the website, in search and in every project that uses the package.

A currency sign or an institution's mark just needs to be accurate. The rules below are for symbols that carry cultural meaning.

## What to send

When you submit or request a symbol, please include:

1. Its name in the local language (for example, *Gye Nyame*), and an English name if there is one.
2. What it means, and where it comes from.
3. At least one reliable source. Wikipedia on its own isn't enough.
4. Any variations you know of, and why yours differs if it does.
5. A few search keywords, for people who don't know the Akan name.

You don't need to write any JSON. Put it in your pull request or issue and I'll add it to `metadata/<category>/<Name>.json`. The field rules are in the [icon specification](../blob/dev/docs/ICON-SPEC.md#authoring-metadata).

The validator enforces sourcing: a `meaning` or `note` without `references` fails, and a Wikipedia-only source gets flagged. If a reading is contested or regional, say so in `note`.

## Good sources

- Ghana Museums and Monuments Board
- National Commission on Culture, Ghana
- Asante Cultural Centre, Kumasi
- University of Ghana research archives
- Academic publications (JSTOR, Google Scholar)
- Recognised scholars such as Kofi Antubam and R. S. Rattray
- *The Adinkra Dictionary* by W. Bruce Willis

Wikipedia and image searches are fine for getting started, but cite something better.

## When a symbol has more than one meaning

Record every meaning you can find, not just the one you prefer. If they conflict, say so and cite each one. If you're unsure, ask on the pull request or issue.

## What's in scope

Besides Adinkra, I welcome national symbols, symbols from Ghana's other peoples (Akan, Ewe, Ga, Dagomba and others), and objects like Kente motifs, the okyeame staff and the Golden Stool. Symbols shared with neighbouring countries are welcome too, as long as the Ghanaian context is documented.

Sacred and ceremonial symbols are part of the cultural record, so they belong here, but please describe them with respect rather than as decoration. If you're unsure whether a symbol belongs, ask in [Discussions](../discussions/categories/icon-ideas) first.

## Checking the existing meanings

Every icon's meaning comes from published sources, but none of them have been checked yet by people who know the symbols first-hand. The [cultural review issue](https://github.com/ProfessorBlackman/ghicons/issues/21) lists every icon with what's recorded for it.

To review one, open a [cultural review](https://github.com/ProfessorBlackman/ghicons/issues/new?template=cultural_review.yml). Tell me whether the entry is right, and if it isn't, what it should say and how you know. Confirming that an entry is right is just as useful as correcting one. First-hand knowledge, from family, a palace or an adinkra workshop, is welcome; describe where it comes from in the sources field. A correction still needs a source I can cite, though.

You can use the same form to report a mistake at any time.

Questions go to [Discussions](../discussions). See also the [SVG Style Guide](SVG-Style-Guide) and [CONTRIBUTING.md](../blob/dev/docs/CONTRIBUTING.md).
