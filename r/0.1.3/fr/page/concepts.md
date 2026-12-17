# Concepts

Le DSL de page est la forme déclarative des composants React HX : chaque nœud rend exactement un composant HX, de sorte qu'un arbre de page est logiquement identique à l'écriture des mêmes composants en React/JSX. Cette page explique les conventions partagées par tous les nœuds.

## Une page est un arbre de données simple

Les constructeurs renvoient des objets simples avec un discriminateur `$nodeType`. Les enfants d'un conteneur vivent dans `$children`, toujours en dernier. Aucun constructeur ne rend quoi que ce soit ; le rendu a lieu uniquement dans `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Le discriminateur est préfixé par `$` afin de ne jamais entrer en collision avec une prop de composant ou un attribut DOM. Les props de composant telles que `color`, `variant` et `$disabled` se trouvent au niveau supérieur du nœud.

Les nœuds conteneurs sont `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` et `drawer`. Les autres nœuds de type conteneur (`tabs`, cellules de tableau) portent le contenu de page imbriqué dans leurs champs. Les emplacements de contenu acceptent des chaînes, des nombres, des éléments React, des tableaux et des nœuds de page imbriqués partout où le type du champ est `PageContentOrReactNode`.

## Conventions d'appel des constructeurs

Chaque constructeur prend les options du parent en premier et les enfants en dernier ; l'une ou l'autre partie peut être omise lorsque le composant a du sens sans elle :

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Les fabriques dont le premier argument est le contenu suivent la même idée pour leur libellé ou leur message :

| Appel | Premier argument | Remarques |
| --- | --- | --- |
| `button(text, options?)` | texte du libellé ou contenu | `text` est requis. |
| `label(text?, options?)` | texte du libellé ou contenu | Omettre `text` lorsqu'il est lié via `$model`/`$field` ; `label(options)` est aussi valide. |
| `badge(text?, options?)` | texte du badge ou contenu | Omettre `text` lorsqu'il est lié via `$model`/`$field` ; `badge(options)` est aussi valide. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | texte ou contenu du libellé du contrôle | Omettre le texte lorsque le contrôle n'a pas de libellé ; `checkbox(options)` est aussi valide. |
| `basic(tag, options?, children?)` | balise sémantique | `tag` est l'une des valeurs `HxBasicTag` ou `fragment`. |
| `icon(name, options?)` | nom d'un préréglage d'icône | Utilise l'un des 62 noms d'icônes intégrés. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | options uniquement | Les variantes formatées prennent le motif en premier : `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | options uniquement | `callout.<kind>({message, ...})` fournit le type préréglé. |
| `page.flex.*` / `page.grid.*` | options et/ou enfants | Marque le nœud construit comme racine de page. |

## Props et les quatre groupes

Les props de composant sont aplaties au niveau supérieur d'un nœud. Quatre groupes sont séparés parce qu'ils concernent le DOM ou la composition au niveau de la page plutôt que les props de composant :

- `$attrs` — attributs DOM transmis tels quels de l'élément rendu.
- `$style` — CSS en ligne (`CSSProperties`).
- `$events` — gestionnaires d'événements DOM avec la signature `(event, model, context)`.
- `$tooltip` — texte, contenu de page ou `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` accepte un objet ou un tableau de noms d'attributs :

- La forme objet associe les attributs HTML à des valeurs simples. Les attributs `data-*` acceptent en plus une fonction `(model, context) => value`, recalculée depuis le modèle à chaque changement. Pour les valeurs `data-*`, `true` est rendu comme une valeur d'attribut vide, `false`/`null`/`undefined` omettent l'attribut, et les autres valeurs sont converties en chaîne.
- La forme tableau est un raccourci lorsque chaque attribut est un indicateur à chaîne vide, par exemple `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Dans la forme objet, `emptyValued` liste les attributs écrits comme chaîne vide, afin de mélanger indicateurs et attributs valorisés dans un même objet :

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Les propriétés explicites ont priorité sur un nom identique dans `emptyValued`. Les noms d'attributs disponibles dépendent de l'élément rendu ; la section `bases` du vocabulaire les liste par type d'élément.

