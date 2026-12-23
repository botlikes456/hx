# Acties en structuur

Deze pagina documenteert de actiebesturingselementen en de structuurnodes die data organiseren: knoppen, dropdownmenu's, knopbalken, tabbladen, tabellen en paginering.

## `button`

Constructor: `button(text, options?)`. `text` is vereist en mag een string, paginanode of React-node zijn.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Kleurenschema. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Visuele stijl. |
| `uppercase` | `boolean` | `true` | Uppercase-teksttransformatie. Genegeerd wanneer `$field` is opgegeven tenzij `valueUseI18N` is ingesteld. |
| `valueUseI18N` | `boolean` | `false` | Vertaal de modelgebonden tekst wanneer `$field` is ingesteld. |
| `$model`, `$field` | modelbinding | — | Wanneer `$field` is ingesteld, wordt de knoptekst uit het modelfeld gelezen en wordt `text` genegeerd. |

Buttons ondersteunen `$visible`, `$disabled`, `$change`, de gedeelde grootte-/ruimte-/rand-/celprops, DOM-groepen en `$tooltip`. Klikken gaan in `$events.onClick`; de handler ontvangt `(event, model, context)` en is beschermd door de herhaalde-eventbewaking (AEMT) van de component.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Zie [Button](/components/button).

## `actions`

Constructor: `actions({tailing, leading?, ...options})`. `tailing` is vereist.

Een dropdown-actiemenu met een configureerbare trigger en gegroepeerde actieknoppen in een popup.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `tailing` | paginainhoud / actiegroepen | vereist | Popup-acties: knop(pen), een groep of geneste groepen; geneste arrays vormen groepen gescheiden door scheidingslijnen. |
| `leading` | paginainhoud / actiegroepen | trigger met alleen pictogram | Triggerinhoud: string, paginanode/React-node (`HxLabel`/`HxButton`) of actiegroep(en). |
| `color` | `HxColor` | `'primary'` | Kleurenschema van de trigger. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Triggervariant; `link` wordt niet ondersteund. |
| `popupPosition` | `'top' \| 'bottom'` | — | Popupplaatsing. |
| `popupAlignTo` | `'left' \| 'right'` | — | Popupuitlijning ten opzichte van de trigger. |
| `zIndex`, `gapToEdge` | `number` | — | Popuplaag en randruimte van viewport. |
| `justifyContent`, `alignItems`, `alignContent` | flex-uitlijningswaarden | — | Uitlijning van de flexcontainer van actions. |
| `gapX`, `gapY` | `HxGap` | — | Ruimtes van de flexcontainer van actions. |

`actions` ondersteunt `$visible`, `$change`, `$disabled`, `$model`-doorgifte, de gedeelde grootte-/ruimte-/rand-/celprops, DOM-groepen en `$tooltip`. Het heeft geen `$field`.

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

Zie [Actions](/components/actions).

## `buttonBar`

Constructors: `buttonBar(options?)` en `buttonBar.compact(options?)`.

Een flexibele knopbalk met leading- en tailing-groepen en automatische uitlijning. `leading` en `tailing` accepteren paginainhoud of arrays van paginainhoud.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `leading`, `tailing` | paginainhoud of array | — | Leading- en tailing-knopgroepen. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Layoutrichting van de balk. |
| `wrap` | `boolean` | `true` | Knopgroepen over meerdere regels wrappen. |
| `alignItems`, `alignContent` | flex-uitlijningswaarden | — | Kruis-as-uitlijning van de balkinhoud. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Ruimtes tussen knoppen. |
| `compact` | `boolean` | — | Geschreven door `buttonBar.compact`; rendert `HxCompactButtonBar` met nul interne padding. |

Uitlijning is automatisch: `space-between` wanneer beide groepen bestaan, `start` voor alleen leading en `end` voor alleen tailing. De balk accepteert `$visible`, `$change`, gedeelde layoutprops, DOM-groepen en `$tooltip`; het heeft geen `$disabled` of `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Zie [ButtonBar](/components/button-bar).

## `tabs`

Constructor: `tabs({content, ...options})`. `content` is een niet-lege array van tabbladbeschrijvingen.

Elke tabbladbeschrijving is `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` en `body` accepteren paginainhoud, zodat paginanodes in tabbladen kunnen worden genest. Per tabblad accepteren `$visible`/`$disabled` boolean-, functie- en monitorvormen. De tabs-node geeft zijn model door aan tabbladinhoud.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | vereist | Niet-lege array van `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Container gebruikt voor de tabbody. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | tab-paddingtokens | — | Padding in het tabbladinhoudsgebied. |
| `restoreScroll` | `boolean` | `true` | Scrollpositie herstellen bij wisselen van tabbladen. |

