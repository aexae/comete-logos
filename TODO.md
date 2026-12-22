# TODO

## Mono, AppIcon, Events (09/12/2026, 0.16.0)

- ~~**Entités `club` et `cafe` en double**~~ (dépréciées en 0.17.0, retrait à la prochaine majeure) : elles se dessinent en wordmark « comète » + suffixe, alors que Figma n'a plus que le cartouche ❖ Logo / Events. Déprécier ces entités au profit d'`EventLogo`, ou les retirer à la prochaine version majeure.
- **Contour du cartouche dark lié à `border/inverted` dans Figma** : en thème sombre il devient gris foncé sur la pastille bleu nuit. Le relier à `white/100` dans Figma, comme le texte.
- **Texte d'`EventLogo` figé** : les noms sont des tracés exportés. Un nouvel événement demande un export Figma et une entrée dans `EVENT_NAME_PATHS`. Aucun script ne réexporte les tracés.
- **`placeholder` absent du code** (toujours) : Mono a une variante `entity=placeholder`, pas le paquet.
- **En-tête « Auto-generated » de `logos.css`** : aucun générateur n'existe dans le dépôt, le fichier est édité à la main. Corriger l'en-tête ou versionner le générateur.
- **Pas de test** dans le paquet : les nouveaux composants ne sont vérifiés que par le build, le typage et un rendu visuel ponctuel.

## Logo template placeholder client (02/12/2026)

- **[Fait le 02/12/2026]** Variantes `entity=placeholder` intégrées aux sets Light, Dark et Mono, avec la variable dédiée `logo/placeholder/default`.
- **Frame de revue à supprimer** : `21508:800` (y=4334) ne sert plus. Elle utilise encore `logo/comete/subtle`.
- **Token absent du code** : `--logo-placeholder-default` n'existe pas encore dans `comete-design-tokens` (`tokens/theme/light.json` → `{cool-grey.600}`, `dark.json` → `{cool-grey.200}`). Tant qu'il manque, le code syntax Figma pointe vers une variable CSS inexistante.
- **Libellé orca mal nommé** : dans « Variant labels », le bloc orca s'appelle `labels · academie` (`19686:4527`). Il fait doublon de nom avec le vrai bloc académie.
- **AppIcon placeholder (13/12/2026)** : la tuile utilise le fond `surface/default` des autres AppIcons, alors que l'icône placeholder est grise. Sur un écran d'accueil ou un dock sombre, le contraste reste à vérifier. Par ailleurs, le groupe masqué « gabarit des appicons » (`21111:6654`) traîne dans le conteneur du set : à supprimer s'il ne sert plus.
- **Library à publier** : les nouvelles variantes et la variable ne seront visibles dans les fichiers consommateurs qu'après publication de la librairie Figma. Lancer l'audit des contraintes avant.
- **Code non aligné** : le paquet ne connaît pas d'entité `placeholder` (`src/types.ts`, `layout-data.ts`, chemins SVG). Si le template doit sortir côté React, il faudra exporter les vecteurs et ajouter l'entité.
- **Contraste Light** : #596B70 sur blanc fait environ 5,6:1, donc lisible. En revanche, sur les fonds gris clairs des bases de démo, le placeholder peut paraître terne. À vérifier en situation.
- **Risque produit** : un placeholder « Votre logo » oublié en production ferait mauvaise impression chez un client. Piste : ne l'autoriser que dans les environnements de démo, ou afficher un avertissement en dev.

## Régression Auto Layout sur les logos Figma (27/11/2026)

- **Angle mort de l'audit** : `tools/audit-figma-constraints.mjs` (l. 93) ignore les enfants d'un parent Auto Layout. C'est pour ça que la régression (27 composants remis en Auto Layout) est passée sans alerte. Piste : faire échouer l'audit dès qu'un composant logo, ou un frame non-instance à l'intérieur, a `layoutMode !== "NONE"`.
- **Prévenir les retours en arrière** : la décision « SCALE/SCALE, pas d'Auto Layout » (09/11) ne figure pas dans le fichier Figma. Piste : l'écrire dans la description des component sets ou dans le bloc « Usage rules », et lancer l'audit avant chaque publication de la librairie.
- **[Résolu le 27/11/2026 par Axel]** Vérifié : plus aucune instance des logos Dark ne pointe vers le set supprimé. Historique de l'entrée : **Component set supprimé mais encore utilisé** : tout le set `_Code parts / <LogoProductRootName>` (`19205:21305`, 12 variantes) a été supprimé du canvas après le 06/11 : il n'a plus de parent. Figma le garde uniquement parce que des instances y pointent encore, dont 12 dans les logos Dark (variante `appearance=neutral, type=logo, theme=dark`, `19205:21315`, racine en Auto Layout). Aucun lien direct ne permet d'y accéder. Piste : depuis une instance (ex. `19570:18712`), clic droit → « Restaurer le composant principal », ou faire pointer ces instances vers le master `_LogoEntityRootName` correspondant.
- **Slot en Auto Layout** : les parts `_LogoEntityRootName` (`2890:48504`, `2890:48510`, `2892:50632`) contiennent une instance `Slot` en Auto Layout horizontal, et leur racine est en `MIN/MIN`. Dans les logos actuels, le slot est remplacé par l'icône, donc rien ne casse. Une instance utilisée sans ce remplacement ne se mettrait pas à l'échelle correctement.