Pour un style personnalisé ou pour localiser des composants, préférez les attributs `data-*` à `className`. Les composants écrivent aussi automatiquement leurs propres attributs `data-hx-*` (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, marqueurs d'enveloppe, marqueurs d'état, ...). Ne transmettez pas ces attributs générés via `$attrs`.

### `$events`

Les gestionnaires reçoivent `(event, model, context)` :

- `event` est l'événement synthétique React.
- `model` est le modèle réactif résolu (explicite ou hérité ; `undefined` lorsqu'il n'y en a pas).
- `context` est le contexte HX (`overlay`, `checks`, infobulle, hiérarchie, thème et langue).

Les noms `onXxx` disponibles dépendent de l'élément rendu. Les gestionnaires `onClick` des boutons et des libellés sont protégés par la garde contre les événements répétés (AEMT) du composant : tant qu'un gestionnaire est en cours d'exécution, un second clic est ignoré ; un gestionnaire renvoyant une promesse maintient la garde jusqu'à sa résolution.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

La forme objet accepte exactement `content`, `position`, `zIndex`, `showDelay` et `hideDelay`. `content` peut être du texte, un nœud de page ou un nœud React. Les icônes et les éléments de base n'acceptent que les groupes DOM pris en charge par leur composant ; voir leurs sections pour plus de détails.

## Props Hx partagées

Chaque nœud liste uniquement les props partagées que son composant accepte réellement. Elles ne sont pas disponibles sur tous les nœuds.

