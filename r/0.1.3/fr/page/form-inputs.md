# Entrées de formulaire

Les nœuds de contrôle de formulaire se lient directement à un modèle réactif : `$field` est requis et nomme le chemin à lire/écrire, tandis que `$model` peut être omis lorsqu'il est hérité d'un conteneur ancêtre (`flex`, `grid`, `box`, `panel`, `tabs` ou `basic`). Tous prennent en charge `$visible`, `$disabled`, `$change`, les champs with-label et les champs with-check décrits dans [Concepts](/page/concepts), sauf indication contraire.

## `input`

Constructeurs : `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` laisse `type` à `HxInput` ; `input.text` écrit `text` ; `input.pwd` écrit `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` et `input.datetime(pattern, options)` sont des fabriques de saisie formatée décrites ci-dessous ; elles sont aussi disponibles sur le même objet d'espace de noms `input`.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Modèle réactif ; peut être hérité. |
| `$field` | chaîne | requis | Chemin de champ à lier. |
| `placeholder` | contenu de page | — | Texte indicatif affiché lorsqu'il est vide ; les chaînes conservent la sémantique i18n `~key`. |
| `prefix`, `suffix` | tableaux de contenu de page | — | Contenu affiché avant/après la saisie dans l'enveloppe HxInputBox. |
| `selectAll` | `boolean` | `true` | Sélectionne tout le texte au focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Met à jour le modèle uniquement à la perte de focus ou sur Entrée ; sinon applique `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Délai de debounce en millisecondes avant validation ; les valeurs négatives sont ramenées à `0`. |
| `toModel` | `(value, context) => any` | — | Convertit la valeur d'affichage en valeur stockée dans le modèle. |
| `fromModel` | `(value, context) => string` | — | Convertit la valeur du modèle en valeur d'affichage. |
| `$box` | objet de groupes DOM | — | `$attrs` / `$style` / `$events` du div d'enveloppe HxInputBox. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | champs with-check | — | Enveloppe with-check et message de validation. |
| `$label`, `$labelTooltip`, `$labelBox` | champs with-label | — | Rangée de libellé au-dessus de la saisie. |

Le rendu choisit automatiquement le bon composant HX : `HxInput` simple, `HxWithCheckInput`, ou la composition correspondante `HxWithLabel` / `HxWithLabel(HxWithCheckInput)`.

### Libellés de préfixe et suffixe intégrés

Pour les ornements intégrés, enveloppez le contenu dans `label(...)` et transmettez les crochets de style à activer explicitement via `$attrs` :

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — chaque `HxLabel` intégré dans un préfixe/suffixe.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — uniquement les libellés texte de ce côté (jamais les libellés d'icône). Les libellés texte adjacents du même côté suppriment automatiquement la marge intérieure dupliquée.
- `data-hx-label-svg-icon` — libellés intégrés uniquement composés d'une icône ; à combiner uniquement avec `data-hx-label-input-embed`.
- Si un attribut a besoin d'une valeur, utilisez la forme objet avec `emptyValued` pour les indicateurs.

Les mêmes attributs fonctionnent sur les nœuds `input` et de saisie formatée car tous sont rendus via `HxInputBox`. Voir le [composant Input](/components/input) et [Saisie formatée](/components/format-input).

## Saisies formatées

Constructeurs :

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

Le motif est le premier argument ; `$field` est requis dans `options`. Elles acceptent les mêmes options communes de saisie que `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, champs `$check`, champs `$label`) et ajoutent :

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `pattern` | chaîne de motif ou motif analysé | requis | Motif `@n...`, `@i...` ou `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Format de la valeur du modèle pour les motifs date-heure ; valide uniquement pour les motifs date-heure. |
| `defaultValue` | défaut temporel | — | Parties par défaut des motifs date-heure ; valide uniquement pour les motifs date-heure. |
| `charPlaceholderOnEmpty` | `boolean` | — | Affiche des tirets de remplacement pendant qu'une saisie de motif date-heure est vide ; valide uniquement pour les motifs date-heure. |

La validation vérifie aussi les options propres aux motifs : `valueFormat`, `defaultValue` et `charPlaceholderOnEmpty` sont rejetés sur les motifs nombre et entier. Le nœud rend `HxFormatInput`, ou les compositions with-check / with-label selon les besoins.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

Pour la syntaxe des motifs, voir la documentation [Saisie formatée](/components/format-input).

## `textarea`

Constructeur : `textarea(options)`. `$field` est requis ; `$model` peut être hérité.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Nombre initial de lignes visibles. |
| `autoRows` | `boolean \| number` | — | Comportement de croissance automatique ; un nombre fixe une limite de lignes. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | Comportement de redimensionnement CSS. |
| `charLimit` | `number` | — | Nombre maximal de caractères. |
| `placeholder` | contenu de page | — | Texte indicatif. |
| `selectAll` | `boolean` | `true` | Sélectionne tout le texte au focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Valide uniquement à la perte de focus ou sur Entrée. |
| `emitChangeDelay` | `number` | `150` | Délai de debounce en millisecondes. |
| `$box` | objet de groupes DOM | — | Groupes DOM du div d'enveloppe ; avec validation, `$checkBox` y est fusionné. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | champs with-check | — | Enveloppe de validation et message. |
| `$label`, `$labelTooltip`, `$labelBox` | champs with-label | — | Rangée de libellé. |

Rend `HxTextarea`, `HxWithCheckTextarea` ou la composition with-label. Voir [Textarea](/components/textarea).

## `checkbox`

Constructeur : `checkbox(text?, options?)` ou `checkbox(options)`. `$field` est requis ; `$model` peut être hérité.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `text` | contenu de page | — | Texte du libellé, nœud de page ou nœud React ; premier argument optionnel du constructeur. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Paire de valeurs cochée/non cochée. Un troisième élément est un prédicat qui décide si une valeur du modèle est cochée. |
| `enterToSwitchValue` | `boolean` | `false` | Indique si Entrée bascule la valeur. |
| `spaceToSwitchValue` | `boolean` | `true` | Indique si Espace bascule la valeur. |
| champs `$check` | champs with-check | — | Enveloppe de validation et message. |
| champs `$label` | champs with-label | — | Rangée de libellé. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Rend `HxCheckbox` ou `HxWithCheckCheckbox` avec enveloppe with-label optionnelle. Voir [Checkbox](/components/checkbox).

## `radio`

Constructeur : `radio(text?, options?)` ou `radio(options)`. `$field` est requis ; `$model` peut être hérité.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `text` | contenu de page | — | Texte du libellé, nœud de page ou nœud React ; premier argument optionnel du constructeur. |
| `values` | `HxRadioValuePair` | `[true, false]` | Paire de valeurs cochée/non cochée, avec éventuellement un prédicat. |
| `allowUnchecked` | `boolean` | `false` | Permet d'effacer un bouton radio déjà sélectionné. |
| `enterToSwitchValue` | `boolean` | `false` | Indique si Entrée sélectionne le bouton radio. |
| `spaceToSwitchValue` | `boolean` | `true` | Indique si Espace sélectionne le bouton radio. |
| champs `$check` | champs with-check | — | Enveloppe de validation et message. |
| champs `$label` | champs with-label | — | Rangée de libellé. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Rend `HxRadio` ou `HxWithCheckRadio` avec enveloppe with-label optionnelle. Voir [Radio](/components/radio).

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
