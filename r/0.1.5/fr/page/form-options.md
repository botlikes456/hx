# Options et sélecteurs

Cette page couvre les contrôles à base d'options, les sélecteurs de date/heure et le téléversement. Comme les entrées de formulaire, ils se lient à un modèle réactif via `$field` (avec `$model` héritable), prennent en charge les champs with-check et with-label notés ci-dessous, et acceptent les groupes DOM et `$tooltip` lorsque leur composant les autorise.

## Sources d'options partagées

`mCheckbox`, `mRadio`, `select`, `mSelect` et `optionsLabel` partagent un même modèle d'option.

Une option est `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` et `selectedLabel` acceptent du contenu de page (chaînes, nœuds de page, nœuds React).

`options` est requis et accepte :

- un tableau statique d'options ; ou
- une fonction fournisseur synchrone/asynchrone `(model, context) => options | Promise<options>`.

Le fournisseur reçoit le modèle et le contexte HX, il peut donc lire le modèle lié. Utilisez `optionsDependsOn` (un chemin ou un tableau de chemins) pour recharger les options dynamiques lorsque les chemins du modèle changent. `onOptionsChange` contrôle ce qui se passe lorsque les options changent : `'none'`, `'clear'` (par défaut) ou une fonction de mappage `(options) => option | undefined`.

Les champs de texte de chargement/vide acceptent du contenu de page et utilisent par défaut les clés i18n HX : `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) et `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Constructeur : `mCheckbox(options)`. `options` et `$field` sont requis.

Groupe de cases à cocher multi-options. La valeur du modèle lié est un tableau de valeurs sélectionnées.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `options` | source d'options | requis | Tableau statique ou fonction fournisseur. |
| `$field` | chaîne | requis | Chemin du modèle lié au tableau de sélection. |
| `optionsDependsOn` | chaîne \| chaîne[] | — | Chemins qui rechargent les options dynamiques. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Comportement lorsque les options changent. |
| `toModel` / `fromModel` | fonction | — | Transformation entre le tableau de valeurs du contrôle et la valeur stockée dans le modèle. |
| `maxChecked` | `number` | — | Nombre maximal d'options pouvant être cochées. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direction de mise en page du groupe. |
| `lanes` | `number` | — | Nombre de voies dans la mise en page. |
| `gapX`, `gapY` | `HxGap` | — | Écarts entre les options. |
| `enterToSwitchValue` | `boolean` | — | Indique si Entrée bascule une option. |
| `spaceToSwitchValue` | `boolean` | — | Indique si Espace bascule une option. |
| `optionsOnLoadKey`, `noOptionsKey` | contenu de page | défauts i18n | Texte de chargement/vide. |
| champs `$check` | champs with-check | — | Enveloppe de validation et message. |
| champs `$label` | champs with-label | — | Rangée de libellé. |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

Voir [MCheckbox](/components/mcheckbox).

## `mRadio`

Constructeur : `mRadio(options)`. `options` et `$field` sont requis.

Groupe de boutons radio multi-options. La valeur du modèle lié est la valeur de l'option sélectionnée.

Il accepte les mêmes champs de source d'options que `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` par défaut `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, champs `$check` et champs `$label`). `mRadio` n'accepte pas `toModel`/`fromModel` ni `maxChecked`.

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

Voir [MRadio](/components/mradio).

## `select`

Constructeur : `select(options)`. `options` et `$field` sont requis.

Liste déroulante à sélection unique avec options statiques, synchrones ou asynchrones, filtrage, tri, positionnement du popup, prise en charge du clavier et enveloppes de validation/libellé optionnelles.