## Peer tokens `>=0.17.0` (19/11/2026)

- Plage ouverte sans borne haute : une version des tokens qui renommerait ou supprimerait les tokens consommés par ce paquet ne serait plus signalée à l'installation. Piste : un test qui vérifie, contre la dernière version des tokens, que chaque `var(--…)` émise existe.
- À publier (patch) puis `pnpm update -r "@aexae/*"` dans comete-design-system pour faire disparaître l'avertissement.
- **[Résolu le 04/12/2026]** `tools/audit-figma-constraints.mjs` est versionné et formaté : `pnpm lint` passe à nouveau en local.

## Contraintes de redimensionnement des logos (06/11/2026)

### Resolu (06/11/2026) — contraintes Figma mises en SCALE/SCALE

- **Contraintes Figma non SCALE/SCALE (logos qui cassaient au redimensionnement).**
  Etat initial : ~790 noeuds de contenu avec des contraintes autres que
  SCALE/SCALE (motif dominant `CENTER/SCALE`) sur la page "❖ Logo". Resultat :
  redimensionner une instance deformait le dessin.
  - **Corrige** via le serveur MCP officiel Figma (`use_figma`) : 848 noeuds
    (8 sets de la page Logo) + 474 noeuds (masters de geometrie
    `_Code parts / <LogoProduct*>` sur une autre page, que les logos Dark
    instancient). Audit REST final : **0** noeud non-scale sur les 8 sets.
    Test visuel : logo `ontime` redimensionne x5 sans deformation.
  - Outils : `tools/audit-figma-constraints.mjs` (re-verification) et
    `tools/figma-fix-logo-constraints.js` (correctif rejouable).
  - Rollback possible via l'historique de versions Figma.

### Tranche (09/11/2026) — on reste en SCALE/SCALE, pas d'Auto Layout

- **Contraintes SCALE/SCALE vs Auto Layout.** Arbitre : on garde SCALE/SCALE.
  Raison : Auto Layout ne met pas le contenu a l'echelle, il le reagence (gaps,
  alignement, hug/fill). Il aurait regresse le redimensionnement proportionnel au
  coin, qui est justement le comportement demande au depart. SCALE/SCALE reste la
  bonne mecanique pour « conserver les proportions au resize ». Piste fermee.

### Non concerne — paquet npm deja conforme

- Le paquet `@aexae/comete-logos` (composants React SVG) est **deja** correct :
  chaque `<svg>` a un `viewBox`, `width`/`height` sont verrouilles sur le ratio
  du viewBox (`width = size * vbWidth / vbHeight`), aucun
  `preserveAspectRatio="none"`, aucun `.svg` brut livre. Redimensionne via la
  prop `size`, un logo ne peut pas se deformer. Aucune correction code requise.

### Faiblesses connexes relevees (hors demande stricte)

- **Robustesse face aux overrides CSS cote consommateur.** Chaque `<svg>` fixe
  `width` ET `height` en pixels, et la composition du logo complet est verrouillee
  au pixel (offset d'icone `iconLeftPx` en px absolus). Si une app force une
  largeur CSS seule (`width: 100%; height: auto`) ou place le logo dans une cellule
  flex/grid qui l'etire, le logo ne suit pas le conteneur (il reste cale sur
  `size`) et un override partiel cree un letterboxing. Non bloquant (le
  redimensionnement supporte est la prop `size`), mais a documenter cote DS si des
  apps redimensionnent via CSS.
- **Pas de garde automatique sur la coherence ratio/viewBox cote code.** Les
  metriques (`width`/`height` des SuffixConfig, WORDMARK/TAGLINE natural vs
  viewBox) sont saisies a la main. Une faute de frappe passerait les tests
  (aucun test ne verifie que le ratio declare egale le ratio du viewBox).
  Envisager un test unitaire de non-regression.

## Dépendances et Renovate (évaluation du 04/12/2026)

Ticket Jira : PUIX-108.

- [ ] **Peer `@aexae/comete-design-tokens >=0.17.0` sans borne haute** : Renovate ne signalera rien, puisque toute version satisfait la plage. Un renommage cassant ne serait détecté nulle part.
- [ ] **`fix_variations.py` à la racine, hors de `tools/`** : il n'est couvert par aucun gestionnaire de dépendances.
- [ ] **Renovate inactif dans le design system** : le préalable à tout déploiement. Cause probable : app non installée, ou pas d'accès au registre privé `npm.pkg.github.com` (il faut un `hostRules` avec un PAT classique `read:packages`, chiffré).
- [ ] **Preset partagé** : une seule config pour les 5 dépôts (planification hebdo, devDependencies non majeures groupées et fusionnées automatiquement si la CI passe, majeures manuelles, `minimumReleaseAge` de 3 jours, `helpers:pinGitHubActionDigests`, `lockFileMaintenance` mensuel). La fusion automatique suppose une CI obligatoire sur `main`, ce qui reste à vérifier.
- [ ] **Actions GitHub non épinglées par SHA** (`@v5`) : c'est un risque pour la chaîne d'approvisionnement, surtout dans `publish.yml` qui détient le jeton de publication.
