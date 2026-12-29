# Overlays

Overlay-Knoten beschreiben `HxOverlay`-, `HxDialog`-, `HxDrawer`-, `HxAlert`- und `HxToast`-Vorlagen. Sie sind nicht sichtbar, bis sie angezeigt werden. Jede Vorlage wird über eine eindeutige String-ID registriert; `validatePage` meldet doppelte IDs.

## Vorlagen und benannte Handles

- Direkte Konstruktoren nehmen eine ausdrückliche `id`: `dialog({id: 'edit', ...}, children)`.
- Benannte Handle-Kurzformen legen die ID auf den Methodennamen fest: `dialog.edit(options, children?)` registriert die ID `'edit'`, `drawer.filters(...)` registriert `'filters'` und `overlay.detail(...)` registriert `'detail'`.
- Basis-Handles für Alert und Toast funktionieren genauso: `alert.confirm(...)` und `toast.notice(...)` registrieren diese Methodennamen.
- Preset-Handles für Alert und Toast verwenden verschachtelte Methoden: `alert.question.deleteConfirm(...)` registriert die ID `'deleteConfirm'`, `toast.info.infoToast(...)` registriert die ID `'infoToast'`. Ein Alias für das Preset behält das Verhalten bei: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Direkte Preset-Aufrufe (zum Beispiel `alert.question({...})` oder `toast.success({...})`) erfordern weiterhin eine ausdrückliche eindeutige `id`, damit mehrere Instanzen niemals kollidieren.

Vorlagen aus Event-Handlern auslösen, deren drittes Argument der `HxContext` ist:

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

- `context.overlay.show(id, model)` rendert die Vorlage und übergibt `model` an ihren Inhalt. Das Modell wird in den Inhalt interponiert, sodass Seitenknoten in einem Overlay `$model` weglassen und `$field` relativ zum angezeigten Modell binden können.
- Von außen ausblenden mit `context.overlay.hide(instanceHandle, callback?)` unter Verwendung des nativen Instanz-Handles, das an den Show-Callback übergeben wird.
- Für Schließen-Aktionen, die innerhalb von Overlay-Inhalt gerendert werden, importiere `findClosestHxOverlayInstance` aus `@hxbl/components` und rufe `findClosestHxOverlayInstance(context)?.hide(...)` auf. Es läuft die Kontexthierarchie bis zur nächsten Overlay-Instanz ab, funktioniert also nur innerhalb von Overlay-Inhalt und liefert außerhalb von Overlays `undefined`; verwende es nicht als allgemeinen Ersatz für das native Instanz-Handle.

Overlay-Knoten akzeptieren DOM-Gruppen und `$tooltip`, wo ihr gerenderter Inhalt sie unterstützt, und `$model` ist am Vorlagenknoten verfügbar. Sie erben die Größen-/Abstands-Tokens von `HxCommonProps` nicht.

## `overlay`

Konstruktor: `overlay({id, role, ...options}, children?)` oder `overlay.<handle>({role, ...options}, children?)`. `id` und `role` sind bei der Basisfabrik erforderlich; die Handle-Kurzform liefert `id`.

Basis-Overlay-Vorlage mit ausdrücklicher Rolle. Felder:

| Option | Typ | Beschreibung |
| --- | --- | --- |
| `id` | `string` | Erforderliche eindeutige Vorlagen-ID bei direkten Aufrufen. |
| `role` | `HxOverlayRole` | Erforderliche Rolle: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Breiten-Token des Overlays. |
| `maxHeight` | `HxSize` | Maximalhöhen-Token des Overlays. |
| `autoGrabFocus` | `boolean` | Fokus beim Öffnen übernehmen. |
| `zIndex` | `number` | Reihenfolge im Portal-Stack. |
| `hideOnClickBackdrop` | `boolean` | Beim Klick auf den Hintergrund schließen. |
| `hideOnEscape` | `boolean` | Bei Escape schließen. |
| `tabTrap` | `boolean` | Tastaturfokus im Overlay einsperren. |

