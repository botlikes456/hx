# 浮幕

浮幕之节点，述 `HxOverlay`、`HxDialog`、`HxDrawer`、`HxAlert` 与 `HxToast` 之模板。未示之前，皆不可见。每一模板，以唯一之字符串 id 注册；`validatePage` 报重复之 id。

## 模板与具名之句柄

- 直呼之构造子，受明给之 `id`：`dialog({id: 'edit', ...}, children)`。
- 具名句柄之简式，以其方法名为 id：`dialog.edit(options, children?)` 注册 `'edit'`，`drawer.filters(...)` 注册 `'filters'`，`overlay.detail(...)` 注册 `'detail'`。
- 本式之警示与轻示句柄，亦同此：`alert.confirm(...)` 与 `toast.notice(...)` 注册其方法之名。
- 预设之警示与轻示句柄，用嵌套之方法：`alert.question.deleteConfirm(...)` 注册 `'deleteConfirm'`，`toast.info.infoToast(...)` 注册 `'infoToast'`。别名预设亦保其行：`const infoToast = toast.info; infoToast.customHandle(...)`。
- 直呼预设（如 `alert.question({...})` 或 `toast.success({...})`），仍须明给唯一之 `id`，使多例不相冲。

自事件处理器触发模板，其第三元为 `HxContext`：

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

- `context.overlay.show(id, model)` 渲其模板，而以 `model` 传于其内容。模型传布于内容之中，故浮幕内之页面节点可略 `$model`，而以相对于所示模型之 `$field` 系属。
- 自外隐之，用 `context.overlay.hide(instanceHandle, callback?)`，以传于 show 回调之原生实例句柄。
- 浮幕内容中所渲之闭事，自 `@hxbl/components` 引入 `findClosestHxOverlayInstance`，而呼 `findClosestHxOverlayInstance(context)?.hide(...)`。循上下文之层级而至最近之浮幕实例，故唯行于浮幕内容之内，于浮幕之外返 `undefined`；勿以为原生实例句柄之通代。

浮幕节点，凡其所渲内容许者，受 DOM 组与 `$tooltip`，且 `$model` 见于模板节点。不受 `HxCommonProps` 之尺寸／间隙记号。

## `overlay`

构造子：`overlay({id, role, ...options}, children?)` 或 `overlay.<handle>({role, ...options}, children?)`。本工厂中 `id` 与 `role` 必填；句柄之简式供 `id`。

本式之浮幕模板，具明给之角色。字段：

| 选项 | 类型 | 释义 |
| --- | --- | --- |
| `id` | `string` | 直呼时必填之唯一模板 id。 |
| `role` | `HxOverlayRole` | 必填之角色：`alert`、`dialog`、`drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`、`toast-tl`/`toast-tr`/`toast-br`/`toast-bl`。 |
| `width` | `HxSize` | 浮幕宽之记号。 |
| `maxHeight` | `HxSize` | 浮幕最大高之记号。 |
| `autoGrabFocus` | `boolean` | 开时取焦。 |
| `zIndex` | `number` | Portal 之层序。 |
| `hideOnClickBackdrop` | `boolean` | 击背景时闭。 |
| `hideOnEscape` | `boolean` | 按 Escape 时闭。 |
| `tabTrap` | `boolean` | 困键盘之焦于浮幕之内。 |

子受页面内容，而受所示之模型。DOM 组与 `$tooltip` 施于浮幕内容之容器。

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

构造子：`dialog({id, ...options}, children?)` 或 `dialog.<handle>({...options}, children?)`。直呼时 `id` 必填。

模态对话框之模板，其角色为 `"dialog"`。渲 `HxDialog`，受 `width`、`maxHeight`、`autoGrabFocus`、`zIndex`、`hideOnClickBackdrop`、`hideOnEscape` 与 `tabTrap`。子受所示之模型；DOM 组与 `$tooltip` 施于对话框内容之容器。

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

构造子：`drawer({id, position?, ...options}, children?)` 或 `drawer.<handle>({position?, ...options}, children?)`。直呼时 `id` 必填。

边缘抽屉之模板，以 `HxDrawer` 渲。受与 `dialog` 相同之显示字段，而复加 `position`：

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | 抽屉之缘。 |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

构造子：`alert({id, kind, message, ...options})`、`alert.<handle>({kind, message, ...options})`、预设 `alert.<preset>({id, message, ...options})` 及预设句柄 `alert.<preset>.<handle>({message, ...options})`。

警示浮幕之模板：本式之 `HxAlert`，或预制之 `HxInfoAlert`、`HxSuccessAlert`、`HxWarnAlert`、`HxErrorAlert` 与 `HxQuestionAlert` 之变。预设有 `info`、`success`、`warn`、`error` 与 `question`。直呼须 `id`；本式与预设之具名句柄方法，以方法名为 id。

| 选项 | 类型 | 释义 |
| --- | --- | --- |
| `id` | `string` | 直呼时必填之唯一 id。 |
| `kind` | `HxCalloutKind` \| 页面内容 | 预设之种或自定之图标；本工厂必填。 |
| `message` | 页面内容 | 必填之主消息。 |
| `leadingFooter`, `tailingFooter` | 页面内容 | 自定之页脚钮；唯本工厂有。 |
| `confirm` | 函数 | `info`、`success`、`warn` 与 `error` 预设之确认之回。 |
| `yes` | 函数 | `alert.question` 必填之确认之回。 |
| `no` | 函数 | `alert.question` 可选之取消之回。 |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | 浮幕之显示字段 | 尺寸、焦与层之选项。 |

警示之散，循组件之义：击背景或按 Escape，警示不闭。预设之变，代手筑之页脚。确认之事，用 `alert.question`。

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

构造子：`toast({id, type, message, ...options})`、`toast.<handle>({type, message, ...options})`、预设 `toast.<preset>({id, message, ...options})` 及预设句柄 `toast.<preset>.<handle>({message, ...options})`。

轻示之模板：本式之 `HxToast`，或预制之 `HxInfoToast`、`HxSuccessToast`、`HxQuestionToast`、`HxWarnToast` 与 `HxErrorToast` 之变。预设有 `info`、`success`、`question`、`warn` 与 `error`。直呼须 `id`；句柄方法以方法名为 id。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `id` | `string` | 直呼时必填 | 唯一之 id。 |
| `type` | `HxCalloutKind` \| 页面内容 | — | 本工厂之预设置或自定之图标。 |
| `message` | 页面内容 | — | 必填之消息。 |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | 轻示之隅。 |
| `dismissDelay` | `boolean \| number` | — | 自散之开或延。 |
| `onDismissed` | 函数 | — | 散时之回。 |
| `leadingFooter`, `tailingFooter` | 页面内容 | — | 自定之页脚；唯本工厂有。 |
| `zIndex` | `number` | — | Portal 之层序。 |

预设之轻示，渲一 Dismiss 之钮。`info`、`success`、`question` 与 `warn` 默认自散；`error` 则恒开。轻示不受共享之布陈属性。

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

轻示无 `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus` 诸字段。见[浮幕](/components/overlay)、[警示](/components/alert)与[轻示](/components/toast)。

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
