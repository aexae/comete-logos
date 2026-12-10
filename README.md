# @aexae/comete-logos

Bibliothèque des **logos produits Comète** sous forme de composants React. Les couleurs et le rendu light/dark sont pilotés par les design tokens `--logo-comete-*` de `@aexae/comete-design-tokens`.

## Installation

Le package est publié sur GitHub Packages. Configurer le registry dans un `.npmrc` :

```ini
@aexae:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_AUTH_TOKEN}
```

```bash
pnpm add @aexae/comete-logos
```

Peer dependencies : `react` (18 ou 19) et `@aexae/comete-design-tokens` (>=0.17.0).

## Utilisation

```tsx
import { Comete, OnTime, Bi } from "@aexae/comete-logos";
import "@aexae/comete-design-tokens/css";

<Comete size={48} />                                  // logo complet, appearance brand
<OnTime format="icon" size={32} />                    // icône seule
<Bi taglineAlign="column" appearance="inverted" />    // nom produit sur une 2e ligne
<CometeCompany size={48} />                           // logo de l'entreprise, avec la signature
<Comete format="wordmark" />                          // lettres seules, « o » typographique
```

La feuille de style est importée automatiquement par le barrel export : aucun import CSS supplémentaire n'est nécessaire. Elle reste accessible explicitement via `@aexae/comete-logos/styles`.

## Logos disponibles

| Composant | Entité | `LogoEntity` |
|---|---|---|
| `Comete` | Comète, le logiciel (ERP) — jamais de signature | `comete-software` |
| `CometeCompany` | Comète, l'entreprise — avec la signature | `comete-company` |
| `OnTime` | Comète On Time | `ontime` |
| `Link` | Comète Link | `link` |
| `Bi` | Comète BI | `bi` |
| `Mce` | Comète MCE | `mce` |
| `Academie` | Comète Académie | `academie` |
| `Club` | Comète Club, **déprécié** : utiliser `<EventLogo event="club" />` | `club` |
| `CafeComete` | Café Comète, **déprécié** : utiliser `<EventLogo event="cafe" />` | `cafe` |

### Registry dynamique

```tsx
import { logoRegistry, type LogoEntity } from "@aexae/comete-logos";

function EntityLogo({ entity }: { entity: LogoEntity }) {
  const Logo = logoRegistry[entity];
  return <Logo size={40} />;
}
```

## Props

Tous les logos partagent la même interface `LogoProps` :

| Prop | Type | Défaut | Description |
|---|---|---|---|
| `appearance` | `"brand" \| "neutral" \| "inverted" \| "black" \| "white"` | `"brand"` | Apparence visuelle (`inverted` = sur la surface contraire au thème, `black` et `white` = versions une couleur, set Figma ❖ Logo / Mono) |
| `format` | `"icon" \| "logo" \| "wordmark"` | `"logo"` | Icône seule, logo complet (icône + wordmark) ou wordmark seul (dessin Figma du wordmark, lettres avec un « o » en anneau, sans icône) |
| `taglineAlign` | `"none" \| "inline" \| "column"` | `"inline"` | Placement du nom de produit / de la tagline |
| `size` | `number` | `32` | Hauteur de rendu en pixels — la largeur suit proportionnellement |
| `colors` | `LogoColors` | — | Override de couleurs en inline (**fallback uniquement**, voir plus bas) |
| `className` | `string` | — | Classes CSS additionnelles |

Les autres props SVG sont transmises à l'élément `<svg>`.

### `taglineAlign`

- `none` — wordmark « comete » seul (viewBox 144×32), sans nom de produit
- `inline` — wordmark + nom de produit sur la même ligne
- `column` — nom de produit sur une seconde ligne, mis à l'échelle 0,6 et aligné à droite (viewBox 144×60). Sur `CometeCompany` (son défaut), affiche la signature *« logiciels de la sécurité privée »*

### Types exportés

`LogoProps` · `LogoEntity` (alias déprécié `LogoProduct`) · `LogoAppearance` · `LogoFormat` · `LogoTaglineAlign` · `LogoColors` · `LogoRegistry`

`LogoType` et `LogoSuffix` sont conservés en alias **dépréciés** de `LogoFormat` et `LogoTaglineAlign`.

## Theming

Les apparences appliquent la classe `.comete-logo--{appearance}`, qui mappe des variables internes vers les tokens de thème :

| Apparence | Texte / icône | Dégradé |
|---|---|---|
| `brand` | `--logo-comete-default` | `--logo-comete-gradient-{light,dark}` |
| `neutral` | `--logo-comete-neutral` | aplati sur `--logo-comete-neutral` |
| `inverted` | `--logo-comete-inverted` | `--logo-comete-gradient-{light,dark}` |
| `black` | `--black-100` | aplati sur `--black-100` |
| `white` | `--white-100` | aplati sur `--white-100` |

Le wordmark secondaire (« on time », « bi », …) utilise `--logo-comete-subtle` pour rester visuellement en retrait.

### Bascule light / dark

Le SVG embarque deux corps de comète (`.comete-logo__light` multi-tracés, `.comete-logo__dark` tracé compound `evenodd`), affichés selon le thème et l'apparence :