| Prop | Formes | Signification |
| --- | --- | --- |
| `$model` | `HxObject` | Modèle réactif que le nœud lit et modifie. Les conteneurs le propagent (ou le sous-modèle résolu depuis leur propre `$field`) à leurs enfants directs. |
| `$field` | chaîne de chemin | Chemin de champ relatif au `$model` du nœud ; prend en charge `a.b`, `a.b.[0]`, `./`, `../` et `/abs`. Le chemin résolu est exposé automatiquement sous `data-hx-model-path`. |
| `$visible` | booléen \| `(model) => boolean` \| moniteur | Si l'élément est visible (par défaut `true`). Les éléments masqués reçoivent `data-hx-visible="no"`. |
| `$disabled` | booléen \| `(model) => boolean` \| moniteur | Si l'élément est désactivé (par défaut `false`). |
| `$readonly` | booléen \| `(model) => boolean` \| moniteur | État en lecture seule sur les champs de saisie, de saisie formatée, les zones de texte et les sélecteurs de date-heure. |
| `$change` | `{on, handle}` \| tableau de règles | Écouteur de changement du modèle ; renvoyer `'repaint'` (ou un tableau le contenant) pour demander un repaint. |
| Tailles | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Jetons de taille (`xs`, `sm`, `md`, `lg`, `xl`). |
| Marge intérieure | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Jetons de marge intérieure (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Marge extérieure | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Jetons de marge extérieure (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Bordure | `border`, `borderRadius` | Indicateur de bordure et jeton de rayon. |
| Placement de cellule | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Placement de la cellule dans un parent flex ou grille. Ils sont mappés en interne sur les props de style `fGrow` / `gCol` du composant. |

Remarques d'applicabilité :

- Les composants `HxStdProps` ajoutent `$visible` + `$change` ; `HxEditProps` ajoute `$disabled` ; les champs en lecture seule ajoutent `$readonly` ; les composants de formulaire à champ unique ajoutent `$model`/`$field` avec `$field` requis.
- `HxCommonProps` ajoute les props de taille, d'espacement, de bordure et de placement de cellule ; les nœuds peuvent aussi accepter les groupes DOM et `$tooltip` tels qu'indiqués dans leur ensemble de champs.
- `$disabled` est absent de `flex`, `grid`, `panel`, `tabs`, `table` et `pagination`. Les nœuds de superposition ne prennent pas les jetons de taille/espacement ; ils exposent à la place des champs propres aux superpositions.
- Les éléments `basic` acceptent uniquement `$model` et les groupes DOM ; `icon` accepte uniquement les marges, `$style` et les `$attrs` `data-hx-*`.
- La propagation de `$model` passe par `flex`, `grid`, `box`, `panel`, `tabs` et `basic`. Un `$model` enfant explicite remplace celui hérité. Les modèles de superposition reçoivent le modèle transmis à `context.overlay.show(id, model)`.

### Formes d'état réactif

Les formes booléenne, fonction et moniteur fonctionnent de la même manière pour `$visible`, `$disabled` et `$readonly` :

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

La forme fonction est évaluée au montage et lorsque l'identité de la fonction change, mais elle n'est pas réévaluée lors des changements du modèle. Utilisez la forme moniteur pour un état piloté par le modèle. Dans un moniteur, `on` est un chemin ou un tableau de chemins relatifs à `$model` ; `handle` renvoie le nouveau booléen ; `default` fournit la valeur initiale sans appeler `handle`. Un retour `undefined` est traité comme `true` pour `$visible` et comme `false` pour `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` accepte une règle ou un tableau de règles. Il exige que `$model` soit résolu pour s'abonner aux chemins. Renvoyez `null`, `undefined`, rien ou toute autre valeur pour ne pas demander de repaint.

## Liaison au modèle et héritage

Créez un modèle avec `ERO.reactive` depuis [`@hxbl/data`](/data/overview), liez le conteneur racine avec `$model`, et laissez les descendants utiliser `$field` :

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Un conteneur avec `$field` résout ce chemin comme sous-modèle avant de le transmettre aux enfants ; les conteneurs imbriqués poursuivent la propagation. Les nœuds descendants peuvent donc omettre `$model` et utiliser `$field` relativement au modèle hérité. La syntaxe de chemin prend en charge les chemins à points, les index de tableau (`items.[0].name`), les formes relatives par point (`./name`), relatives au parent (`../name`) et absolues (`/customer.name`).

Lorsqu'un modèle est lié, l'élément rendu reçoit `data-hx-model-path` avec le chemin résolu, par exemple `data-hx-model-path="customer.name"`. Il est omis lorsqu'aucun modèle réactif n'est lié.

## Enveloppes With-Label et With-Check

Les nœuds de formulaire qui prennent en charge l'étiquetage et la validation acceptent directement les champs d'enveloppe au lieu d'exiger des nœuds de mise en page supplémentaires.

### Champs with-label

`$label`, `$labelTooltip` et `$labelBox` existent sur `label` et `badge` et sur les champs de formulaire pris en charge. Avec `$label` ou `$labelTooltip`, le nœud est rendu via `HxWithLabel`, en ajoutant une rangée de libellé au-dessus du composant. Sans l'un ou l'autre, le composant simple est rendu et `$labelBox` est ignoré.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` est du contenu de page. `icon` sélectionne `'required'` (par défaut), `'info'`, `'question'`, ou n'importe quel contenu de page/nœud React personnalisé.

### Champs with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox` et `$checkMsg` existent sur les nœuds de formulaire dotés d'une enveloppe with-check ; `upload` prend en charge `$check` et `$checkMsg` mais pas `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` est une règle unique :

- `on` — chemin(s) à surveiller ; par défaut le `$field` du nœud. Listez chaque champ lu par `handle`.
- `handle(event, model, context)` — renvoie `undefined` pour réussir, une chaîne pour un message d'erreur, ou `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — limite les répartitions manuelles `context.checks.check(...)` qui exécutent la règle ; les changements de valeur l'ignorent.
- `alwaysKeepMessageDOM` — rend toujours l'élément de message pour éviter un décalage de mise en page.

Exécutez plusieurs vérifications d'un champ dans un même `handle` et renvoyez la première erreur.

## Internationalisation

Les chaînes transmises aux composants sont des clés i18n lorsqu'elles sont préfixées par `~`, par exemple `label('~Common.Save')`. Le préfixe `~` est résolu via le pack de langue HX installé ; échappez un tilde littéral avec `\~`. Les valeurs liées au modèle peuvent opter pour la traduction avec `valueUseI18N` sur `label`, `badge` et `button`.

## Validation et rendu

`validatePage(tree)` collecte chaque problème trouvé au lieu de lever une exception. `renderRoot` et `renderPage` valident d'abord et lèvent une seule erreur listant tous les problèmes. Voir [Exécution et validation](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
