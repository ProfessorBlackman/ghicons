# FAQ

## Using GHIcons

**Which package should I install?**
`@ghicons/react` if you use React. Otherwise, or if you want the SVG files and the registry, install `ghicons`. (Before `0.1.0`, `ghicons` was the React package. The [migration guide](../blob/dev/docs/MIGRATION_v1.md) explains the change.)

**How do I use an icon?**

```tsx
import { GyeNyame } from '@ghicons/react';
<GyeNyame size={48} color="gold" />
```

```html
<img src="node_modules/ghicons/svg/GyeNyame.svg" alt="Gye Nyame">
```

The props are listed in the [usage docs](../blob/dev/docs/DOCUMENTATION.md#react).

**How do I change the colour?**
Icons use `currentColor`, so they take the colour of the text around them. In React you can also pass `color`. With a raw SVG, paste it inline: an `<img>` can't pick up your CSS colour.

**What's `registry.json` for?**
It lists every icon, so you can build search, an icon picker, docs or your own generator from it:

```js
// { version, count, categories, icons: [
//   { name, title, slug, category, viewBox, file,
//     meaning?, note?, keywords?, aliases?, references? } ] }
```

The first six icon fields are always there. Treat the rest as optional, since a new icon might arrive before its research does: `icon.meaning ?? icon.title`.

**Where do the meanings come from? How do I correct one?**
Every meaning cites its sources. About half rest on W. Bruce Willis's *The Adinkra Dictionary* or G. F. Kojo Arthur's *Cloth as Metaphor*, and most also cite adinkrasymbols.org. The flag, the Black Star and the cedi cite the Permanent Mission of Ghana to the UN and the Bank of Ghana. Nobody who knows the symbols first-hand has checked them yet, and a few rest on a single website. To correct one, edit `metadata/<category>/<Name>.json`, or open an issue with the fix and your source. The [Cultural Guidelines](Cultural-Guidelines) have more.

**What happened to `registry.generated`?**
It was renamed to `registry.count` in `0.2.0`. See [MIGRATION_v2.md](../blob/dev/docs/MIGRATION_v2.md).

**My icon isn't showing up.**
Make sure you're importing from `@ghicons/react`, not `ghicons`. Check the spelling of the name (`GyeNyame`, in UpperCamelCase), and that the icon is in the [gallery](https://ghicons.methuselah.site/icons). Some Adinkra names changed spelling in `0.4.0`, so an older tutorial might use the old one. If it's still broken, please [file a bug](../issues/new?template=bug_report.yml).

**Is it free?**
Yes. It's MIT licensed, and that includes commercial use.

## Contributing

**The symbol I want isn't there.**
[Request it](../issues/new?template=icon_request.md) with its name, its meaning and a reference image. Or draw it yourself and open a pull request.

**How do I submit an icon?**
Read the [icon specification](../blob/dev/docs/ICON-SPEC.md) and the [SVG Style Guide](SVG-Style-Guide), then follow [CONTRIBUTING.md](../blob/dev/docs/CONTRIBUTING.md). You only need to supply the SVG.

**I only have a PNG or JPEG.**
[Attach it to an issue](../issues/new?template=icon_submission_non_svg.md) and a volunteer will convert it and credit you. You can also convert it yourself with [Inkscape](https://inkscape.org) or [Vectorizer.ai](https://vectorizer.ai).

**My SVG failed validation.**
The Summary tab of the failed check shows what went wrong. It's usually a hardcoded `fill`, a `viewBox` other than `0 0 24 24`, or a file name that isn't UpperCamelCase. Validation runs over the whole collection, so if an icon you didn't touch fails, let me know.

**I'm not a developer. Can I still help?**
Yes. Research, design, reviewing and converting images all help. If you know these symbols, the most useful thing right now is checking the meanings that are already recorded. See [How You Can Help](How-You-Can-Help).

**Can I add symbols from other West African countries?**
Yes, if the symbol is also used in Ghana and you can document that. See the [Cultural Guidelines](Cultural-Guidelines).

**An icon is named or drawn wrong.**
Open an issue titled `[Cultural Accuracy] IconName` with a reliable source, or fix it directly in `metadata/<category>/<Name>.json`. A wrong or vague meaning counts too, since it ends up in every project that uses the registry.

**How do I claim an issue?**
Comment on it and I'll assign it to you. If you can't finish it, just say so in a comment.

Anything else? Ask in [Q&A](../discussions/categories/q-and-a).
