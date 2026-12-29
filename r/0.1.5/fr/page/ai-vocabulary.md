# Vocabulaire IA

**Agents IA : lisez `@hxbl/page/ai/vocabulary.json` (installé à
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) avant d'écrire, réviser ou corriger
du code de page, et suivez la liste de contrôle du flux de travail dans `AGENTS.md` du paquet.** Lorsque les
indications IA sont activées, le runtime journalise un message d'indication renvoyant au
vocabulaire à chaque validation ou rendu.

Le vocabulaire de page est fourni sous forme d'actif JSON simple :

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Il est disponible sans exécuter la bibliothèque et sans dépendre des exports d'exécution. Le JSON est l'unique artefact IA : rien du vocabulaire n'est exporté au runtime.

## Forme du manifeste

| Champ | Contenu |
| --- | --- |
| `version` | Version du paquet qui a produit le manifeste. |
| `description` | Résumé en un paragraphe du DSL. |
| `guide` | Comment lire le fichier : règles d'arbre, orthographe des nœuds, groupes DOM et infobulle, gestion des éléments, recherche des types, applicabilité des props partagées, omission des valeurs par défaut, modèles de superposition et tableau `patterns`. |
| `example` | Une expression de page complète et valide. |
| `nodes` | Une entrée par type de nœud, dans l'ordre d'enregistrement. |
| `wrap_nodes` | Enveloppes au niveau de la page (`page.flex`, `page.grid`) et leurs fabriques. |
| `types` | Noms de types partagés (`HxGap`, `HxColor`, `HxGridColumns`, ...) avec leurs valeurs autorisées. |
| `bases` | Par type d'élément rendu : noms d'`attrs` transmis tels quels et noms de gestionnaires `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Lignes du catalogue de nœuds (`area`, `node`, `role`). |
| `composition` | Exports composés uniquement et leur rôle. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Quatre exemples de page complets `design` JSON -> `dsl` (liste, détail/édition, formulaire de création, tableau de bord). |
| `skill_materialization` | Conseils pour matérialiser les patterns/références en compétences de projet hôte. |

Chaque entrée de `nodes` possède :

- `type` — le discriminateur `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — le rôle du nœud en une phrase.
- `element` — clé dans `bases` nommant les attributs et événements de l'élément rendu ; les nœuds qui rendent des composants arbitraires (tels que `rc`) l'omettent et documentent leurs propres champs.
- `fields` — la liste des champs du nœud. Chaque champ porte exactement un de `required: true` ou `optional: true`, plus `type`, éventuellement `values` (valeurs littérales autorisées), `default`, `defaultConfig` et `description`.
- `authoring` — comment le nœud est rédigé dans le code :
  - `factories` — noms de constructeurs/fabriques (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — convention d'appel et arguments requis.
  - `notes` — règles de variantes et nuances des composants.
  - `wraps` — nom de l'entrée `wrap_nodes` qui s'applique à ce nœud, le cas échéant.
  - `examples` — le même nœud, de l'appel minimal à l'appel complet, dans l'ordre.

Les champs sans `type` répertorié utilisent la chaîne décrite par `type` ; lorsque `type` correspond à une clé de `types`, cette entrée liste les valeurs autorisées. Un `default` est la valeur utilisée lorsque le champ est omis, et `defaultConfig` nomme l'entrée `configHx*` / `HxSettings` qui peut remplacer cette valeur par défaut. Omettez les champs dont la valeur effective égale la valeur par défaut.

## Règles de lecture

Règles clés du champ `guide` :

- Une page est un nœud racine unique : `$hx-flex` ou `$hx-grid`. Les nœuds sont des objets avec `$nodeType` et les champs listés sous `nodes` ; les enfants s'imbriquent via `$children`, toujours écrit en dernier. Les conteneurs sont `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` et `drawer` ; `tabs` et `table` portent à la place le contenu de page imbriqué dans leurs champs.
- Les constructeurs prennent les options parentes en premier et les enfants en dernier ; l'une ou l'autre partie peut être omise lorsqu'elle est valide. Les fabriques à contenu initial conservent l'ordre de leurs champs (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Les nœuds JSON simples utilisent `$nodeType` et `$children`, jamais `type`/`children`.
- Les valeurs de contenu dans `$children` et les emplacements de contenu acceptent des chaînes non vides, des nombres, des éléments React, des nœuds de page ou des tableaux ; les chaînes vides, `null`, les booléens et les objets simples sont rejetés. Les éléments React passent inchangés et ne sont ni traduits ni sérialisés. Les nœuds de contenu de cellules de tableau reçoivent la ligne comme `$model`, tandis que les nœuds de titre d'en-tête/tri/filtre de tableau n'héritent pas du modèle du tableau.
- Extension style et mise en page : props de tokens uniquement (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, colonnes de grille 12/15/16) ; `paddingY` est masqué sur flex/grid/box (utilisez `paddingT`+`paddingB`) ; les valeurs exactes passent par les slots `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) ou du CSS non layerisé ; les marges numériques -10..10px passent par `$attrs` `data-hx-margin-t/r/b/l` ; le placement de grille est en base 1, 1..16, uniquement sur les enfants directs HxGrid, avec `gridColumnSpan` explicite.
- Intégration hôte : la référence `api.json` couvre HxRoot/la pile de providers, HxSettings/configHx*, les hooks exportés, les utilitaires, les plugins de calendrier et les composants de sélection de tableau ; ne dépendez pas de la documentation externe ni du code source.
- Livraison de bout en bout : suivez `spec-or-chat-to-page-delivery-workflow` (calibrer l'audience -> clarifier avec valeurs par défaut -> JSON de conception -> implémenter -> valider -> vérification visuelle -> livrer avec hypothèses).
- Les props de composant se trouvent au niveau supérieur. `$attrs`, `$style`, `$events` et `$tooltip` sont séparés. `$attrs` accepte un objet (y compris les fonctions `data-*` réactives et le tableau `emptyValued`) ou un tableau de chaînes de noms d'indicateurs à chaîne vide ; les noms d'attributs et d'événements disponibles viennent de `bases[element]`. Les composants génèrent leurs propres attributs `data-hx-*` ; ceux-ci sont gérés en interne et ne doivent pas être écrits via `$attrs`.
- Les champs préfixés par `$` se lient au modèle réactif : `$model` est l'objet, `$field` le chemin ; `$visible`, `$disabled` et `$readonly` acceptent les formes booléenne, fonction ou moniteur ; `$change` accepte des règles renvoyant `'repaint'` ; `$check` est une règle de validation avec `on`, `handle` et `scopes` optionnel ; `$label`/`$labelTooltip`/`$labelBox` sont rendus via `HxWithLabel`.
- `$model` se propage à travers les conteneurs `flex`, `grid`, `box`, `panel`, `tabs` et `basic` (en résolvant d'abord le `$field` propre au conteneur) ; les nœuds descendants peuvent omettre `$model`. Un `$model` enfant explicite remplace l'héritage. Le contenu de superposition reçoit le modèle transmis à `context.overlay.show(id, model)`.
- Les props partagées sont appliquées sélectivement par nœud. Consultez les `fields` propres au nœud ; ne supposez pas qu'une prop commune existe sur tous les nœuds.
- Les nœuds de superposition sont des modèles enregistrés par un `id` unique. Les raccourcis de handle nommés utilisent le nom de la méthode comme id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`) ; les appels directs aux préréglages exigent un `id` explicite. Déclenchez avec `context.overlay.show(id, model)` ; masquez avec `context.overlay.hide(instanceHandle, callback?)` ou `findClosestHxOverlayInstance(context)?.hide(...)` dans le contenu de superposition.
- Les gestionnaires d'événements et les fonctions des props `$` sont du code, pas du JSON. Les gestionnaires reçoivent `(event, model, context)`.
- Les styles propres à un scénario sont des crochets `data-hx-*` à activer explicitement et transmis via `$attrs` (par exemple `data-hx-label-input-embed` avec `data-hx-label-input-prefix`/`-suffix` et `data-hx-label-svg-icon`) ; voir le motif `scenario-specific-style-hooks`.
- Runtime : importez `@hxbl/components/hx-components.css` une fois dans l'entrée de l'application. `validatePage(tree)` renvoie un collecteur ; appelez `.result()` pour obtenir `{valid, errors}`. `renderRoot` enveloppe dans `HxRoot`, `renderPage` rend sans lui, et les arbres invalides renvoient un élément d'erreur `<pre>`. La validation et le message de console d'indication IA `[hx-page]` sont activés en développement et désactivés en production, et peuvent être remplacés par `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` restaure la valeur par défaut) ; voir la rubrique de référence `runtime`.
- N'inventez pas de champs non répertoriés. Dans le code, construisez les nœuds avec l'une des `authoring.factories` en utilisant `authoring.call` ; en JSON simple, émettez directement les objets de nœud avec `$nodeType`.