Options communes : `options`, `optionsDependsOn`, `onOptionsChange` (par défaut `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (par défaut `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (par défaut `true`), `filterWhenOptionExceed` (par défaut `8`), `minPopupWidth`, `maxPopupHeight` (par défaut `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (par défaut `true`), `enterToOpenPopup` (par défaut `false`), `spaceToOpenPopup` (par défaut `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), champs `$check` et champs `$label`.

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

Voir [Select](/components/select).

## `mSelect`

Constructeur : `mSelect(options)`. `options` et `$field` sont requis.

Liste déroulante à sélection multiple. La valeur du modèle est un tableau (ou transformée avec `toModel`/`fromModel`). Elle partage les options de `select` et ajoute :

- `compact` — affichage compact des valeurs sélectionnées.
- `toModel` / `fromModel` — transformation entre le tableau de valeurs et la valeur stockée dans le modèle.
- `selectedLabel` — moteur de rendu personnalisé du libellé de sélection.
- `clearable` vaut `true` par défaut (alors que `select` vaut `false` par défaut).

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

Voir [MSelect](/components/mselect).

## Sélecteurs de date et d'heure

Constructeurs : `datetime(options)`, `date(options)`, `time(options)`. `$field` est requis ; `$model` peut être hérité.

Les trois rendent `HxDateTimePicker` (ou la composition with-check / with-label) avec une saisie formatée et un popup calendrier/heure. Leurs formats d'affichage dépendent du type par défaut :

| Nœud | `displayFormat` par défaut |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Si `displayFormat`/`availableParts` ne couvrent pas une date complète ou une séquence d'heure valide, le sélecteur se rabat sur `HxFormatInput`. Le format de la valeur du modèle suit les valeurs par défaut configurées pour la racine date-heure/date/heure, sauf si `valueFormat` est défini.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `displayFormat` | chaîne de format ou fonction | défaut du type | Motif d'affichage Hx (`@d...`), chaîne de format dayjs ou fonction renvoyant un ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Parties de date/heure disponibles lorsque `displayFormat` est une chaîne de format ou une fonction. |
| `defaultValue` | parties par défaut | — | Utilisé lorsque la valeur du modèle est manquante et pour compléter les valeurs partielles. |
| `valueFormat` | `HxDateTimeRelatedFormat` | défaut configuré | Format de la valeur du modèle. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Premier jour de la semaine. |
| `weekendDays` | liste de jours de week-end | `'default'` | Jours mis en évidence comme week-end. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Locale du calendrier ; `'gregory'` force le calendrier grégorien. |
| `enterToOpenPopup` | `boolean` | `false` | Indique si Entrée ouvre le popup. |
| `spaceToOpenPopup` | `boolean` | `true` | Indique si Espace ouvre le popup. |
| `popupPosition` | `'top' \| 'bottom'` | — | Emplacement du popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Alignement du popup. |
| `clearable` | `boolean` | `false` | Indique si la valeur peut être effacée. |
| `placeholder` | `boolean` | `true` | Affiche un texte indicatif lorsqu'il est vide. |
| `placeholderKey` | contenu de page | `~HxCommon.DtpPlaceholder` | Contenu du texte indicatif. |
| `calendarIcon` | contenu de page | — | Icône de calendrier personnalisée. |
| `zIndex`, `gapToEdge` | `number` | — | Empilement du popup et écart au bord. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | contenu de page | défauts i18n | Contenus des boutons d'action du popup. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Indique si les changements de valeur sont synchronisés immédiatement avec le modèle ou à la confirmation. |
| champs `$check` | champs with-check | — | Enveloppe de validation et message. |
| champs `$label` | champs with-label | — | Rangée de libellé. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Voir [DateTimePicker](/components/date-time-picker).

## `upload`

Constructeur : `upload(options)`. `upload`, `download` et `$field` sont requis.

Le modèle stocke un tableau de valeurs `HxUploadFile`. `read`/`write` transforment le stockage du modèle ; `upload`/`download`/`preview`/`thumbnail` implémentent les entrées-sorties.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `upload` | fonction | requis | Téléverse des fichiers et renvoie les entrées de fichiers téléversés. |
| `download` | fonction | requis | Télécharge un fichier stocké. |
| `$field` | chaîne | requis | Chemin du modèle lié au tableau de fichiers. |
| `color` | `HxUploadColor` | `'primary'` | Schéma de couleurs. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Présentation en bouton, glisser-déposer ou galerie. |
| `maxFileCount` | `number` | — | Nombre maximal de fichiers. |
| `maxFileSize` | `number` | — | Taille maximale de fichier. |
| `accept` | `string \| string[]` | — | Types MIME/extensions acceptés. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Indication de capture native. |
| `read` / `write` | fonction | — | Transforment le stockage du modèle. |
| `preview` / `thumbnail` | fonction | — | Fournisseurs d'aperçu / de vignette. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | contenu de page | défauts i18n | Texte du bouton / de la zone de téléversement. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | champs with-check | — | Validation ; upload prend en charge `$check` et `$checkMsg` mais **pas** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | champs with-label | — | Rangée de libellé. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

Voir [Upload](/components/upload).

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
