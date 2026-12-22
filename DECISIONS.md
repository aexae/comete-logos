# Decisions

## 13/12/2026 : placeholder ajouté au set ❖ Logo / AppIcon

- **Décision** : nouvelle variante `entity=placeholder` (`22142:723`) dans `❖ Logo / AppIcon`, construite comme les autres. C'est un clone de la variante orca : tuile 64×64 au fond `surface/default`, rayon 14, sans Auto Layout. Elle contient une instance de `entity=placeholder, appearance=brand, format=icon, align=none` du set Light, en 40×40 centrée et SCALE/SCALE. La couleur vient donc de `logo/placeholder/default` et suit la source unique du set Light.
- **Mise en page** : le set était en largeur fixe (592), ce qui coupait la nouvelle tuile. Il est passé en largeur ajustée au contenu (658). La légende liste maintenant `orca` (qui manquait) et `placeholder`.

## 10/12/2026 : `club` et `cafe` dépréciés (0.17.0)

- **Demande** (Axel) : déprécier les deux variantes. Le Club et le Café sont des événements, leur logo est le cartouche `EventLogo`.
- **Décision** : entités `club` et `cafe` de `LogoEntity` et composants `Club` et `CafeComete` marqués `@deprecated`, toujours rendus. Retrait à la prochaine version majeure.

## 09/12/2026 : Mono, AppIcon et Events dans le paquet (0.16.0)

- **Demande** (Axel) : les sets Figma ❖ Logo / Mono, ❖ Logo / AppIcon et ❖ Logo / Events doivent exister dans Storybook, donc dans le paquet.
- **Mono** : deux apparences de plus, `black` et `white` (même nom que la propriété Figma `appearance`). Une seule couleur, dégradé compris, corps plein dans les deux thèmes. Primitives `--black-100` et `--white-100`, comme dans Figma.
- **AppIcon** : composant `AppIcon` (`entity`, `size`). Tuile carrée en `--surface-default`, icône brand de l'entité à 40/64, d'après les variantes Figma (tuile sans arrondi). Pas de variante `placeholder` ni de format icône nue : ceux-là restent `format="icon"` des logos.
- **Events** : composant `EventLogo` (`event`, `theme`, `size`). `theme` reprend la propriété Figma et désigne le fond sur lequel le cartouche est posé, pas le thème de la page. Texte vectorisé exporté de Figma (`src/event-paths.ts`). Le contour de la variante dark est blanc (`--white-100`) : Figma le lie à `border/inverted`, gris foncé en thème sombre.
- Les entités `club` et `cafe` des logos (wordmark + suffixe) restent en place : elles ne correspondent plus au set ❖ Logo / Events, voir TODO.

## 02/12/2026 : logo placeholder intégré aux sets ❖ Logo (Light, Dark, Mono)

- **Validation** : Axel a validé le template après avoir ajusté l'alignement du wordmark dans la frame de revue : conteneur avec padding-top, wordmark à x=38 et y=8,03 dans un logo de 140×32.
- **Décision** : nouvelle valeur `entity=placeholder` dans les trois sets, avec 8 variantes par set (24 en tout). Formats : `logo/inline` 140×32, `logo/column` 140×49,66 (baseline ramenée à 140 de large), `wordmark/none` 102×32, `icon/none` 32×32. Apparences brand et neutral pour Light et Dark, black et white pour Mono.
- **Scalable** : la géométrie ajustée a été recopiée en positions absolues, sans Auto Layout, avec SCALE/SCALE sur tous les calques. L'instance `Icon/Security` masquée de la frame de revue n'a pas été reprise. Test : instance agrandie ×3, tous les calques à ×3 (instance supprimée ensuite).
- **Token** : nouvelle variable Figma `logo/placeholder/default` (`VariableID:21512:800`, collection `semantics`), alias de `cool-grey/600` en light et de `cool-grey/200` en dark. Scope `SHAPE_FILL`, code syntax `var(--logo-placeholder-default)`. Le placeholder ne dépend donc plus de `logo/comete/subtle`. Brand et neutral utilisent le même token. Mono reste sur `black/100` et `white/100`.
- **Mise en page** : les sets ont été agrandis (2283 → 2540), ainsi que le fond sombre du set Mono. Un bloc `labels · placeholder` a été ajouté à la colonne « Variant labels ». La frame de revue a été descendue à y=4334 pour ne plus chevaucher le bloc Components.

## 02/12/2026 : logo template neutre (placeholder client) proposé dans Figma, en attente de validation

