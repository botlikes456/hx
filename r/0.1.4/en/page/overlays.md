# Overlays

Overlay nodes describe `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` and `HxToast` templates. They are not visible until shown. Every template is registered by a unique string id; `validatePage` reports duplicate ids.

## Templates and Named Handles

- Direct constructors take an explicit `id`: `dialog({id: 'edit', ...}, children)`.
- Named handle shorthands fix the id to the method name: `dialog.edit(options, children?)` registers id `'edit'`, `drawer.filters(...)` registers `'filters'` and `overlay.detail(...)` registers `'detail'`.
- Base alert and toast handles work the same way: `alert.confirm(...)` and `toast.notice(...)` register those method names.
- Preset alert and toast handles use nested methods: `alert.question.deleteConfirm(...)` registers id `'deleteConfirm'`, `toast.info.infoToast(...)` registers id `'infoToast'`. Aliasing the preset preserves the behavior: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Direct preset calls (for example `alert.question({...})` or `toast.success({...})`) still require an explicit unique `id` so multiple instances never collide.

Trigger templates from event handlers, whose third argument is the `HxContext`:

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

- `context.overlay.show(id, model)` renders the template and passes `model` to its content. The model is interposed into the content, so page nodes inside an overlay can omit `$model` and bind `$field` relative to the shown model.
- Hide from outside with `context.overlay.hide(instanceHandle, callback?)` using the native instance handle passed to the show callback.
- For close actions rendered inside overlay content, import `findClosestHxOverlayInstance` from `@hxbl/components` and call `findClosestHxOverlayInstance(context)?.hide(...)`. It walks the context hierarchy to the nearest overlay instance, so it only works inside overlay content and returns `undefined` outside overlays; do not use it as a general replacement for the native instance handle.

Overlay nodes accept DOM groups and `$tooltip` where their rendered content supports them, and `$model` is available on the template node. They do not inherit the `HxCommonProps` size/spacing tokens.

## `overlay`

Constructor: `overlay({id, role, ...options}, children?)` or `overlay.<handle>({role, ...options}, children?)`. `id` and `role` are required on the base factory; the handle shorthand supplies `id`.

Base overlay template with an explicit role. Fields:

| Option | Type | Description |
| --- | --- | --- |
| `id` | `string` | Required unique template id on direct calls. |
| `role` | `HxOverlayRole` | Required role: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Overlay width token. |
| `maxHeight` | `HxSize` | Overlay maximum height token. |
| `autoGrabFocus` | `boolean` | Grab focus when opened. |
| `zIndex` | `number` | Portal stack order. |
| `hideOnClickBackdrop` | `boolean` | Close when clicking the backdrop. |
| `hideOnEscape` | `boolean` | Close on Escape. |
| `tabTrap` | `boolean` | Trap keyboard focus inside the overlay. |

Children accept page content and receive the shown model. DOM groups and `$tooltip` apply to the overlay content container.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Constructor: `dialog({id, ...options}, children?)` or `dialog.<handle>({...options}, children?)`. `id` is required on direct calls.

Modal dialog template with role `"dialog"`. It renders `HxDialog` and accepts `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` and `tabTrap`. Children receive the shown model; DOM groups and `$tooltip` apply to the dialog content container.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Constructor: `drawer({id, position?, ...options}, children?)` or `drawer.<handle>({position?, ...options}, children?)`. `id` is required on direct calls.

Edge drawer template rendered with `HxDrawer`. It accepts the same display fields as `dialog` plus `position`:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Drawer edge. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Constructors: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, preset `alert.<preset>({id, message, ...options})` and preset handle `alert.<preset>.<handle>({message, ...options})`.

Alert overlay template: base `HxAlert` or the pre-built `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` and `HxQuestionAlert` variants. Presets are `info`, `success`, `warn`, `error` and `question`. Direct calls require `id`; named base and preset handle methods use the method name as id.

| Option | Type | Description |
| --- | --- | --- |
| `id` | `string` | Required unique id on direct calls. |
| `kind` | `HxCalloutKind \| page content` | Preset kind or custom icon; required on the base factory. |
| `message` | page content | Required main message. |
| `leadingFooter`, `tailingFooter` | page content | Custom footer buttons; base factory only. |
| `confirm` | function | OK callback on `info`, `success`, `warn` and `error` presets. |
| `yes` | function | Required confirm callback on `alert.question`. |
| `no` | function | Optional cancel callback on `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | overlay display fields | Size, focus and stacking options. |

Alert dismissal uses the component semantics: alert does not close on backdrop or Escape. Preset variants replace hand-built footers. Use `alert.question` for confirmations.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Constructors: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, preset `toast.<preset>({id, message, ...options})` and preset handle `toast.<preset>.<handle>({message, ...options})`.

Toast notification template: base `HxToast` or the pre-built `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` and `HxErrorToast` variants. Presets are `info`, `success`, `question`, `warn` and `error`. Direct calls require `id`; handle methods use the method name as id.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required on direct calls | Unique id. |
| `type` | `HxCalloutKind \| page content` | — | Preset type or custom icon on the base factory. |
| `message` | page content | — | Required message. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Toast corner. |
| `dismissDelay` | `boolean \| number` | — | Auto-dismiss toggle or delay. |
| `onDismissed` | function | — | Dismiss callback. |
| `leadingFooter`, `tailingFooter` | page content | — | Custom footers; base factory only. |
| `zIndex` | `number` | — | Portal stack order. |

Preset toasts render a Dismiss button. `info`, `success`, `question` and `warn` auto-dismiss by default; `error` stays open. Toast does not support the common layout props.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast has no `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus` fields. See [Overlay](/components/overlay), [Alert](/components/alert) and [Toast](/components/toast).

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
