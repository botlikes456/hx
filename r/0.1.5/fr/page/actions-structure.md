# Actions et structure

Cette page documente les contrôles d'action et les nœuds structurels qui organisent les données : boutons, menus déroulants, barres de boutons, onglets, tableaux et pagination.

## `button`

Constructeur : `button(text, options?)`. `text` est requis et peut être une chaîne, un nœud de page ou un nœud React.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Schéma de couleurs. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Style visuel. |
| `uppercase` | `boolean` | `true` | Transformation du texte en majuscules. Ignoré lorsque `$field` est défini, sauf si `valueUseI18N` est actif. |
| `valueUseI18N` | `boolean` | `false` | Traduit le texte lié au modèle lorsque `$field` est défini. |
| `$model`, `$field` | liaison au modèle | — | Lorsque `$field` est défini, le texte du bouton est lu depuis le champ du modèle et `text` est ignoré. |

Les boutons prennent en charge `$visible`, `$disabled`, `$change`, les props communes de taille/espacement/bordure/cellule, les groupes DOM et `$tooltip`. Les clics vont dans `$events.onClick` ; le gestionnaire reçoit `(event, model, context)` et est protégé par la garde contre les événements répétés (AEMT) du composant.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Voir [Button](/components/button).

## `actions`

Constructeur : `actions({tailing, leading?, ...options})`. `tailing` est requis.

Un menu d'actions déroulant avec un déclencheur configurable et des boutons d'action groupés dans un popup.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `tailing` | contenu de page / groupes d'actions | requis | Actions du popup : bouton(s), un groupe ou des groupes imbriqués ; les tableaux imbriqués forment des groupes séparés par des séparateurs. |
| `leading` | contenu de page / groupes d'actions | déclencheur de menu icône seule | Contenu du déclencheur : chaîne, nœud de page/nœud React (`HxLabel`/`HxButton`) ou groupe(s) d'actions. |
| `color` | `HxColor` | `'primary'` | Schéma de couleurs du déclencheur. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Variante du déclencheur ; `link` n'est pas pris en charge. |
| `popupPosition` | `'top' \| 'bottom'` | — | Emplacement du popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Alignement du popup par rapport au déclencheur. |
| `zIndex`, `gapToEdge` | `number` | — | Couche du popup et écart au bord de la fenêtre. |
| `justifyContent`, `alignItems`, `alignContent` | valeurs d'alignement flex | — | Alignement du conteneur flex des actions. |
| `gapX`, `gapY` | `HxGap` | — | Écarts du conteneur flex des actions. |

`actions` prend en charge `$visible`, `$change`, `$disabled`, la propagation de `$model`, les props communes de taille/espacement/bordure/cellule, les groupes DOM et `$tooltip`. Il n'a pas de `$field`.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

Voir [Actions](/components/actions).

## `buttonBar`

Constructeurs : `buttonBar(options?)` et `buttonBar.compact(options?)`.

Une barre de boutons flexible avec groupes de tête et de queue et alignement automatique. `leading` et `tailing` acceptent du contenu de page ou des tableaux de contenu de page.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `leading`, `tailing` | contenu de page ou tableau | — | Groupes de boutons de tête et de queue. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Direction de mise en page de la barre. |
| `wrap` | `boolean` | `true` | Renvoie les groupes de boutons sur plusieurs lignes. |
| `alignItems`, `alignContent` | valeurs d'alignement flex | — | Alignement du contenu de la barre sur l'axe transversal. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Écarts entre les boutons. |
| `compact` | `boolean` | — | Écrit par `buttonBar.compact` ; rend `HxCompactButtonBar` sans marge intérieure interne. |

La justification est automatique : `space-between` lorsque les deux groupes existent, `start` pour la tête seule et `end` pour la queue seule. La barre accepte `$visible`, `$change`, les props communes de mise en page, les groupes DOM et `$tooltip` ; elle n'a ni `$disabled` ni `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Voir [ButtonBar](/components/button-bar).

## `tabs`

Constructeur : `tabs({content, ...options})`. `content` est un tableau non vide de descripteurs d'onglets.

Chaque descripteur d'onglet est `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` et `body` acceptent du contenu de page, de sorte que des nœuds de page peuvent être imbriqués dans les onglets. Les `$visible`/`$disabled` propres à chaque onglet acceptent les formes booléenne, fonction et moniteur. Le nœud d'onglets propage son modèle au contenu des onglets.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | requis | Tableau non vide de `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Conteneur utilisé pour le corps de l'onglet. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | jetons de marge intérieure d'onglet | — | Marge intérieure dans la zone de contenu de l'onglet. |
| `restoreScroll` | `boolean` | `true` | Restaure la position de défilement lors du changement d'onglet. |

`tabs` accepte aussi les props communes de bordure, de taille/espacement et de placement de cellule, `$visible`, `$change`, `$model`, les groupes DOM et `$tooltip` ; il n'a ni `$disabled` ni `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

