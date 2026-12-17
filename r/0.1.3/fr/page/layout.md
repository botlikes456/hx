# Mise en page

Les nœuds de mise en page reflètent les composants de mise en page HX. Ils acceptent les props partagées de taille, d'espacement, de bordure et de placement de cellule décrites dans [Concepts](/page/concepts), ainsi que les options propres aux conteneurs ci-dessous. Les conteneurs `flex`, `grid`, `box`, `panel` et `basic` propagent leur modèle (résolu d'abord via leur propre `$field` lorsqu'il est défini) à leurs enfants.

## Racines de page

Une racine de page est un nœud `$hx-flex` ou `$hx-grid` le plus externe. Construisez-la avec l'espace de noms `page` afin que la racine reçoive le marqueur `data-hx-page` :

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

Constructeurs : `flex`, `flex.horizontal`, `flex.vertical`. Appelez `flex(options?, children?)` ou `flex(children)`.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Défini par `flex.horizontal` (`dir-x`) et `flex.vertical` (`dir-y`) ; ne jamais l'écrire à la main. |
| `wrap` | `boolean` | `true` | Autorise les enfants à passer sur plusieurs lignes. |
| `justifyContent` | valeur flex justify | `'normal'` | Répartition sur l'axe principal (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | valeur flex align | `'normal'` | Alignement sur l'axe transversal (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | valeur flex align-content | `'normal'` | Répartition sur l'axe transversal des lignes renvoyées (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Jetons d'écart horizontal/vertical (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

Le constructeur `flex` nu laisse `direction` à `HxFlex`. Les options de mise en page apparaissent aussi comme attributs `data-hx-*` sur l'élément rendu. Les enfants peuvent utiliser `flexGrow` et `flexAlignSelf` pour le placement de chaque cellule.

## `grid`

Constructeurs : `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Appelez `grid(options?, children?)` ou `grid(children)`.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Écrit par `grid.c12`/`c15`/`c16` ; le constructeur nu le laisse à `HxGrid`. |
| `justifyItems` | valeur grid justify-items | `'normal'` | Alignement des éléments sur l'axe en ligne (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | valeur grid justify-content | `'normal'` | Répartition des colonnes (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Alignement des éléments sur l'axe de bloc. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Répartition des lignes. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Écarts de colonnes et de lignes. |

Les enfants se placent avec `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` et `gridAlignSelf` :

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Constructeur : `box(options?, children?)` ou `box(children)`.

Un conteneur de regroupement `HxBox` avec les props partagées de taille, d'espacement, de bordure et de cellule. Il propage son modèle résolu à ses enfants directs, de sorte que les saisies imbriquées peuvent omettre `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Constructeur : `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Un panneau repliable avec une rangée d'en-tête et un corps en grille. Les enfants sont rendus dans le corps `HxGrid` et héritent du modèle du panneau.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `title` | contenu de page | — | Titre du panneau ; accepte un nœud de page imbriqué. |
| `collapsible` | `boolean` | `false` | Indique si le panneau peut se replier. |
| `defaultCollapsed` | `boolean` | `false` | État replié initial. |
| `restoreScroll` | `boolean` | `true` | Restaure la position de défilement lors du basculement. |
| `headerJustifyContent` | valeur flex justify | `'space-between'` | Alignement de l'en-tête sur l'axe principal. |
| `headerAlignItems`, `headerAlignContent` | valeurs flex align | `'start'` | Alignement de l'en-tête sur l'axe transversal. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Écarts de l'en-tête. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Jetons de marge intérieure de l'en-tête. |
| `$header` | objet de groupes DOM | — | `$attrs`, `$style`, `$events` du div d'en-tête. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Nombre de colonnes de la grille du corps. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | valeurs d'alignement grille | `'normal'` | Alignement de la grille du corps. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Écarts du corps. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Jetons de marge intérieure du corps. |
| `$body` | objet de groupes DOM | — | `$attrs`, `$style`, `$events` de la grille du corps. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

Constructeur : `separator(options?)`. Un nœud terminal sans enfants.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Séparateur horizontal ou vertical. |
| `color` | `HxColor` | — | Jeton de couleur du séparateur. |
| `size` | `HxSize` | — | Longueur de la ligne (horizontal) ou hauteur (vertical). |

L'espacement utilise `marginX` / `marginY`.

## `basic`

Constructeur : `basic(tag, options?, children?)`.

Rend un élément de base sémantique HX. `tag` est l'un de `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt` ou `fragment`.

Les éléments de base ne prennent pas en charge les jetons de taille/espacement de `HxCommonProps`, `$visible` ni `$disabled` ; ils acceptent uniquement `$model` et les groupes `$attrs` / `$style` / `$events`. Les gestionnaires `$events` utilisent toujours la signature `(event, model, context)`. La balise `fragment` rend `HxFragment` et exige un modèle (propre ou hérité).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Constructeur : `icon(name, options?)`. `name` est l'un des 62 préréglages d'icônes intégrés (`ICON_NAMES` exporté par `@hxbl/page`). Les icônes sont du contenu, à utiliser de préférence dans les boutons, libellés et encadrés.

Les icônes acceptent uniquement `marginT`/`marginR`/`marginB`/`marginL`, `$style` et les `$attrs` `data-hx-*` (un objet ou un tableau de noms `data-hx-*`). Elles ne prennent pas en charge les autres props communes, les infobulles ni les gestionnaires d'événements. Voir la page [Icônes](/components/icons) pour la liste complète des préréglages.

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