## Motifs recommandés

`patterns` liste les capacités natives HX avec des exemples concrets. Les entrées sont :

| Motif | Quand l'utiliser |
| --- | --- |
| `reactive-model-and-inherited-binding` | Construire des formulaires ou des pages modifiables qui lisent et écrivent des données réactives de l'application. |
| `native-check-validation-and-label-wrapper` | Un champ de formulaire a besoin d'un libellé, d'un marqueur/infobulle obligatoire et de messages de validation en ligne. |
| `form-value-conversion-and-commit` | Les valeurs du modèle stocké diffèrent de la forme des valeurs affichées, ou les contrôles ont besoin d'un moment de validation personnalisé. |
| `form-submit-and-check-dispatch` | Soumettre un formulaire, sauvegarder une superposition ou lancer une validation limitée après avoir lié des champs avec `$check`. |
| `reactive-visibility-disabled-readonly` | Des champs, sections ou actions dépendent d'autres valeurs du modèle sans remonter les composants. |
| `native-tooltip-and-label-tooltip` | Expliquer un contrôle ou une annotation au survol. |
| `overlay-templates-and-context` | Afficher des dialogues, tiroirs, confirmations, alertes ou toasts. |
| `data-table-with-criteria` | Rendre des listes avec tri, filtrage, recherche floue, pagination ou actions de pied de page. |
| `table-nested-and-group-rows` | Un tableau a besoin de lignes de détail extensibles sous les lignes de données, de lignes de résumé/groupe ou de colonnes figées. |
| `table-inline-add-and-bulk-removal` | Un tableau a besoin de création de ligne en ligne ou de suppression groupée intégrée avec des cases à cocher de sélection. |
| `dynamic-option-controls` | Une liste déroulante, multi-sélection, groupe de cases/radios ou libellé d'option en lecture seule a besoin d'options statiques, asynchrones ou dépendantes. |
| `layout-containers-and-model-propagation` | Composer des cartes, sections de page, grilles ou formulaires à onglets. |
| `native-dom-groups-and-events` | Un nœud a besoin d'attributs HTML, de CSS en ligne, de gestionnaires d'événements DOM ou d'attributs `data-*` réactifs. |
| `content-slots-and-react-nodes` | Remplir des enfants, libellés, cellules de tableau, onglets, options, infobulles ou contenu de pied de page avec du texte, des nombres, des éléments React ou des nœuds de page imbriqués. |
| `scenario-specific-style-hooks` | Une saisie a besoin de libellés ou d'icônes de préfixe/suffixe intégrés, ou d'un autre style visuel `data-hx-*` propre à un scénario. |
| `upload-format-and-datetime-fields` | Collecter des fichiers, des nombres/entiers/date-heure formatés ou des valeurs de calendrier. |
| `grid-layout-containers` | Choisir comment les enfants sont placés dans les conteneurs à base de grille (HxGrid, corps de panneau, corps d'onglet, tableau et conteneurs non-grille). |
| `grid-column-span-defaults` | Placer des enfants dans une grille, un corps de panneau, un corps d'onglet ou la racine de grille de page. |
| `layout-spacing-and-extension` | Choisir les valeurs de marge/padding/gap, remplacer un espacement exact, ou étendre le système de tokens/slots sans casser la mise en page. |
| `grid-rows-columns-and-cell-placement` | Placer des cellules sur des lignes/colonnes de grille précises, couvrir plusieurs lignes, ou corriger des lignes/colonnes qui s'effondrent ou débordent. |
| `plain-text-props-not-label-nodes` | Passer du texte statique aux props de composant qui acceptent du contenu de page, ou définir les en-têtes de panneau/onglet, les placeholders, les messages et les clés de tableau/pagination. |
| `table-row-actions-and-row-height` | Placer des actions ou boutons dans les cellules du corps de tableau, utiliser du contenu personnalisé de pied de page, ou obtenir des lignes plus hautes. |
| `tabs-header-plain-text` | Définir les en-têtes d'onglets, en particulier avec des icônes ou des libellés personnalisés. |
| `reactive-model-reads-and-repaint` | Modifier un modèle réactif depuis des gestionnaires d'événements, basculer des indicateurs affectant d'autres champs, ou afficher une valeur dérivée d'un champ du modèle. |
| `explicit-vertical-padding` | Ajouter un padding vertical ou un espacement à un conteneur flex/grid/box/panel/actions ou à un autre nœud HX. |
| `actions-popup-width` | Utiliser une liste déroulante actions comme enfant autonome d'un conteneur bloc (box, bloc de corps de panneau, flux de bloc de page) plutôt que dans une ligne flex. |
| `page-visual-composition` | Composer une page réaliste ou une vitrine donnant l'impression d'un écran produit plutôt que d'un banc de test de composants. |
| `layout-tokens-and-component-metrics` | Choisir les tailles, espacements, paddings, hauteurs de ligne/en-tête, largeurs de popup et alignements par défaut pour de vraies pages. |
| `ero-model-path-and-array-gotchas` | Lier et modifier les modèles réactifs ERO, s'abonner aux changements, et travailler avec les tableaux ou chemins imbriqués. |
| `page-initializer-and-states` | Amorcer une page qui a besoin d'autorisation, de paramètres de page ou d'un modèle asynchrone avant le rendu, et gérer les états chargement/erreur à la frontière de la page. |
| `runtime-validation-and-render-config` | Valider un arbre généré, monter une page dans une application, ou basculer la validation de page et les indications IA en développement ou en production. |
| `host-settings-and-extension-apis` | Configurer globalement les valeurs par défaut HX, envelopper l'application hôte avec HxRoot, ou construire des composants React hôtes/nœuds personnalisés avec les hooks et utilitaires exportés. |
| `panel-layout-and-collapse` | Construire des sections repliables ou des conteneurs de type carte avec HxPanel. |
| `tabs-layout-and-body-container` | Composer des pages à onglets et contrôler le dimensionnement et la mise en page de l'en-tête/corps des onglets. |
| `table-layout-metrics-and-columns` | Régler les dimensions du tableau, la largeur des colonnes, le défilement, les en-têtes, l'index de ligne ou la mise en page du pied de page. |
| `form-control-sizing-and-commit` | Disposer des formulaires et régler le dimensionnement, les placeholders et le moment de validation des champs input/select/date-time/checkbox/radio. |
| `overlay-and-popup-sizing` | Dimensionner dialogues, tiroirs, alertes, toasts, popups d'action/sélection et infobulles et gérer le focus des superpositions. |
| `keyboard-and-focus-behavior` | Concevoir des formulaires, menus, onglets, paginations ou superpositions avec un comportement clavier et focus prévisible. |
| `upload-io-and-validation` | Construire des contrôles de téléversement de fichiers avec validation, progression, nouvel essai et aperçu. |
| `date-time-formats-and-calendars` | Construire des champs date, heure ou date-heure avec formats, calendriers de locale ou validation. |
| `styling-tokens-slots-and-rtl` | Remplacer les visuels des composants, utiliser des tokens, ou construire des pages RTL/thème. |
| `enterprise-page-shell-and-breadcrumbs` | Concevoir une page d'entreprise interne qui a besoin d'un titre de page, d'une navigation par fil d'Ariane, de panneaux de contenu et d'une coque de page cohérente. |
| `enterprise-layout-columns-and-panels` | Disposer un formulaire d'entreprise, une page de détail ou un tableau de bord avec des champs sur 3 ou 4 colonnes et plusieurs panneaux groupés. |
| `sticky-bottom-action-bar` | Un formulaire, une page de détail ou d'édition a besoin d'actions primaires et secondaires épinglées en bas du viewport ou du conteneur de défilement. |
| `spec-or-chat-to-page-delivery-workflow` | Transformer une spécification écrite, un récit utilisateur ou une demande de chat informelle en page HX terminée — le guide de haut niveau qui compose les autres motifs de workflow et DSL. |
| `audience-and-background-calibration` | Au début de toute conversation de conception de page ou d'assistance au code, avant de poser des questions sur les exigences ou de proposer une mise en page. |
| `spec-to-design-json-first` | Démarrer une nouvelle page à partir d'une spécification produit, d'une story utilisateur, d'une description de capture d'écran ou d'un contrat d'API. |
| `design-discovery-qa` | Les exigences sont courtes ou ambiguës ; poser des questions avant de figer la conception de la page, la structure JSON et l'interface. |
| `loading-empty-error-no-permission-states` | S'assurer qu'une page gère les états chargement, vide, erreur et absence de permission au lieu du seul chemin nominal. |
| `responsive-narrow-layout-without-breakpoints` | Rendre une page d'entreprise utilisable sur des hôtes étroits ou intégrés lorsque le DSL n'a pas de props de point de rupture. |
| `accessibility-labels-focus-keyboard` | Concevoir des formulaires, barres d'outils, superpositions et tableaux utilisables au clavier et par les technologies d'assistance. |
| `destructive-confirmation-and-feedback` | Une page a des actions de suppression, désactivation, réinitialisation, soumission ou autres actions risquées nécessitant confirmation et retour clair de succès/échec. |
| `list-page-toolbar-filters-and-bulk-actions` | Construire une page liste/tableau d'entreprise avec filtres, tri, recherche, pagination, actions de ligne et suppression groupée sûre. |
| `visual-verification-loop` | Après avoir généré ou modifié une page, avant de dire à l'utilisateur qu'elle est terminée. |
| `i18n-setup-and-language-switching` | Construire une page qui doit afficher plusieurs langues et permettre aux utilisateurs de changer de langue à l'exécution. |
| `theme-switching-and-built-in-skins` | Prendre en charge les thèmes clair, sombre, suivi du système ou personnalisés dans une page d'application. |
| `custom-skin-token-overrides` | Créer un thème de marque, une peau personnalisée, ou restyler une région de page sans écrire de CSS spécifique aux composants. |
| `realistic-showcase-story` | Construire une démo unifiée ou un scénario Storybook qui exerce tout le catalogue. |
| `escape-hatch-hxc-and-rc` | Un composant HX n'a pas encore de constructeur de page sémantique, ou une page a besoin d'un composant React standard ou d'une balise native dans l'arbre. |
| `custom-page-node-registration` | Un projet hôte a besoin d'un type de nœud de page personnalisé avec sa propre validation et son rendu au-delà de hxc et rc. |
| `page-testing-and-verification` | Écrire des tests unitaires, d'intégration ou de fumée d'histoires pour des pages construites avec `@hxbl/page`. |
| `debugging-invalid-page-trees` | validatePage signale des nœuds invalides ou renderPage/renderRoot renvoie l'élément d'erreur `<pre>` au lieu de la page. |
| `static-page-files-and-separated-functions` | Structurer les fichiers source d'une page : garder statiques la mise en page, les fonctions locales de la page et les appels distants, séparés par page. |

L'`example` de chaque motif est une chaîne de code compacte montrant la combinaison recommandée.

## Origine du vocabulaire

Le répertoire `ai/` est la couche orientée IA de `@hxbl/page`. Il vit en dehors de `src` car il ne fait pas partie du runtime du paquet ; la compilation l'écrit dans `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (seul `vocabulary.json` est publié sous `dist/ai/`). La racine du paquet expédie aussi `AGENTS.md` et une section `For AI agents` du README renvoyant au vocabulaire.

| Chemin | Rôle |
| --- | --- |
| `ai/types.ts` | Contrat du manifeste : `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Assistants pour les entrées de table de champs optionnelles et requises. |
| `ai/registry.ts` | Registre des spécifications (`registerNodeSpec`, `nodeSpecs`) reflétant le registre de nœuds du runtime. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Quatre exemples complets design JSON -> DSL. |
| `ai/spec/base.ts` | Bases d'éléments et valeurs de types partagés (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Descriptions de champs partagés (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, props de taille/espacement/cellule, groupes DOM, infobulle, champs with-check et with-label). |
| `ai/spec/groups.ts` | Groupes partagés de noms de champs communs afin que chaque nœud déclare exactement le bloc partagé accepté par son composant. |
| `ai/builder/std.ts` | `composeFields` et `markRequired` assemblent la liste de champs d'un nœud. |
| `ai/components/<name>/` | Un répertoire par nœud : `fields.ts` est la table de champs maintenue à la main ; `builder.ts` documente et enregistre son `NodeSpec` ; `index.ts` réexporte les deux. |
| `ai/components/index.ts` | Un espace de noms par nœud dans l'ordre d'enregistrement du vocabulaire. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Notes de rédaction pour la couche IA (non copiées dans `dist/`). |
| `AGENTS.md` | Guide d'entrée des agents IA à la racine du paquet, expédié avec le paquet. |

Chaque nœud accepte trois sortes de champs :

- **Props de composant** — tables de champs maintenues à la main et relues comme du code, tenues synchronisées avec les types de props des composants. Lorsqu'une prop de composant change, mettez à jour son `fields.ts` dans le même changement.
- **Props Hx partagées et groupes DOM** — décrits une fois dans `ai/spec/common.ts` ; la table de champs du nœud liste quels noms partagés il hérite via des groupes.
- **Sémantique de rédaction** — écrite par nœud dans `ai/components/<name>/builder.ts` : description, référence d'élément, liste de fabriques, signature d'appel, notes et exemples ordonnés.

`test/ai-spec.test.ts` vérifie que la liste de champs de chaque nœud couvre exactement ses champs plus les entrées partagées — rien de manquant, rien d'en trop — et que requis/optionnel restent mutuellement exclusifs, que chaque base d'élément existe et que chaque motif d'utilisation est bien formé. `test/acceptance.test.ts` vérifie que chaque nœud dispose de fixtures de construction/rendu, que chaque champ rejette une valeur invalide avec une erreur nommant le champ et que les props visuelles/réactives partagées rendent leurs attributs de données.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