La valeur par défaut `contentContainerType: 'grid'` enveloppe chaque corps d'onglet dans une grille de 12 colonnes ; une grille de corps pleine largeur doit donc porter `gridColumnSpan: 12` (ou utilisez `contentContainerType: 'block'`).

Voir [Tabs](/components/tabs).

## `table`

Constructeur : `table({headers, columns, $field, ...options})`. `headers`, `columns` et `$field` sont requis ; `$model` peut être hérité.

La valeur du modèle à `$field` est le tableau de lignes. Les nœuds de page dans le contenu des cellules reçoivent chaque ligne comme `$model`, de sorte que les cellules lient les champs de ligne avec `$field` relativement à la ligne. Les en-têtes, cellules, options et clés i18n acceptent du contenu de page.

- `headers` — tableau de cellules d'en-tête ; `title` accepte du contenu de page, ainsi que les options d'en-tête HxTable (`width`, ...).
- `columns` — tableau d'entrées de colonne `{content}` ou fonction `(tableModel, rows, row, rowIndex) => column entries`. Les colonnes peuvent être des cellules régulières, des cellules imbriquées ou des cellules de groupe sur toute la ligne.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `headers` | cellules d'en-tête | requis | Définitions de la rangée d'en-tête. |
| `columns` | entrées de colonne ou fonction | requis | Moteurs de rendu des cellules ; le contenu de page reçoit chaque ligne comme `$model`. |
| `$field` | chaîne | requis | Chemin du modèle du tableau de lignes. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Visibilité des lignes de grille. |
| `stripeRow` | `boolean` | `true` | Arrière-plan alterné des lignes. |
| `scrollHeight` | `number` | — | Hauteur du conteneur de défilement. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Épingle les colonnes de début/fin. |
| `rowIndex` | `boolean` | `false` | Affiche une colonne d'index de ligne. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Dimensionnement de la colonne d'index de ligne. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | options de ligne imbriquée | `32`, `false`, `true` | Mise en page et comportement de survol des lignes imbriquées. |
| `pagination` | configuration de pagination de tableau | — | Configuration `HxPagination` imbriquée avec clés de contenu de page et son propre `$field`/`$model`. |
| `buttons` | configuration des boutons de tableau | — | Boutons de pied de page (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Conserve la file de suppression entre les pages. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Mise en page des boutons de pied de page. |
| `sortColumns` | entrées de colonne de tri | — | Active le tri ; les entrées ont `key`, un `text` de contenu de page et `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | entrées de colonne de filtre | — | Active le filtrage ; les entrées ont `key`, un `text` de contenu de page, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) et des `options` de page. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Mode de déclenchement de la recherche floue. |
| `onCriteriaChanged` | fonction | — | Récupération côté serveur lorsque les critères de tri/filtre/recherche floue/pagination changent. |
| `renderPrepare` | fonction | — | Préparation côté client des lignes pour le tri, le filtrage, la recherche floue et la pagination. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Modes de rendu en formulaire / d'omission des en-têtes. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Paramètres de couche des popups des panneaux de tri/filtre. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | contenu de page | défauts i18n | Toutes les clés de texte du tableau acceptent du contenu de page ; les valeurs par défaut sont des clés `~HxCommon.Table*` / `~HxCommon.*Button`. |
| champs `$check` | champs with-check | — | Enveloppe de validation ; composée via `HxWithCheckWithSupplyOn` car aucune enveloppe de tableau préconstruite n'existe. |
| champs `$label` | champs with-label | — | Rangée de libellé. |

Le rendu côté client combine `renderPrepare` avec l'objet `pagination` imbriqué ; le rendu côté serveur remplace les lignes via `onCriteriaChanged`. Le tableau n'a pas de `$disabled`. Voir [Table](/components/table) pour les formes complètes des critères et le contrat de préparation.

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

Constructeur : `pagination({$model?, $field?, ...options})`. `$model` est requis sauf s'il est hérité ; `$field` est optionnel.

Le modèle (ou le sous-objet à `$field`) contient les champs `HxPaginationData` : `pageNumber`, `pageSize`, `totalPages` et `totalItems`.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Valeurs proposées dans la liste de taille de page. |
| `showPageSize` | `boolean` | `false` | Affiche le sélecteur de taille de page. |
| `read` / `write` | fonction | — | Personnalise le stockage de pagination. |
| `onPageNumberChange` | rappel asynchrone | — | Rappel de changement de numéro de page ; peut rejeter pour annuler. |
| `onPageSizeChange` | rappel asynchrone | — | Rappel de changement de taille de page ; peut rejeter pour annuler. |
| `onPageChanged` | rappel asynchrone | — | Rappel combiné de changement de page. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Position de l'indicateur de chargement. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | contenu de page | défauts i18n | Clés de texte de total/page. |
| `alignContent` | valeur flex align-content | — | Mise en page du contenu de pagination. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Écarts entre les contrôles de pagination. |

Le nœud de pagination prend en charge `$visible`, `$change`, `$model`/`$field`, les props communes flex/mise en page, les groupes DOM et `$tooltip`. Il ne prend pas en charge `$disabled`. Voir [Pagination](/components/pagination).

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
