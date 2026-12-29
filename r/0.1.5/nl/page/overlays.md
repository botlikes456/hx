# Overlays

Overlaynodes beschrijven sjablonen voor `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` en `HxToast`. Ze zijn niet zichtbaar tot ze worden getoond. Elk sjabloon wordt geregistreerd met een unieke string-id; `validatePage` meldt dubbele ids.

## Sjablonen en benoemde handles

- Directe constructors nemen een expliciete `id`: `dialog({id: 'edit', ...}, children)`.
- Benoemde handle-shorthands zetten de id op de methodenaam: `dialog.edit(options, children?)` registreert id `'edit'`, `drawer.filters(...)` registreert `'filters'` en `overlay.detail(...)` registreert `'detail'`.
- Benoemde alert- en toast-handles werken op dezelfde manier: `alert.confirm(...)` en `toast.notice(...)` registreren die methodenamen.
- Preset-handles voor alert en toast gebruiken geneste methoden: `alert.question.deleteConfirm(...)` registreert id `'deleteConfirm'`, `toast.info.infoToast(...)` registreert id `'infoToast'`. Een alias voor de preset behoudt het gedrag: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Directe preset-aanroepen (bijvoorbeeld `alert.question({...})` of `toast.success({...})`) vereisen nog steeds een expliciete unieke `id` zodat meerdere instanties nooit botsen.

Trigger sjablonen vanuit eventhandlers, waarvan het derde argument de `HxContext` is:

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` rendert het sjabloon en geeft `model` door aan de inhoud. Het model wordt in de inhoud geïnterposeerd, zodat paginanodes in een overlay `$model` kunnen weglaten en `$field` relatief aan het getoonde model kunnen binden.
- Verberg van buiten met `context.overlay.hide(instanceHandle, callback?)` met de native instantiehandle die aan de tooncallback wordt meegegeven.
- Voor sluitacties die in overlayinhoud worden gerenderd, importeer je `findClosestHxOverlayInstance` uit `@hxbl/components` en roep je `findClosestHxOverlayInstance(context)?.hide(...)` aan. Het loopt door de contexthiërarchie naar de dichtstbijzijnde overlay-instantie, dus het werkt alleen binnen overlayinhoud en geeft `undefined` terug buiten overlays; gebruik het niet als algemene vervanging voor de native instantiehandle.

Overlaynodes accepteren DOM-groepen en `$tooltip` waar hun gerenderde inhoud deze ondersteunt, en `$model` is beschikbaar op de sjabloonnode. Ze erven de grootte-/ruimtetokens van `HxCommonProps` niet.

## `overlay`

Constructor: `overlay({id, role, ...options}, children?)` of `overlay.<handle>({role, ...options}, children?)`. `id` en `role` zijn vereist op de basisfabriek; de handle-shorthand levert `id`.

Basis-overlaysjabloon met een expliciete rol. Velden:

| Optie | Type | Beschrijving |
| --- | --- | --- |
| `id` | `string` | Vereiste unieke sjabloon-id bij directe aanroepen. |
| `role` | `HxOverlayRole` | Vereiste rol: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Overlay-breedtetoken. |
| `maxHeight` | `HxSize` | Token voor maximale overlayhoogte. |
| `autoGrabFocus` | `boolean` | Focus pakken bij openen. |
| `zIndex` | `number` | Stapelvolgorde van portaal. |
| `hideOnClickBackdrop` | `boolean` | Sluiten bij klikken op de backdrop. |
| `hideOnEscape` | `boolean` | Sluiten met Escape. |
| `tabTrap` | `boolean` | Toetsenbordfocus in de overlay opsluiten. |

Children accepteren paginainhoud en ontvangen het getoonde model. DOM-groepen en `$tooltip` gelden voor de inhoudscontainer van de overlay.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Constructor: `dialog({id, ...options}, children?)` of `dialog.<handle>({...options}, children?)`. `id` is vereist bij directe aanroepen.

Modaal dialoogsjabloon met rol `"dialog"`. Het rendert `HxDialog` en accepteert `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` en `tabTrap`. Children ontvangen het getoonde model; DOM-groepen en `$tooltip` gelden voor de inhoudscontainer van de dialoog.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Constructor: `drawer({id, position?, ...options}, children?)` of `drawer.<handle>({position?, ...options}, children?)`. `id` is vereist bij directe aanroepen.

Randdrawersjabloon gerenderd met `HxDrawer`. Het accepteert dezelfde weergavevelden als `dialog` plus `position`:

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Drawerrand. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Constructors: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, preset `alert.<preset>({id, message, ...options})` en preset-handle `alert.<preset>.<handle>({message, ...options})`.

Alert-overlaysjabloon: basis-`HxAlert` of de vooraf gebouwde varianten `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` en `HxQuestionAlert`. Presets zijn `info`, `success`, `warn`, `error` en `question`. Directe aanroepen vereisen `id`; benoemde basis- en preset-handlemethoden gebruiken de methodenaam als id.

| Optie | Type | Beschrijving |
| --- | --- | --- |
| `id` | `string` | Vereiste unieke id bij directe aanroepen. |
| `kind` | `HxCalloutKind \| page content` | Presetsoort of aangepast pictogram; vereist op de basisfabriek. |
| `message` | paginainhoud | Vereist hoofdbericht. |
| `leadingFooter`, `tailingFooter` | paginainhoud | Aangepaste footerknoppen; alleen basisfabriek. |
| `confirm` | functie | OK-callback op `info`-, `success`-, `warn`- en `error`-presets. |
| `yes` | functie | Vereiste bevestigingscallback op `alert.question`. |
| `no` | functie | Optionele annuleringscallback op `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | overlay-weergavevelden | Grootte-, focus- en stapelingsopties. |

Het sluiten van een alert gebruikt de componentsemantiek: alert sluit niet op backdrop of Escape. Presetvarianten vervangen handgebouwde footers. Gebruik `alert.question` voor bevestigingen.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Constructors: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, preset `toast.<preset>({id, message, ...options})` en preset-handle `toast.<preset>.<handle>({message, ...options})`.

Toastmeldingssjabloon: basis-`HxToast` of de vooraf gebouwde varianten `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` en `HxErrorToast`. Presets zijn `info`, `success`, `question`, `warn` en `error`. Directe aanroepen vereisen `id`; handlemethoden gebruiken de methodenaam als id.

| Optie | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `id` | `string` | vereist bij directe aanroepen | Unieke id. |
| `type` | `HxCalloutKind \| page content` | — | Presettype of aangepast pictogram op de basisfabriek. |
| `message` | paginainhoud | — | Vereist bericht. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Toasthoek. |
| `dismissDelay` | `boolean \| number` | — | Schakelaar of vertraging voor automatisch sluiten. |
| `onDismissed` | functie | — | Sluitcallback. |
| `leadingFooter`, `tailingFooter` | paginainhoud | — | Aangepaste footers; alleen basisfabriek. |
| `zIndex` | `number` | — | Stapelvolgorde van portaal. |

Preset-toasts renderen een knop Sluiten. `info`, `success`, `question` en `warn` sluiten standaard automatisch; `error` blijft open. Toast ondersteunt de gedeelde layoutprops niet.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast heeft geen velden `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Zie [Overlay](/components/overlay), [Alert](/components/alert) en [Toast](/components/toast).

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