- **Contexte** : les bases de démo ont besoin d'un logo neutre à la place du logo de la société cliente.
- **Décision (proposition)** : frame de revue séparée `🧪 Logo template (placeholder client) — à valider` (`21508:800`), page « ❖ Logo », sous le bloc Components. Elle n'est pas encore intégrée aux sets Light/Dark/Mono, Axel doit d'abord la valider.
- **Dessin** : icône carré arrondi 32×32 (rayon 8) avec un rond évidé au centre. Wordmark « Votre logo » et baseline « VOTRE BASELINE » en Poppins vectorisée. Gabarits alignés sur l'existant : inline 142×32, column 142×48, wordmark 102×32, icon 32×32. Contraintes SCALE/SCALE, pas d'Auto Layout dans les logos (décisions du 09/11 et du 27/11).
- **Couleurs** : variable `logo/comete/subtle` pour Light et Dark (#596B70 / #D8DEDF selon le mode), `black/100` et `white/100` pour Mono. Un gris neutre évite qu'on confonde le placeholder avec une marque Comète.

## 27/11/2026 : Auto Layout retiré des logos Figma, retour au SCALE/SCALE

- **Contexte** : certains logos de la page « ❖ Logo » (ex. MCE) ne se redimensionnaient plus proportionnellement. 27 composants (Link wordmark, MCE logo, Académie wordmark, sur Light/Dark/Mono) avaient été remis en Auto Layout depuis le 09/11 (ids `19570:*` et `19216:*` récents), et le RootName de MCE était en `CENTER/SCALE`. Dans un frame Auto Layout, les contraintes sont ignorées : le logo ne suit pas le redimensionnement.
- **Décision** : appliquer la décision du 09/11/2026 à ces composants. Auto Layout retiré (`layoutMode = NONE`, positions et tailles conservées) et contraintes SCALE/SCALE posées sur tous les calques, comme le logo de référence `comete (company)` (`19205:20037`).
- **Exécuté via MCP Figma** : 215 composants parcourus (sets Light, Dark, Mono, AppIcon, Events). 27 Auto Layout retirés, 47 contraintes corrigées, 0 erreur. Recontrôle : 0 calque non-scale, 0 Auto Layout restant. Test : une instance MCE agrandie ×3 garde ses proportions (instance supprimée ensuite). L'historique de versions Figma permet de revenir en arrière.
- **Suite, même jour** : Axel a supprimé la dépendance des logos Dark au set supprimé `_Code parts / <LogoProductRootName>` (`19205:21305`). Contrôle : 0 instance des logos Dark ne le référence encore. Le set reste hors canvas et n'est plus utilisé par les logos.

## 19/11/2026 : peer `@aexae/comete-design-tokens` élargi à `>=0.17.0`

- **Décision** : la peer dependency passe de `^0.17.0` à `>=0.17.0` (package.json et README).
- **Raison** : en 0.x, `^0.17.0` ne couvre que 0.17.x. Le design system installe les tokens 0.23.0, d'où un avertissement « unmet peer » à chaque `pnpm install`. Le paquet ne dépend que de l'existence de ses tokens de couleur, présents depuis 0.17.0.
- **Publié le 25/11/2026** en 0.15.1 (tag `v0.15.1`), à la demande d'Axel. Le code généré et le lockfile sont inchangés.

## 06/11/2026 : audit des contraintes de redimensionnement des logos

- **Contexte** : demande de verifier que tous les logos ont des contraintes
  valides (scale/scale) et ne cassent jamais au redimensionnement.
- **Constat** :
  - **Paquet npm** (composants React SVG) : deja conforme. `viewBox` partout,
    `width`/`height` verrouilles sur le ratio du viewBox, pas de
    `preserveAspectRatio="none"`, pas de `.svg` brut. Aucune deformation possible
    via la prop `size`. Aucune correction.
  - **Source Figma** (page "❖ Logo") : cassee. ~700 noeuds de contenu avec des
    contraintes autres que SCALE/SCALE (dominant `CENTER/SCALE`). Les composants
    ne sont pas en Auto Layout, donc les contraintes pilotent le redimensionnement :
    tirer un coin déforme le dessin.
- **Decision** :
  - Correctif applique directement dans Figma via le **serveur MCP officiel**
    (`use_figma`, API Plugin), a la demande explicite d'Axel. L'API REST Figma
    etant en lecture seule, elle n'a servi qu'a l'audit.
  - Correctif minimal (SCALE/SCALE) retenu plutôt qu'une refonte Auto Layout,
    conformément a la demande ("scale/scale"). La piste Auto Layout reste
    consignee dans TODO.md pour arbitrage design.
  - Outils conserves dans le repo : `tools/audit-figma-constraints.mjs` (audit
    lecture seule reproductible) et `tools/figma-fix-logo-constraints.js`
    (correctif rejouable via plugin "Scripter", en secours).
- **Execute le 06/11/2026** (via MCP officiel) :
  - Passe 1 (8 sets de la page "❖ Logo") : 848 noeuds mis en SCALE/SCALE. 259
    "erreurs" attendues = vecteurs dans des instances (non surchargeables), qui
    héritent de leurs masters.
  - Passe 2 (vrais masters de geometrie, sur une autre page) : les logos Dark
    instancient `_Code parts / <LogoProductIcon|RootName|Suffix>`
    (`19205:21110`, `19205:21305`, `19205:21347`) dont les vecteurs ne sont pas
    surchargeables depuis une instance. 474 noeuds mis en SCALE/SCALE, 0 erreur.
  - **Verification** : l'audit REST tombe a **0** noeud non-scale sur les 8 sets
    (Light/Dark/Mono/AppIcon/Events + `_LogoEntity*`). Test visuel : instance
    `ontime` logo inline redimensionnée x5 (286x32 -> 1430x160), ratio inchangé
    (8.9375), aucune deformation ; instance de test supprimée.
  - Historique de versions Figma disponible pour rollback si besoin.

## 09/11/2026 : SCALE/SCALE conserve, pas de passage en Auto Layout

- **Contexte** : demande d'evaluer le passage des logos en Auto Layout (piste
  laissée ouverte dans TODO.md le 06/11/2026).
- **Constat** : Auto Layout ne met pas le contenu a l'echelle, il le reagence
  (gaps, alignement, hug/fill). Tirer un coin d'un frame Auto Layout redistribue
  l'espace au lieu de scaler proportionnellement. Cela aurait regresse le
  comportement de redimensionnement au coin corrige la veille (SCALE/SCALE).
- **Decision** : on **garde SCALE/SCALE** sur tous les logos, pas de refonte
  Auto Layout. SCALE/SCALE est la mecanique Figma correcte pour conserver les
  proportions au redimensionnement, qui etait la demande initiale. La piste Auto
  Layout (gain cote composition/maintenance uniquement) est fermee.