`tabs` accepteert ook de gedeelde rand-, grootte-/ruimte- en celplaatsingsprops, `$visible`, `$change`, `$model`, DOM-groepen en `$tooltip`; het heeft geen `$disabled` of `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

De standaard `contentContainerType: 'grid'` wikkelt elke tabbody in een 12-kolomsgrid, dus een body-grid over de volledige breedte heeft `gridColumnSpan: 12` nodig (of stel `contentContainerType: 'block'` in).

Zie [Tabs](/components/tabs).

## `table`

Constructor: `table({headers, columns, $field, ...options})`. `headers`, `columns` en `$field` zijn vereist; `$model` mag worden geërfd.

De modelwaarde op `$field` is de rijarray. Paginanodes in celinhoud ontvangen elke rij als hun `$model`, zodat cellen rijvelden binden met `$field` relatief aan de rij. Koppen, cellen, opties en i18n-sleutels accepteren paginainhoud.

- `headers` — array van kopcellen; `title` accepteert paginainhoud, plus de HxTable-kopopties (`width`, ...).
- `columns` — array van kolomentries `{content}` of een functie `(tableModel, rows, row, rowIndex) => column entries`. Kolommen kunnen gewone cellen, geneste cellen of groepscellen over de volledige breedte zijn.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `headers` | kopcellen | vereist | Definities van koprijen. |
| `columns` | kolomentries of functie | vereist | Celrenderers; paginainhoud ontvangt elke rij als `$model`. |
| `$field` | string | vereist | Modelpad van de rijarray. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Zichtbaarheid van rasterlijnen. |
| `stripeRow` | `boolean` | `true` | Afwisselende rijachtergrond. |
| `scrollHeight` | `number` | — | Hoogte van scrollcontainer. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Maak voorloop-/achterloopkolommen vast. |
| `rowIndex` | `boolean` | `false` | Een rij-indexkolom tonen. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Maatvoering van rij-indexkolom. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | geneste-rijopties | `32`, `false`, `true` | Geneste rij-layout en hovergedrag. |
| `pagination` | tabelpageringsconfiguratie | — | Geneste `HxPagination`-configuratie met paginainhoudsleutels en eigen `$field`/`$model`. |
| `buttons` | tabelknoppenconfiguratie | — | Footerknoppen (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Verwijderwachtrij over pagina's heen behouden. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Layout van footerknoppen. |
| `sortColumns` | sorteer-kolomentries | — | Schakelt sorteren in; entries hebben `key`, paginainhoud `text` en `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | filter-kolomentries | — | Schakelt filteren in; entries hebben `key`, paginainhoud `text`, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) en pagina-`options`. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Triggeringsmodus voor fuzzy zoeken. |
| `onCriteriaChanged` | functie | — | Server-side fetch wanneer sorteer-/filter-/fuzzy-/pageringscriteria veranderen. |
| `renderPrepare` | functie | — | Client-side rijvoorbereiding voor sorteren, filteren, fuzzy zoeken en paginering. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Formulierweergave / kopweglatingsmodi. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Popuplaaginstellingen voor sorteer-/filterpanelen. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | paginainhoud | i18n-standaarden | Alle tabeltekstsleutels accepteren paginainhoud; standaarden zijn `~HxCommon.Table*` / `~HxCommon.*Button`-sleutels. |
| `$check`-velden | with-check-velden | — | Validatiewrapper; samengesteld via `HxWithCheckWithSupplyOn` omdat er geen vooraf gebouwde tabelwrapper bestaat. |
| `$label`-velden | with-label-velden | — | Labelrij. |

Client-side renderen combineert `renderPrepare` met het geneste `pagination`-object; server-side renderen wisselt rijen via `onCriteriaChanged`. De tabel heeft geen `$disabled`. Zie [Table](/components/table) voor de volledige criteriavormen en het voorbereidingscontract.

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

Constructor: `pagination({$model?, $field?, ...options})`. `$model` is vereist tenzij geërfd; `$field` is optioneel.

Het model (of het subobject op `$field`) bevat `HxPaginationData`-velden: `pageNumber`, `pageSize`, `totalPages` en `totalItems`.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Waarden die worden aangeboden in de paginagrootteselect. |
| `showPageSize` | `boolean` | `false` | De paginagroottekeuze tonen. |
| `read` / `write` | functie | — | Pagineringopslag aanpassen. |
| `onPageNumberChange` | async callback | — | Callback bij paginanummerwijziging; mag weigeren om terug te draaien. |
| `onPageSizeChange` | async callback | — | Callback bij paginagroottewijziging; mag weigeren om terug te draaien. |
| `onPageChanged` | async callback | — | Gecombineerde paginawijzigingscallback. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Positie van laadindicator. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | paginainhoud | i18n-standaarden | Totaal-/paginatekstsleutels. |
| `alignContent` | flex align-content-waarde | — | Layout van pagineringsinhoud. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Ruimtes tussen pageringsbesturingselementen. |

De pagineringsnode ondersteunt `$visible`, `$change`, `$model`/`$field`, gedeelde flex-/layoutprops, DOM-groepen en `$tooltip`. Het ondersteunt `$disabled` niet. Zie [Pagination](/components/pagination).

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