Children akzeptieren Seiteninhalt und erhalten das angezeigte Modell. DOM-Gruppen und `$tooltip` gelten für den Inhalt-Container des Overlays.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Konstruktor: `dialog({id, ...options}, children?)` oder `dialog.<handle>({...options}, children?)`. `id` ist bei direkten Aufrufen erforderlich.

Modale Dialogvorlage mit Rolle `"dialog"`. Sie rendert `HxDialog` und akzeptiert `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` und `tabTrap`. Children erhalten das angezeigte Modell; DOM-Gruppen und `$tooltip` gelten für den Inhalt-Container des Dialogs.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Konstruktor: `drawer({id, position?, ...options}, children?)` oder `drawer.<handle>({position?, ...options}, children?)`. `id` ist bei direkten Aufrufen erforderlich.

Edge-Drawer-Vorlage, gerendert mit `HxDrawer`. Sie akzeptiert dieselben Anzeigefelder wie `dialog` plus `position`:

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Drawer-Kante. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Konstruktoren: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, Preset `alert.<preset>({id, message, ...options})` und Preset-Handle `alert.<preset>.<handle>({message, ...options})`.

Alert-Overlay-Vorlage: Basis `HxAlert` oder die vorgefertigten Varianten `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` und `HxQuestionAlert`. Presets sind `info`, `success`, `warn`, `error` und `question`. Direkte Aufrufe erfordern `id`; benannte Basis- und Preset-Handle-Methoden verwenden den Methodennamen als ID.

| Option | Typ | Beschreibung |
| --- | --- | --- |
| `id` | `string` | Erforderliche eindeutige ID bei direkten Aufrufen. |
| `kind` | `HxCalloutKind \| Seiteninhalt` | Preset-Art oder benutzerdefiniertes Icon; erforderlich bei der Basisfabrik. |
| `message` | Seiteninhalt | Erforderliche Hauptnachricht. |
| `leadingFooter`, `tailingFooter` | Seiteninhalt | Benutzerdefinierte Fußzeilen-Buttons; nur bei der Basisfabrik. |
| `confirm` | Funktion | OK-Callback bei den Presets `info`, `success`, `warn` und `error`. |
| `yes` | Funktion | Erforderlicher Bestätigungs-Callback bei `alert.question`. |
| `no` | Funktion | Optionaler Abbruch-Callback bei `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | Anzeigefelder des Overlays | Größen-, Fokus- und Stapeloptionen. |

Das Schließen von Alerts verwendet die Komponentensemantik: Alert schließt nicht bei Hintergrundklick oder Escape. Preset-Varianten ersetzen handgebaute Fußzeilen. Verwende `alert.question` für Bestätigungen.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Konstruktoren: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, Preset `toast.<preset>({id, message, ...options})` und Preset-Handle `toast.<preset>.<handle>({message, ...options})`.

Toast-Benachrichtigungsvorlage: Basis `HxToast` oder die vorgefertigten Varianten `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` und `HxErrorToast`. Presets sind `info`, `success`, `question`, `warn` und `error`. Direkte Aufrufe erfordern `id`; Handle-Methoden verwenden den Methodennamen als ID.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `id` | `string` | erforderlich bei direkten Aufrufen | Eindeutige ID. |
| `type` | `HxCalloutKind \| Seiteninhalt` | — | Preset-Typ oder benutzerdefiniertes Icon bei der Basisfabrik. |
| `message` | Seiteninhalt | — | Erforderliche Nachricht. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Toast-Ecke. |
| `dismissDelay` | `boolean \| number` | — | Umschalter oder Verzögerung für automatisches Ausblenden. |
| `onDismissed` | Funktion | — | Callback beim Ausblenden. |
| `leadingFooter`, `tailingFooter` | Seiteninhalt | — | Benutzerdefinierte Fußzeilen; nur bei der Basisfabrik. |
| `zIndex` | `number` | — | Reihenfolge im Portal-Stack. |

Preset-Toasts rendern einen Dismiss-Button. `info`, `success`, `question` und `warn` blenden standardmäßig automatisch aus; `error` bleibt offen. Toast unterstützt die gemeinsamen Layout-Props nicht.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast hat keine Felder `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Siehe [Overlay](/components/overlay), [Alert](/components/alert) und [Toast](/components/toast).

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