| Apparence | Thème clair | Thème sombre |
|---|---|---|
| `brand` | LightBody | DarkBody |
| `neutral` | DarkBody | DarkBody |
| `inverted` | DarkBody | LightBody |
| `black`, `white` | DarkBody | DarkBody |

Le thème est piloté par l'attribut `data-theme` sur un ancêtre (typiquement `<html>`), comme pour le reste de l'écosystème.

### Prop `colors` — fallback

À n'utiliser que si les CSS custom properties ne sont pas disponibles (emails, exports statiques, rendu hors thème). Les valeurs fournies sont appliquées en inline à la place des classes ; elles surchargent les mêmes custom properties, donc l'override cascade dans toutes les parties du logo.

```tsx
<Comete colors={{
  text: "#1E3661",
  icon: "#1E3661",
  gradientLight: "#FFF146",
  gradientDark: "#F8BF01",
  subtle: "#596B70", // optionnel
}} />
```

`subtle` colore le suffixe produit et la signature Comète. S'il est omis, le ton par défaut de l'apparence s'applique : `#596B70` (brand, sur fond blanc), `#224986` (neutral), `#B5C1C4` (inverted, sur fond navy). Un gris unique ne peut pas être lisible sur les deux surfaces.

Les valeurs par défaut (miroir du thème clair) sont exposées dans `src/fallbacks.ts`.

## Icône d'application et cartouche d'événement

```tsx
import { AppIcon, EventLogo } from "@aexae/comete-logos";

<AppIcon entity="ontime" />                // tuile 64, icône 40 (set Figma ❖ Logo / AppIcon)
<AppIcon entity="comete-software" size={48} />
<EventLogo event="club" />                 // contour bleu nuit, pour un fond clair
<EventLogo event="cafe" theme="dark" />    // pastille bleu nuit, pour un fond sombre
```

- `AppIcon` : `entity` (`AppIconEntity` : comete-software, ontime, link, bi, mce, academie, orca),
  `size` (côté de la tuile, 64 par défaut). Tuile en `--surface-default`, icône en apparence brand.
- `EventLogo` : `event` (`club` ou `cafe`), `theme` (`light` par défaut ou `dark`, selon le fond,
  indépendant du thème de la page), `size` (hauteur, 69 par défaut). Texte vectorisé exporté de
  Figma (`src/event-paths.ts`).

## Parties composables

Pour des compositions sur mesure, les briques internes sont exportées :

| Export | Rôle |
|---|---|
| `EntityIcon` | Icône comète seule |
| `EntityRootName` | Wordmark « comete » |
| `EntitySuffix` | Nom de produit (+ `getEntitySuffixMetrics` pour ses métriques) |

## Architecture

```
comete-logos/
├── src/
│   ├── logos/*.tsx           # 9 logos — entités (wrappers autour de LogoFrame)
│   ├── components/
│   │   ├── LogoFrame.tsx     # Composition icône + wordmark + suffixe/tagline
│   │   ├── EntityIcon.tsx
│   │   ├── EntityRootName.tsx
│   │   └── EntitySuffix.tsx
│   ├── wordmark-paths.ts     # Tracés SVG du wordmark
│   ├── tagline-paths.ts      # Tracés SVG des taglines
│   ├── layout-data.ts        # Métriques du layout column (échelle, transforms)
│   ├── fallbacks.ts          # Couleurs de repli hors tokens
│   ├── registry.ts           # Map LogoEntity → composant
│   ├── styles/logos.css      # Apparences → tokens + bascule light/dark
│   └── types.ts
└── dist/                     # Build ESM (tsup)
```

L'icône est superposée au wordmark via un offset `iconX` exprimé en unités de la viewBox du wordmark (144 unités = `size` × 4,5), ce qui garantit un alignement au pixel quelle que soit la taille.


## Commandes

```bash
pnpm build        # Bundle ESM (tsup) + copie de logos.css
pnpm typecheck    # Vérification TypeScript
pnpm lint         # Biome
pnpm lint:fix     # Biome avec auto-correction
pnpm clean        # Supprime dist/
```

`prepublishOnly` enchaîne `typecheck` → `lint` → `build`.

## Publication

Automatisée par la CI (`.github/workflows/publish.yml`) au push d'un tag `v*`, via le `GITHUB_TOKEN` d'Actions (`packages: write`), aucun PAT requis. `prepublishOnly` enchaîne typecheck, lint et build avant la publication. Les pré-releases (tag contenant `-`) sont publiées sous le dist-tag `alpha`.

```bash
# bump la version dans package.json, committer, puis :
git tag v0.12.5
git push origin main v0.12.5   # le tag déclenche le workflow Publish
```

## Stack

React 18/19 · TypeScript strict · ESM uniquement · tsup (splitting + treeshake) · Biome · Node ≥ 22

## Écosystème

| Package | Rôle |
|---|---|
| [`@aexae/comete-design-tokens`](https://github.com/aexae/comete-design-tokens) | Source des tokens `--logo-comete-*` |
| [`@aexae/comete-design-system`](https://github.com/aexae/comete-design-system) | Consommateur (composant `Logo`) |

## Licence

AGPL-3.0-only
