# Table

## Utilisation de base

Tableau de données avec prise en charge des en-têtes multi-lignes, de la fusion de cellules, des lignes imbriquées, des lignes de groupe et d'une colonne d'index de ligne facultative. Rend un `<div>` avec une mise en page en grille CSS.

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## Props

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Cellules d'en-tête ; doivent former une matrice complète (voir ci-dessous) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Cellules de colonne, ou fonction les retournant pour chaque ligne de données |
| `fixedStartColumns` | `number` | — | Nombre de colonnes de début fixées (épinglées) au bord inline-start pendant le défilement horizontal ; `0` est traité comme désactivé |
| `fixedEndColumns` | `number` | — | Nombre de colonnes de fin fixées (épinglées) au bord inline-end pendant le défilement horizontal ; `0` est traité comme désactivé |
| `rowIndex` | `boolean` | `false` | Affiche une colonne d'index de ligne |
| `rowIndexMinWidth` | `number` | `40` | Largeur minimale en px de la colonne d'index de ligne |
| `rowIndexMaxWidth` | `number` | `48` | Largeur maximale en px de la colonne d'index de ligne ; ignorée si inférieure à `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Affiche la bordure |
| `borderRadius` | `HxBorderRadius` | `'md'` | Rayon de bordure |
| `columnGridLines` | `boolean` | `false` | Affiche les lignes de grille entre les colonnes |
| `rowGridLines` | `boolean` | `false` | Affiche les lignes de grille entre les lignes de données (voir [Grid Lines](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Affiche un fond alterné sur les lignes |
| `scrollHeight` | `number` | — | Hauteur maximale de l'en-tête et du corps en px ; une barre de défilement verticale apparaît lorsque le contenu la dépasse, et l'en-tête reste épinglé en haut pendant le défilement |
| `renderAsForm` | `boolean` | `false` | Accepte un objet comme ligne unique pour simuler le rendu d'un formulaire ; souvent utilisé avec `ignoreHeaders`. Un objet est rendu comme une ligne, un tableau est rendu comme des lignes standard avec le survol de ligne désactivé, et null/undefined est traité comme un tableau (la ligne sans données est affichée lorsqu'il est vide) |
| `nestedRow` | `boolean` | `false` | Indique si le tableau peut contenir des cellules imbriquées ; doit valoir `true` lorsqu'une fonction `columns` retourne des cellules contenant une cellule imbriquée (les tableaux `columns` statiques sont détectés automatiquement) |
| `nestedRowOperatorWidth` | `number` | `32` | Largeur en px de la colonne d'opérateur déplier/replier lorsqu'elle ne partage pas la colonne d'index de ligne |
| `nestedRowHover` | `boolean` | `false` | Indique si la ligne imbriquée a son propre surlignage de survol. Quand `true` (avec `nestedRowIndependentHover`) : survoler la cellule imbriquée la surligne avec la cellule d'opérateur ; quand `true` (sans indépendance) : la cellule imbriquée rejoint le surlignage de ligne standard ; quand `false` : survoler la cellule imbriquée surligne les cellules standard à la place |
| `nestedRowIndependentHover` | `boolean` | `true` | Indique si le survol de la ligne imbriquée fonctionne indépendamment des cellules standard (dans les deux sens) ; les cellules de groupe se survolent toujours indépendamment |
| `ignoreHeaders` | `boolean` | `false` | Ignore le rendu de l'en-tête (la première ligne de grille est une ligne de corps) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Texte ou clé i18n pour la ligne sans données |
| `pagination` | `HxTablePaginationProps<PT>` | — | Rend une barre de pagination de pied de page ([voir ci-dessous](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Boutons d'action et contenu personnalisé du pied de page ([voir ci-dessous](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Mise en page du pied de page : `'page-end'` place la pagination à la fin et les boutons au début, `'page-start'` les inverse |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Indique si la file de suppression conserve les lignes sélectionnées sur d'autres pages ; `false` ne garde que les lignes de la page courante dans la file |
| `sortColumns` | `HxTableSortColumns` | — | Colonnes triables et leurs directions initiales ([voir ci-dessous](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Colonnes filtrables et leurs valeurs initiales ([voir ci-dessous](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Mode de déclenchement du filtre fuzzy : `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([voir ci-dessous](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Texte ou clé i18n pour le placeholder de la saisie fuzzy ([voir ci-dessous](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index du popup de tri |
| `sortPopupGapToEdge` | `number` | — | Écart minimal entre le popup de tri et le bord de la fenêtre |
| `filterPopupZIndex` | `number` | — | z-index du popup de filtre |
| `filterPopupGapToEdge` | `number` | — | Écart minimal entre le popup de filtre et le bord de la fenêtre |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Gestionnaire de changement des critères de pagination/tri/filtre — le hook de récupération, facultatif — résoudre accepte le changement, rejeter l'annule ([voir ci-dessous](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Dérive les lignes à rendre à partir du modèle et des critères courants ([voir ci-dessous](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Obligatoire.** Modèle réactif (propagé automatiquement aux enfants) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Obligatoire.** Chemin du champ de modèle |

## HxTableHeaderCell

| Champ | Type | Description |
|-------|------|-------------|
| `title` | `ReactNode` | Titre de l'en-tête |
| `width` | `string \| number` | Largeur de piste de la colonne. Un nombre produit `minmax(<n>px, auto)` (un minimum, donc la colonne peut grandir) ; une chaîne contenant un appel de fonction CSS (`minmax()`, `fit-content()`, `calc()`, …), se terminant par `fr`, ou contenant `auto` est utilisée telle quelle comme piste ; les autres chaînes deviennent le minimum d'une piste `minmax(<width>, auto)` |
| `indent` | `HxPadding` | Padding inline de la cellule |
| `row` | `number` | Numéro de ligne (base 1) ; obligatoire pour les cellules qui ne sont pas dans la première ligne |
| `col` | `number` | Numéro de colonne (base 1) ; par défaut, l'ordre de déclaration |
| `rows` | `number` | Nombre de lignes couvertes par la cellule ; obligatoire uniquement si >= 2 |
| `cols` | `number` | Nombre de colonnes couvertes par la cellule ; obligatoire uniquement si >= 2 |

Il n'existe pas de champs `tipTitle` / `tipContent` ; intégrer une infobulle dans le nœud `title` si nécessaire. `minWidth` et `maxWidth` sont déclarés dans le type mais ne sont **pas appliqués** par la mise en page — seule `width` contrôle le dimensionnement.

L'en-tête doit former une matrice. Les trous sont remplis automatiquement par des cellules d'assistance vides ; les cellules qui se chevauchent sont ignorées avec une erreur journalisée dans la console.

## HxTableColumnCell

Chaque élément de `columns` (ou retourné par la fonction `columns`) décrit une cellule de corps par ligne de données : `content` (rendu avec le modèle de ligne interposé), `indent` pour le padding inline, et les mêmes champs de fusion que la cellule d'en-tête : `row`, `col`, `rows`, `cols`. Le nombre de colonnes doit correspondre à `headerColumnCount` ; les cellules fusionnées doivent rester dans la matrice d'en-tête.

## Lignes imbriquées et lignes de groupe

Lorsque `columns` est une fonction, les cellules retournées peuvent ajouter des lignes supplémentaires sous une ligne de données spécifique. Cela est invisible pour un tableau `columns` statique — les cellules de groupe ne s'appliquent généralement qu'à certaines lignes, pas à toutes.

### Cellule imbriquée

Ajouter un élément avec `nested: true` (type `HxTableNestedCell`) à la fin du tableau retourné ajoute une ligne imbriquée dépliable sous chaque ligne de données. La cellule imbriquée couvre toutes les colonnes sauf la première (la cellule d'opérateur déplier/replier) :

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- L'opérateur déplier/replier (+/−) partage la colonne d'index de ligne lorsque `rowIndex` est activé ; sinon, une colonne d'opérateur de `nestedRowOperatorWidth` px est insérée comme première colonne.
- Lorsque l'opérateur partage la colonne d'index de ligne, le survol remplace le numéro de ligne par l'icône de l'opérateur ; le numéro de ligne est affiché sinon.
- La ligne imbriquée se replie à hauteur nulle ; la déplier agrandit la ligne. Lorsqu'un tableau avec des cellules imbriquées n'a pas de colonne `rowIndex`, `nestedRow` doit valoir `true` (avec `rowIndex` activé, ou avec un tableau `columns` statique, il est détecté automatiquement).

### Cellules de groupe

Ajouter un tableau supplémentaire à la fin des cellules retournées ajoute une ligne de groupe sous la ligne standard. Le tableau contient des cellules de groupe standard (de simples `HxTableColumnCell`s, suivant la grille des colonnes du tableau, y compris la colonne d'index de ligne / d'opérateur) et éventuellement des cellules de groupe pleine ligne :

- **Cellule de groupe standard** — un simple `HxTableColumnCell` ; placée sur la grille des colonnes comme une ligne ordinaire, prend en charge la fusion `cols` / `rows` et `content`.
- **Cellule de groupe pleine ligne** — déclarée avec `fullLine: true` (type `HxTableGroupFullLineCell`) ; occupe automatiquement toutes les colonnes, ignore `col` / `cols`, et reste toujours épinglée au bord inline-start (sa largeur est définie sur la largeur totale du tableau afin qu'elle reste intacte pendant le défilement horizontal).
- Lorsqu'une cellule de groupe couvre plusieurs lignes (`rows >= 2` ou plusieurs cellules pleine ligne empilées), les cellules commençant sur une autre ligne que la première doivent définir `row` (base 1, **redémarrant à 1 dans les cellules de groupe**, quel que soit le nombre de lignes occupées par les cellules standard).
- Les cellules standard et les cellules pleine ligne peuvent être mélangées : les cellules standard forment la première ligne de groupe, chaque cellule pleine ligne prend ensuite une ligne entière suivante.
- Les cellules de groupe sont ajoutées après la cellule imbriquée (lorsque les deux existent), et une ligne de groupe ne s'applique qu'à la ligne de données qui l'a produite.

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## Défilement vertical

Définir `scrollHeight` limite la hauteur du contenu du tableau (en-tête et corps) en px ; lorsque le contenu la dépasse, une barre de défilement verticale apparaît. L'en-tête reste visible pendant le défilement : les cellules d'en-tête s'épinglent en haut du conteneur de défilement (les cellules de chaque ligne d'en-tête conservent leur propre décalage d'épinglage, ce qui prend en charge les en-têtes multi-lignes). Les colonnes peuvent aussi déborder horizontalement lorsque leur largeur totale dépasse celle du tableau ; l'en-tête défile horizontalement avec elles. Lorsque `rowIndex` est activé, la colonne d'index de ligne s'épingle au bord inline-start pendant le défilement horizontal (sa cellule d'en-tête recouvre les autres cellules d'en-tête épinglées en haut, qui s'empilent au-dessus des cellules de corps normales). `fixedStartColumns` / `fixedEndColumns` maintiennent les N premières/dernières colonnes épinglées aux bords inline-start / inline-end de la même manière (mesurées par colonne de grille, elles fonctionnent donc avec les en-têtes multi-lignes et les cellules fusionnées) ; la limite de la dernière colonne fixe est dessinée avec la couleur de bordure plus marquée `--hx-border-color-fix` pour se distinguer des lignes de grille normales. La ligne sans données couvre toutes les colonnes et s'épingle aussi au bord inline-start, en conservant sa zone de survol pendant le défilement.

### Colonnes fixes

`fixedStartColumns` et `fixedEndColumns` comptent les colonnes de grille, y compris la colonne d'index de ligne. L'exemple épingle les colonnes d'index de ligne et ID au début et Score à la fin ; faire défiler le tableau latéralement pour les voir rester en place.

## Lignes de grille

`columnGridLines` et `rowGridLines` dessinent des bordures fines sur les bords internes de la grille :

- **Les lignes de grille de colonnes** courent entre les colonnes ; le bord extérieur de la dernière colonne ne conserve aucune ligne.
- **Les lignes de grille de lignes** (`rowGridLines`) courent entre les lignes de données. Aucune ligne n'est dessinée au bord inférieur de la dernière ligne de données — cette limite est déjà le bord inférieur du tableau, et une ligne de grille à cet endroit le doublerait.
- Une cellule qui n'atteint pas la fin de bloc de son modèle de ligne (une cellule fusionnée verticalement couvre plus de lignes de grille que ses voisines) affiche toujours sa propre bordure inférieure. Il s'agit de la limite propre à la cellule, et non d'une ligne de grille, donc aucun réglage ne la contrôle ; elle reste visible même dans la dernière ligne de données car son bas est l'intérieur d'une fusion verticale, et non le bord inférieur du tableau.

## Pagination, tri et filtre

Pagination, tri et filtre forment un **pipeline de critères** unique : les props les déclarent et deux fonctions le pilotent.

- `pagination` / `sortColumns` / `filterColumns` — déclarent la barre de pied de page, les colonnes triables et les colonnes filtrables, ainsi que leurs critères initiaux (valeurs de pagination lues depuis le modèle de pagination, directions de tri depuis le `defaultMethod` de chaque colonne, valeurs de filtre depuis le `defaultValue` de chaque colonne).
- `fuzzyFilter` — mode de déclenchement du filtre fuzzy : `'none'` n'affiche aucune saisie fuzzy ; `'enter'` valide uniquement sur Entrée ; `'enter+blur'` valide aussi à la perte de focus lorsque le texte a changé (le texte visible correspond ainsi toujours aux critères appliqués après avoir quitté le champ) ; `'change'` valide de façon débouncée pendant la frappe (adapté au côté client, coûteux côté serveur). Les pressions sur Entrée sont sûres vis-à-vis des IME (l'Entrée qui confirme une composition ne valide pas) et débouncées, si bien que les pressions rapides se regroupent en un seul changement. Les débounces de `'change'` et d'Entrée fonctionnent à 200 ms ; la validation à la perte de focus de `'enter+blur'` se déclenche immédiatement, et uniquement lorsque le texte diffère de la dernière valeur validée.
- `fuzzyPlaceholderKey` — texte ou clé i18n affiché dans la saisie fuzzy ; également définissable via `configHxTable`. La valeur par défaut (`~HxCommon.TableFuzzyPlaceholder`) se termine par « enter to search » — lorsque le mode `fuzzyFilter` ne valide pas sur Entrée (`'change'`), ajuster la formulation via `configHxTable` ou cette prop ; préférer une formulation globale plutôt que des remplacements par tableau.
- `onCriteriaChanged` — le gestionnaire de changement, déclenché à chaque changement de critères. Facultatif : la barre de pagination est rendue d'après la déclaration `pagination` et la barre d'outils d'après les déclarations `sortColumns` / `filterColumns` / `fuzzyFilter`, indépendamment de ce gestionnaire. Sans lui, rien n'est récupéré — les changements de critères restent locaux (découpage côté client et `renderPrepare`) ; le fournir pour les tableaux côté serveur.
- `renderPrepare` — dérive les lignes à rendre à partir du modèle et des critères courants.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` initialisent le pipeline au premier rendu ; les modifier lors d'un rendu ultérieur est pris en charge. Le tableau réconcilie les critères appliqués : les entrées dont les définitions subsistent sont conservées, les entrées dont les définitions ont disparu (ou dont le type de filtre a changé) sont élaguées, fuzzy/pagination sont abandonnés lorsque leurs déclarations disparaissent, et la pagination est initialisée lorsqu'elle apparaît. Lorsque les critères appliqués ont réellement changé, un changement de critères `'props-change'` se déclenche via `onCriteriaChanged` et la barre d'outils ainsi que le corps se redessinent. Garder néanmoins les déclarations statiques lorsque c'est possible — chaque changement coûte une récupération de données lorsqu'un gestionnaire est fourni, et les objets recréés en ligne déclenchent la réconciliation (peu coûteuse) à chaque nouveau rendu de l'hôte.

### Le pipeline de critères

Chaque changement (taille de page, numéro de page, tri, filtre, fuzzy ou changement de props de déclaration) produit un instantané de critères `HxTableDataCriteria` — la partie modifiée plus tout ce qui a été accumulé jusque-là :

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

L'instantané est passé à `onCriteriaChanged($model, data, context)` :

- **L'instantané est modifiable** — les ajustements effectués dans le gestionnaire (par exemple recalculer `totalPages` après une récupération) sont conservés dans les critères appliqués.
- **Résoudre** pour accepter : les critères sont mis à jour et le corps du tableau se redessine avec eux.
- **Rejeter** pour annuler : l'interaction est annulée et les critères précédents sont conservés.

Au rendu, le corps exécute `renderPrepare($model, data, context)` avec les critères courants, puis découpe les lignes retournées selon les valeurs du modèle de pagination — un numéro de page hors plage se rabat sur la dernière page (25 éléments, page 5, taille 10 → les 5 derniers éléments).

Changer de page — par numéro ou par taille — restaure aussi la position de défilement du contenu en haut et au début inline. Les changements de filtre, de tri et fuzzy conservent la position courante : leurs ensembles de résultats changent généralement sur place, et le navigateur ne borne la position que lorsque le nouveau contenu ne s'étend plus aussi loin.

### onCriteriaChanged

Le gestionnaire de changement, déclenché à **chaque** changement de critères — taille de page, numéro de page, tri, filtre, fuzzy et changements de props de déclaration (`type: 'props-change'`). Résoudre accepte le changement ; rejeter l'annule et le rétablit (une récupération échouée conserve la page précédente). L'instantané est modifiable, et après le rendu suivant du corps, le tableau compare la pagination des critères avec le modèle de pagination et réécrit silencieusement les différences — les corrections apportées à `data.pagination` (totaux, numéro de page corrigé) se retrouvent donc sur la barre de pied de page sans travail supplémentaire.

La façon de l'écrire dépend de l'endroit où vivent les données :

- **Côté serveur** (le modèle contient une page) : récupérer les nouvelles lignes dans le modèle, puis corriger les totaux sur l'instantané — et le numéro de page lorsque la page demandée les dépasse.

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **Côté client** (le modèle contient tout) : généralement il suffit de résoudre — les changements de tri, de filtre, de fuzzy et de numéro de page ne modifient jamais l'ensemble de données, et les changements de taille de page sont corrigés automatiquement tant que `totalItems` égale encore la longueur totale de l'ensemble de données (voir la mise en garde sous `renderPrepare`). Le vrai travail réside dans `renderPrepare` (ci-dessous).
- **Hybride** (lignes récupérées depuis le serveur, fuzzy/filtre/tri appliqués localement à la page courante) : résoudre et laisser `renderPrepare` faire le travail local.

Remarques : comme le modèle ne contient qu'une page, le découpage côté serveur borne `pageNumber` à `1`, donc la colonne d'index de ligne redémarre à `1` sur chaque page — seul le mode côté client la poursuit d'une page à l'autre. Un gestionnaire qui ne corrige jamais les totaux laisse la barre de pagination sur ses valeurs précédentes.

### Concurrence

Une seule demande de changement de critères est en cours à la fois. L'instantané des critères est lu depuis les critères appliqués au début du changement et réécrit après la résolution de `onCriteriaChanged`, et les réponses distantes peuvent revenir dans un ordre différent de celui d'envoi. Un second changement arrivant alors que le premier est encore en cours est donc **rejeté immédiatement** : son callback reçoit `false` avec une erreur, les critères appliqués ne sont pas touchés et le corps n'est pas redessiné.

Rejeter plutôt que mettre en file : une file se terminerait tout de même par « la première requête réussit, la seconde échoue », et il n'existe aucun état final défendable vers lequel se rabattre — la cible de la seconde requête n'a jamais été appliquée, tandis que le contrôle qui l'a lancée l'affiche déjà.

Ce que chaque source fait lorsqu'elle est rejetée :

- **Pagination** — `HxPagination` rétablit le numéro de page / la taille de page à la valeur qu'ils avaient avant l'interaction, de sorte que la valeur affichée corresponde toujours aux critères appliqués. Pendant que son propre changement est en cours, elle recouvre aussi la barre d'une superposition de chargement (`pointer-events: auto`) et définit `data-hx-temporary-paralysis` sur les sélecteurs de numéro de page et de taille de page, si bien qu'un second changement ne peut de toute façon pas être lancé depuis l'interface.
- **Tri / filtre** — le popup reste ouvert et rien n'est appliqué ; l'état d'édition local est conservé, afin que l'utilisateur puisse confirmer de nouveau plus tard. L'effacement du tri/filtre se comporte de la même façon.
- **Fuzzy** — voir [la divergence fuzzy](#the-fuzzy-divergence).

Un changement de props de déclaration (`type: 'props-change'`) n'est délibérément pas bloqué par cette garde : c'est un changement majeur, et le bloquer laisserait le tableau sur des critères obsolètes. Il peut chevaucher une demande utilisateur lancée dans la même fenêtre ; c'est accepté.

### La superposition de rejet

Chaque changement rejeté affiche la superposition `HxTableCriteriaChangeRequestRejected`, exportée par `@hxbl/components`. Afficher une superposition dont l'id n'a pas de modèle est une opération silencieuse sans effet, donc cela ne coûte rien tant que l'application ne s'inscrit pas :

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Une superposition est affichée par opération rejetée — un clic sur la confirmation d'un popup, ou une validation fuzzy débouncée par fenêtre de 200 ms.
- Le `$model` de la superposition porte `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), de sorte que le modèle puisse varier son message selon la source.
- Définir un délai de fermeture : sans cela, les opérations rejetées accumulent des toasts que l'utilisateur doit fermer à la main.

### La divergence fuzzy

Fuzzy est la seule source dont l'intention ne peut pas être annulée, car l'intention réside dans le champ de saisie et appartient à la frappe de l'utilisateur. Le champ conserve deux valeurs : le texte, et `lastCommittedValue`, le texte dont la validation a été tentée. La validation avance `lastCommittedValue` **avant** d'appeler `fuzzyChange`, donc elle avance même lorsque le changement ne s'applique pas.

Cela laisse deux façons d'atteindre le même état à l'écran — le champ affiche le texte X tandis que les critères fuzzy appliqués détiennent encore une valeur plus ancienne :

- **Rejeté par la garde** — la demande n'atteint jamais `onCriteriaChanged`.
- **Envoyé et échoué** — la demande est partie et a échoué ; le corps conserve les données du texte fuzzy précédent.

Les deux se corrigent d'eux-mêmes à la prochaine validation fuzzy réussie : modifier le texte (le mode `'change'` valide au prochain debounce) ou appuyer de nouveau sur Entrée. Noter que `'enter+blur'` ne réessaie **pas** à la perte de focus après une validation rejetée ou échouée : le gestionnaire de perte de focus l'ignore lorsque le texte égale `lastCommittedValue`, qui a déjà avancé. Modifier le texte ou appuyer sur Entrée est nécessaire.

La divergence est indépendante de la concurrence — toute demande fuzzy échouée laisse le même état — c'est donc une propriété du déclencheur fuzzy, et non de la garde en cours.

### renderPrepare

Dérive les lignes que le corps rend en appliquant le filtre, le tri et la pagination. Il s'exécute à **chaque rendu du corps** et reçoit l'objet de critères **actif** — et non une copie — ce qui fait fonctionner le contrat de pagination ci-dessous. Les mots et les critères fuzzy arrivent **analysés** — tableaux `and` / `or` de termes, et non le texte saisi — donc `renderPrepare` implémente lui-même la sémantique de correspondance (le popup de filtre ne les resérialise en texte que pour l'affichage). Le tableau découpe en plus les lignes retournées selon les valeurs du modèle de pagination ; un numéro de page hors plage se rabat sur la dernière page (25 éléments, page 5, taille 10 → les 5 derniers éléments).

- **Côté serveur** : généralement non défini — le modèle contient déjà les lignes à afficher ; le définir uniquement pour un traitement supplémentaire par rendu sur les lignes récupérées.
- **Côté client** : appliquer le filtre et le tri sur tout l'ensemble de données en mémoire, retourner les lignes correspondantes et corriger la pagination filtrée (le contrat ci-dessous).

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **Hybride** : fuzzy/filtre/tri s'appliquent uniquement à la page courante ; retourner les lignes traitées et laisser `criteria.pagination` intact.

Le contrat de correction de la pagination : écrire les totaux filtrés et un numéro de page valide pour la plage en **modifiant `criteria.pagination` en place** — ne jamais remplacer l'objet. Une fois `renderPrepare` retourné, le tableau compare la pagination des critères avec le modèle de pagination et réécrit silencieusement toute différence, puis redessine la barre de pied de page — le `pageSize` des critères est d'abord aligné sur la valeur courante du modèle de pagination, de sorte que la réécriture ne la change jamais ; après qu'un filtre a remplacé l'ensemble de lignes, la barre affiche la page et les totaux corrigés sans travail supplémentaire. Garder la correction idempotente (`renderPrepare` s'exécute à chaque rendu) : borner, ne jamais réinitialiser — un `pageNumber = 1` inconditionnel avalerait la navigation entre pages. Et une fois les totaux filtrés stockés dans le modèle de pagination, la correction automatique de la taille de page ne correspond plus (`totalItems` n'égale plus la longueur totale de l'ensemble de données) — la borne ci-dessus couvre déjà ce cas.

### Déclarations de tri et de filtre

- `sortColumns` : `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` identifie la colonne dans les critères de tri ; `defaultMethod` initialise la direction de départ.
- `filterColumns` : `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` sélectionne l'éditeur du popup et la forme de la valeur : `words` — texte libre où les espaces séparent les alternatives et les virgules les combinent avec et, les valeurs par défaut sont nettoyées et mises en minuscules, une valeur vide signifiant aucune valeur ; `select` / `m-select` — choisir parmi `options` (des `options` manquantes rétrogradent la colonne en `words`), valeurs d'option unique ou multiple ; `range` — deux valeurs définissant un intervalle (`between` = à l'intérieur, `not-between` = à l'extérieur) ; les bornes sont nettoyées, une valeur vide signifiant aucune valeur, et une ligne de plage dont les deux bornes sont vides est abandonnée lorsque le popup de filtre confirme. `defaultMethod` vaut `match` par défaut (`between` pour `range`) ; `defaultValue` initialise les critères de départ.
- `fuzzyFilter` : `HxTableFuzzyFilterMode`, `'none'` par défaut — mode de déclenchement du filtre fuzzy (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, voir la ligne de props ci-dessus pour la sémantique). Il peut aussi être défini globalement via `configHxTable`. Quel que soit le mode, le texte validé est analysé avec la syntaxe des mots (espaces = alternatives, virgules = et) en `HxTableFuzzyCriteria` et pilote le pipeline de critères comme toute autre interaction.

### Barre d'outils

La barre d'outils est rendue au-dessus du contenu lorsqu'au moins un des `sortColumns` / `filterColumns` (tableaux non vides) ou `fuzzyFilter !== 'none'` est déclaré ; sinon aucune barre d'outils n'est rendue. Elle comporte deux lignes :

- **Ligne de critères** — la saisie fuzzy (lorsqu'activée), le bouton de tri et le bouton de filtre.
- **Ligne des critères appliqués** — rendue lorsque des critères de tri ou de filtre sont actifs : un badge par colonne de tri appliquée (avec une icône asc/desc) et par filtre appliqué (libellé de méthode + valeur), plus un bouton d'effacement des critères. L'effacement supprime les critères de tri et de filtre mais conserve le texte fuzzy ; le type de critères émis dépend de ce qui était présent (`'clear-sort-and-filter'`, `'sort-change'` ou `'filter-change'`).

Le popup de tri modifie une liste ordonnée de colonnes : bascule asc/desc par colonne, déplacement haut/bas et effacement par ligne, un sélecteur d'ajout de colonne, et des boutons confirmer / annuler / effacer. Confirmer applique un `'sort-change'` et ne ferme le popup que lorsque le gestionnaire résout — un `onCriteriaChanged` rejeté laisse le popup ouvert avec les modifications préparées. Le popup de filtre reproduit ce fonctionnement : un sélecteur d'ajout de colonne, une liste déroulante de méthode restreinte par le type de colonne (`match` / `not-match` contre `between` / `not-between`), un éditeur de valeur par type (champ de saisie texte, `HxSelect` / `HxMSelect`, ou deux champs de borne de plage), les lignes de plage entièrement vides abandonnées à la confirmation, et confirmer / annuler / effacer avec le même comportement de fermeture à la résolution.

### Clés i18n de la barre d'outils et des popups

| Prop | Par défaut | Objet |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Sélecteur d'ajout de colonne du popup de tri, plus aucune colonne |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Libellé d'ajout de colonne du popup de tri |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Sélecteur du popup de tri, options vides |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | Clés `Apply` / `Discard` / `Clear` | Boutons du pied de page du popup de tri |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Libellés de méthode words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Libellés de méthode de plage |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Sélecteur d'ajout de colonne du popup de filtre, plus aucune colonne |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Placeholder du champ de valeur words |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Libellé d'ajout de colonne du popup de filtre |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Sélecteur du popup de filtre, options vides |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | Clés `Apply` / `Discard` / `Clear` | Boutons du pied de page du popup de filtre |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Bouton d'effacement de la ligne des critères appliqués |

### Barre de pied de page

`footerLayout` place la barre de pagination et les boutons d'action sur des côtés opposés du pied de page : `'page-end'` (par défaut) place la pagination à la fin et les boutons au début, `'page-start'` les inverse. Le pied de page n'est rendu qu'après l'initialisation de la mise en page du tableau, avec l'en-tête et le corps ; lorsqu'il n'y a ni pagination ni bouton de pied de page, le pied de page est masqué.

Les props de pagination sont transmises à `HxPagination` ([voir HxPagination](/components/pagination)), sauf `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — elles ne sont pas acceptées ici et sont acheminées via `onCriteriaChanged` à la place. `keepPageNumberWhenSizeChange` (`true` par défaut) contrôle l'ajustement automatique du numéro de page lors d'un changement de taille de page côté client — `true` conserve la page courante (bornée à la dernière page si elle sort de la plage), `false` revient toujours en page 1 ; l'ajustement s'applique tant que `totalItems` égale encore la longueur totale de l'ensemble de données (voir la mise en garde sous `renderPrepare`). En mode côté client, la colonne d'index de ligne continue d'une page à l'autre ; en mode côté serveur, elle redémarre à `1` par page. En mode côté client, `totalPages` / `totalItems` doivent être présents dans le modèle de pagination avant le rendu.

`buttons` active les actions intégrées ; chacune n'est rendue que lorsqu'elle est activée (et deux quelconques ou plus sont regroupées dans une barre de boutons) :

| Champ | Type | Description |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Ajoute une ligne au modèle — un objet vide, ou l'objet retourné par la fabrique — et la rend en place |
| `removeSelectedRows` | `boolean` | Supprime les lignes de la file de suppression |
| `removeRenderedRows` | `boolean` | Supprime les lignes actuellement rendues (la page courante) |
| `removeAllRows` | `boolean` | Vide le modèle |
| `custom` | `ReactNode` | Contenu supplémentaire rendu à côté des boutons intégrés |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | Clé i18n ou nœud pour chaque libellé de bouton ; les valeurs globales par défaut résident dans `HxTableDefaults` et `configHxTable` |

Les lignes sélectionnées pour suppression vivent dans une file de suppression au niveau du tableau, exposée via `HxTableContext` : `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` et `askRenderedRows(callback)`. `HxTableBodyRowContext` expose `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` et `remove()` pour le contenu rendu dans une ligne. La file est élaguée sur l'ensemble de données courant à chaque fois qu'elle est interrogée ; `acrossPagesRemoveQueue` décide en plus si les lignes sélectionnées sur d'autres pages y restent ou si seules les lignes de la page courante y figurent.

Les contrôles de sélection de ligne et d'en-tête sont fournis comme composants prédéfinis, destinés à être utilisés directement dans `columns` / `headers` :

- `HxTableRowSelectToRemoveQueue` — une case à cocher pour une cellule de ligne qui bascule l'appartenance de cette ligne à la file de suppression ; `HxTableRowSelectToCategory({name})` fait de même pour une catégorie nommée.
- `HxTableHeaderSelectToRemoveQueue` — une case à cocher de tout sélectionner pour l'en-tête de la colonne de sélection, couvrant les lignes de la page courante ; elle redérive son état lorsque des lignes sont sélectionnées, ajoutées, supprimées ou que la page change. `HxTableHeaderSelectToCategory({name})` en est l'équivalent pour une catégorie.

La sélection peut être pilotée depuis deux perspectives, et chacune écoute l'événement de l'autre :

- **Perspective des lignes** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` modifient des lignes concrètes, généralement une seule. Un contrôle agissant ainsi (la case à cocher de ligne) écoute les événements des lignes rendues, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Perspective des lignes rendues** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` modifient chaque ligne actuellement rendue. Un contrôle agissant ainsi (la case à cocher de tout sélectionner de l'en-tête) écoute les événements de ligne, `onSelectToRemoveQueue` / `onSelectToCategory`.

Un changement ne revient donc jamais vers le côté qui l'a initié : la sélection en masse n'émet pas les événements de ligne, et la sélection d'une seule ligne n'émet pas les événements des lignes rendues.

Les catégories nommées sont exposées via `HxTableContext` sous la forme `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` et `clearRowsOfCategory(name?)` ; `HxTableBodyRowContext` expose le même ensemble limité à la ligne courante.

## Survol de ligne

Survoler n'importe quelle cellule de corps surligne toute la ligne de données à laquelle elle appartient (une ligne conserve son fond de survol même à travers des cellules fusionnées verticalement). La ligne sous le pointeur reste aussi surlignée lorsqu'on se déplace entre ses propres cellules.

Lorsque des cellules imbriquées ou de groupe existent, la ligne se divise en trois zones de survol, chacune surlignable indépendamment :

- **Cellules standard** (y compris la cellule d'index de ligne / d'opérateur) se surlignent toujours ensemble comme une seule ligne.
- **Cellules de groupe** se survolent toujours indépendamment : survoler une cellule de groupe ne surligne que les cellules de groupe de cette ligne, jamais les cellules standard au-dessus ni la cellule imbriquée en dessous.
- **Cellule imbriquée** : contrôlée par les deux props de survol.

  | `nestedRowIndependentHover` | `nestedRowHover` | Survol de la ligne standard | Survol de la cellule imbriquée |
  |---|---|---|---|
  | `true` (par défaut) | `true` | Cellules standard uniquement | Cellule imbriquée + cellule d'opérateur |
  | `true` (par défaut) | `false` | Cellules standard uniquement | Cellules standard (comme le survol de la ligne standard) |
  | `false` | `true` | Cellules standard + cellule imbriquée | Cellules standard + cellule imbriquée (une seule zone) |
  | `false` | `false` | Cellules standard uniquement | Cellules standard (comme le survol de la ligne standard) |

## Contextes du tableau

Le tableau participe à la chaîne de contextes hiérarchiques (voir [Hooks](/components/hooks)) : `HxTableProvider`, `HxTableBodyProvider`, et les `HxTableBodyRowProvider` / `HxTableBodyCellProvider` par ligne / par cellule enregistrent `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext` et `HxTableBodyCellContext`. La racine du tableau, le marqueur de début du corps et chaque cellule de corps lient leurs éléments DOM, si bien que les recherches côté DOM depuis l'intérieur d'une cellule résolvent les contextes de cellule et de tableau ; les niveaux ligne et corps ne sont accessibles que par la chaîne React (ni une ligne ni le corps ne possède de nœud DOM propre).

`HxTableBodyContext` possède l'état de dépliage des lignes imbriquées, indexé par l'objet ligne brut `ERO.revoke`é — les données de ligne proxy et brutes de la même ligne partagent une entrée. `useHxTableBody` expose `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState` ; les contextes de ligne et de cellule exposent `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` pour que le contenu rendu dans une cellule puisse interroger et basculer sa ligne — les opérateurs déplier/replier de la colonne d'index de ligne délèguent aux mêmes méthodes. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` résolvent les contextes depuis un `HxContext`.

## Comportement supplémentaire

- `fixedStartColumns` compte la colonne d'index de ligne comme colonne de grille 1.
- `renderAsForm` désactive le survol de ligne.
- `pagination` transmet toutes les `HxPaginationProps` sauf les trois callbacks de changement : `$model` (par défaut le modèle du tableau), `$field`, `read`, `write`, `allowedPageSizes` (`[20]` par défaut), `showPageSize`, `loading` et les clés i18n.
- `configHxTable` accepte aussi `headerCellIndent` / `bodyCellIndent` (`'sm'` par défaut).
- Le barrel exporte `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, tous les types de `table/types.ts`, et la chaîne de contextes — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, ainsi que les types de contexte et de critères qu'ils définissent. `HxTableBody`, `HxTableToolbar`, `HxTableFooter` et les autres composants internes ne sont pas exportés.

## Événements DOM natifs

Tous les événements `<div>` standard sont transmis via `HxHtmlElementProps`.

## Configuration globale

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## Largeurs de colonnes

Chaque colonne déclare une `width` et le tableau n'en déclare aucune : le tableau fait exactement la somme des largeurs de colonnes (48 + 90 + 140 + 160 + 80 = 518) et ne s'étire pas jusqu'au conteneur.

## Largeur fixe du tableau

Mêmes colonnes, mais le tableau déclare lui-même `width: 700px`. Les largeurs déclarées deviennent des minimums : les 180px restants sont répartis également entre les quatre colonnes de données (+45 chacune), tandis que la colonne d'index de ligne reste plafonnée à 48.

## En-têtes multi-lignes

Les en-têtes fusionnent sur `rows` / `cols` ; les cellules des lignes d'en-tête suivantes déclarent leur `row` de départ. La grille les fusionne en titres de colonnes groupés.

## Lignes imbriquées

L'ajout d'une cellule `{nested: true}` transforme chaque ligne de données en ligne dépliable. Avec `rowIndex` activé, l'opérateur +/− partage la colonne d'index de ligne.

## Lignes de groupe

Une fonction `columns` peut ajouter des cellules de groupe sous des lignes spécifiques : les cellules standard suivent la grille des colonnes, les cellules `fullLine` occupent toute la largeur.

## Pagination

`pagination` branche un pagineur de pied de page dans le tableau. Le découpage se fait dans le corps du tableau ; `renderPrepare` retourne les lignes complètes (filtrées) et fixe les totaux sur l'objet de critères en place.

## Boutons de pied de page intégrés

`buttons` active les actions prédéfinies du pied de page — elles sont rendues comme une barre de boutons et agissent directement sur le modèle lié : `addInlineRow` (ajoute une ligne, éventuellement depuis une fabrique), `removeSelectedRows` (la file de suppression remplie par les cases à cocher des lignes), `removeRenderedRows` (la page courante) et `removeAllRows`. `custom` insère du contenu supplémentaire à côté.

## Défilement horizontal

Avec des colonnes de début fixes, la grille défile horizontalement tandis que les premières colonnes restent épinglées. Une cellule de groupe pleine ligne prend la largeur de la zone de défilement et reste épinglée au bord inline-start, afin que le libellé reste visible pendant que le contenu défile dessous.

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```
