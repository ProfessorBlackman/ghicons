# Migration v4 — `0.3.x` → `0.4.0`

## Fourteen icons are renamed to their usual spelling

These names misspelled the symbol, and the title, slug and file name all carried the misspelling with them. Each now uses the spelling its own references use (Willis, Arthur, adinkrasymbols.org). The drawings and meanings are unchanged.

| Before | After | Slug |
|---|---|---|
| `AkomaNtoso` | `AkomaNtoaso` | `akoma-ntoso` → `akoma-ntoaso` |
| `AnanseNtontan` | `AnanseNtentan` | `ananse-ntontan` → `ananse-ntentan` |
| `AniBereaEnsoGya` | `AniBereAEnsoGya` | `ani-berea-enso-gya` → `ani-bere-a-enso-gya` |
| `FuntunfunefuDenkyemfunefu` | `FuntumfunefuDenkyemfunefu` | `funtunfunefu-denkyemfunefu` → `funtumfunefu-denkyemfunefu` |
| `HyeWonHye` | `HyeWoNhye` | `hye-won-hye` → `hye-wo-nhye` |
| `MekyiaWo` | `MekyeaWo` | `mekyia-wo` → `mekyea-wo` |
| `Nkyimu` | `Nkyemu` | `nkyimu` → `nkyemu` |
| `NnampoPaBaanu` | `NnamfoPaBaanu` | `nnampo-pa-baanu` → `nnamfo-pa-baanu` |
| `Nokore` | `Nokware` | `nokore` → `nokware` |
| `Obohemmaa` | `Obohemaa` | `obohemmaa` → `obohemaa` |
| `OdoNyeraFieKwan` | `OdoNnyewFieKwan` | `odo-nyera-fie-kwan` → `odo-nnyew-fie-kwan` |
| `Osramnensoromma` | `OsramNeNsoromma` | `osramnensoromma` → `osram-ne-nsoromma` |
| `WoforoDuaPaa` | `WoforoDuaPaA` | `woforo-dua-paa` → `woforo-dua-pa-a` |
| `Wonsadamu` | `WoNsaDaMuA` | `wonsadamu` → `wo-nsa-da-mu-a` |

Rename the imports, slugs and file paths that use them:

```diff
- import { AkomaNtoso, Osramnensoromma } from '@ghicons/react';
+ import { AkomaNtoaso, OsramNeNsoromma } from '@ghicons/react';
```

```diff
- getIcon('akoma-ntoso');
+ getIcon('akoma-ntoaso');
```

```diff
- <img src="node_modules/ghicons/svg/Nokore.svg" alt="Truth">
+ <img src="node_modules/ghicons/svg/Nokware.svg" alt="Truth">
```

Search still finds every old spelling: most stay as aliases, and the three that differ only in spacing (`Osramnensoromma`, `AniBereaEnsoGya`, `HyeWonHye`) still match the new name.

## Aliases no longer repeat the icon's name (`ghicons`)

69 aliases only restated the icon's own name with spaces or different capitals (`AbeDua`: "Abe Dua"). They are removed, because search already matches the name and title. Many icons now have no `aliases` field. The field was always optional, so code that reads the registry should already handle it being absent. The validator now rejects such aliases.
