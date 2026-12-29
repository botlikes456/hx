# Affichage

Les nœuds d'affichage rendent du contenu en lecture seule : texte, étiquettes de statut, bannières d'encadré et texte d'affichage d'options. Ils prennent en charge la liaison partagée `$model`/`$field`, l'état réactif et les groupes DOM lorsque le composant sous-jacent les autorise.

## `label`

Constructeur : `label(text?, options?)` ou `label(options)`. Le texte peut être omis lorsque le libellé est lié au modèle via `$model`/`$field`.

`label` rend `HxLabel` : texte statique, valeur du modèle, ou nœud de page/nœud React imbriqué.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `text` | contenu de page | — | Texte, nœud de page ou nœud React ; les chaînes commençant par `~` sont des clés i18n. |
| `color` | `HxColor` | — | Jeton de couleur du texte (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Rend un arrière-plan opaque en utilisant `color`. |
| `clickable` | `boolean` | — | Active le style cliquable. |
| `hoverable` | `boolean` | — | Active le style au survol. |
| `hovered` | `boolean` | — | Force l'état survolé indépendamment du pointeur. |
| `active` | `boolean` | — | Marque le libellé comme actif. |
| `indent` | `boolean` | — | Indente le contenu en ligne des deux côtés. |
| `valueUseI18N` | `boolean` | `false` | Applique la traduction i18n à la valeur liée via `$model`/`$field`. |
| `format` | `HxFormats` | — | Formate la valeur liée (`df`, `nf0`, `nf2`, ...) ; remplace la traduction i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | champs with-label | — | Rend le libellé via `HxWithLabel` lorsque `$label` ou `$labelTooltip` est défini. |

Les libellés liés au modèle acceptent `$model`/`$field` ; `$disabled`, `$visible` et `$change` sont pris en charge. Les crochets de style de scénario tels que `data-hx-label-single-line-ellipsis` sont des attributs `data-hx-*` à activer explicitement et à transmettre via `$attrs`. Voir le [composant Label](/components/label) pour les détails du composant sous-jacent.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Constructeur : `badge(text?, options?)` ou `badge(options)`. Le texte peut être omis lorsqu'il est lié via `$model`/`$field`.

Un badge construit sur `HxLabel` pour les étiquettes de statut, les compteurs et les annotations.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `text` | contenu de page | — | Texte du badge, nœud de page ou nœud React. Lorsque `$model` et `$field` sont définis, le texte du badge provient à la place de la valeur du modèle. |
| `color` | `HxColor` | `'primary'` | Thème de couleur du badge. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Style visuel. |
| `size` | `'sm' \| 'std'` | `'sm'` | Taille du badge. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Rayon des coins, y compris le rayon en pilule. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Marge intérieure horizontale, y compris `text-indent` pour aligner avec les indentations des libellés. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Indicateurs de style interactif. |
| `indent` | `boolean` | — | Indente le contenu en ligne des deux côtés. |
| `valueUseI18N` | `boolean` | `false` | Traduit la valeur du modèle liée via `$model`/`$field`. |
| `format` | `HxFormats` | — | Formate la valeur liée ; remplace la traduction i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | champs with-label | — | Enveloppe via `HxWithLabel`. |

Les badges prennent en charge `$disabled`, `$visible` et `$change`. Voir le [composant Badge](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Constructeurs : `callout({kind, message, ...options})` et les fabriques préréglées `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Une bannière avec une icône et un message. La forme de base exige `kind`, qui peut être une valeur préréglée `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) ou un nœud de page/nœud React d'icône personnalisé. Les fabriques préréglées remplissent le type et n'exigent que `message`.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| contenu de page | — | Requis sur la fabrique de base. Type préréglé ou nœud d'icône personnalisé. |
| `message` | contenu de page | — | Requis. Contenu affiché à côté de l'icône. |
| `justifyContent`, `alignItems`, `alignContent` | valeurs flex align | — | Alignement flex du conteneur de l'encadré. |
| `gapX`, `gapY` | `HxGap` | — | Écarts à l'intérieur de l'encadré. |

Il accepte aussi les props communes standard `HxFlex` (taille, marge intérieure, marge extérieure, bordure, placement de cellule), `$model`, les groupes DOM et `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Voir le [composant Callout](/components/callout).

## `optionsLabel`

Constructeur : `optionsLabel({options, $field, ...options})`. `options` et `$field` sont requis ; `$model` peut être hérité.

Rend le texte d'affichage de l'option sélectionnée dans le modèle (ou d'une liste d'options sélectionnées). Il accepte la source d'options partagée décrite dans [Options et sélecteurs](/page/form-options) :

- `options` — un tableau statique de `{value, label, selectedLabel?, $visible?, $disabled?}`, ou une fonction synchrone/asynchrone `(model, context) => options`.
- `optionsDependsOn` — chemin(s) dont le changement recharge les options dynamiques.
- `onOptionsChange` — `'none'` ou `'clear'` ou une fonction de mappage.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — contenu de page pour les états de chargement, vide et introuvable (les valeurs par défaut sont les clés i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` et `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — enveloppe with-label.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

Voir le [composant Options Label](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
