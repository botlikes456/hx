# Overlay

I nodi overlay descrivono i modelli di `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` e `HxToast`. Non sono visibili finché non vengono mostrati. Ogni modello viene registrato con un id stringa univoco; `validatePage` segnala gli id duplicati.

## Modelli e handle con nome

- I costruttori diretti richiedono un `id` esplicito: `dialog({id: 'edit', ...}, children)`.
- Le scorciatoie con handle con nome fissano l'id al nome del metodo: `dialog.edit(options, children?)` registra l'id `'edit'`, `drawer.filters(...)` registra `'filters'` e `overlay.detail(...)` registra `'detail'`.
- Gli handle di alert e toast di base funzionano allo stesso modo: `alert.confirm(...)` e `toast.notice(...)` registrano quei nomi di metodo.
- Gli handle predefiniti di alert e toast usano metodi annidati: `alert.question.deleteConfirm(...)` registra l'id `'deleteConfirm'`, `toast.info.infoToast(...)` registra l'id `'infoToast'`. L'aliasing del preset conserva il comportamento: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Le chiamate dirette ai preset (ad esempio `alert.question({...})` o `toast.success({...})`) richiedono comunque un `id` esplicito univoco, così più istanze non collidono mai.

Attiva i modelli dai gestori di eventi, il cui terzo argomento è l'`HxContext`:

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

- `context.overlay.show(id, model)` renderizza il modello e passa `model` al suo contenuto. Il modello viene interposto nel contenuto, quindi i nodi di pagina all'interno di un overlay possono omettere `$model` e collegare `$field` relativo al modello mostrato.
- Nascondi dall'esterno con `context.overlay.hide(instanceHandle, callback?)` usando l'handle nativo dell'istanza passato alla callback di show.
- Per le azioni di chiusura renderizzate dentro il contenuto dell'overlay, importa `findClosestHxOverlayInstance` da `@hxbl/components` e chiama `findClosestHxOverlayInstance(context)?.hide(...)`. Percorre la gerarchia del contesto fino all'istanza di overlay più vicina, quindi funziona solo dentro il contenuto di un overlay e restituisce `undefined` fuori dagli overlay; non usarlo come sostituto generico dell'handle nativo dell'istanza.

I nodi overlay accettano i gruppi DOM e `$tooltip` dove il loro contenuto renderizzato li supporta, e `$model` è disponibile sul nodo modello. Non ereditano i token di dimensione/spaziatura di `HxCommonProps`.

## `overlay`

Costruttore: `overlay({id, role, ...options}, children?)` o `overlay.<handle>({role, ...options}, children?)`. `id` e `role` sono obbligatori sulla factory base; la scorciatoia con handle fornisce `id`.

Modello di overlay di base con un ruolo esplicito. Campi:

| Opzione | Tipo | Descrizione |
| --- | --- | --- |
| `id` | `string` | Id univoco del modello, obbligatorio nelle chiamate dirette. |
| `role` | `HxOverlayRole` | Ruolo obbligatorio: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Token di larghezza dell'overlay. |
| `maxHeight` | `HxSize` | Token di altezza massima dell'overlay. |
| `autoGrabFocus` | `boolean` | Acquisisce il focus all'apertura. |
| `zIndex` | `number` | Ordine dello stack del portale. |
| `hideOnClickBackdrop` | `boolean` | Chiude cliccando sullo sfondo. |
| `hideOnEscape` | `boolean` | Chiude con Esc. |
| `tabTrap` | `boolean` | Intrappola il focus da tastiera all'interno dell'overlay. |

I figli accettano contenuto di pagina e ricevono il modello mostrato. I gruppi DOM e `$tooltip` si applicano al contenitore del contenuto dell'overlay.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Costruttore: `dialog({id, ...options}, children?)` o `dialog.<handle>({...options}, children?)`. `id` è obbligatorio nelle chiamate dirette.

Modello di dialogo modale con ruolo `"dialog"`. Renderizza `HxDialog` e accetta `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` e `tabTrap`. I figli ricevono il modello mostrato; i gruppi DOM e `$tooltip` si applicano al contenitore del contenuto del dialogo.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Costruttore: `drawer({id, position?, ...options}, children?)` o `drawer.<handle>({position?, ...options}, children?)`. `id` è obbligatorio nelle chiamate dirette.

Modello di drawer dal bordo renderizzato con `HxDrawer`. Accetta gli stessi campi di visualizzazione di `dialog` più `position`:

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Bordo da cui si apre il drawer. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Costruttori: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, preset `alert.<preset>({id, message, ...options})` e handle preset `alert.<preset>.<handle>({message, ...options})`.

Modello di overlay alert: `HxAlert` di base o le varianti predefinite `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` e `HxQuestionAlert`. I preset sono `info`, `success`, `warn`, `error` e `question`. Le chiamate dirette richiedono `id`; i metodi handle con nome base e preset usano il nome del metodo come id.

| Opzione | Tipo | Descrizione |
| --- | --- | --- |
| `id` | `string` | Id univoco obbligatorio nelle chiamate dirette. |
| `kind` | `HxCalloutKind \| page content` | Tipo predefinito o icona personalizzata; obbligatorio sulla factory base. |
| `message` | contenuto di pagina | Messaggio principale obbligatorio. |
| `leadingFooter`, `tailingFooter` | contenuto di pagina | Bottoni di piè di pagina personalizzati; solo factory base. |
| `confirm` | funzione | Callback OK sui preset `info`, `success`, `warn` e `error`. |
| `yes` | funzione | Callback di conferma obbligatoria su `alert.question`. |
| `no` | funzione | Callback di annullamento facoltativa su `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | campi di visualizzazione dell'overlay | Opzioni di dimensione, focus e stacking. |

La chiusura dell'alert usa la semantica del componente: l'alert non si chiude cliccando sullo sfondo o con Esc. Le varianti predefinite sostituiscono i piè di pagina costruiti a mano. Usa `alert.question` per le conferme.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Costruttori: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, preset `toast.<preset>({id, message, ...options})` e handle preset `toast.<preset>.<handle>({message, ...options})`.

Modello di notifica toast: `HxToast` di base o le varianti predefinite `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` e `HxErrorToast`. I preset sono `info`, `success`, `question`, `warn` e `error`. Le chiamate dirette richiedono `id`; i metodi handle usano il nome del metodo come id.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `id` | `string` | obbligatorio nelle chiamate dirette | Id univoco. |
| `type` | `HxCalloutKind \| page content` | — | Tipo predefinito o icona personalizzata sulla factory base. |
| `message` | contenuto di pagina | — | Messaggio obbligatorio. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Angolo del toast. |
| `dismissDelay` | `boolean \| number` | — | Attivazione o ritardo della chiusura automatica. |
| `onDismissed` | funzione | — | Callback di chiusura. |
| `leadingFooter`, `tailingFooter` | contenuto di pagina | — | Piè di pagina personalizzati; solo factory base. |
| `zIndex` | `number` | — | Ordine dello stack del portale. |

I toast predefiniti renderizzano un bottone Dismiss. `info`, `success`, `question` e `warn` si chiudono automaticamente per impostazione predefinita; `error` resta aperto. Toast non supporta le prop comuni di layout.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast non ha i campi `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Vedi [Overlay](/components/overlay), [Alert](/components/alert) e [Toast](/components/toast).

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
