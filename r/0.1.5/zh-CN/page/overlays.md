# 浮层

浮层节点描述 `HxOverlay`、`HxDialog`、`HxDrawer`、`HxAlert` 和 `HxToast` 模板。它们在显示之前不可见。每个模板都通过唯一的字符串 id 注册；`validatePage` 会报告重复的 id。

## 模板与命名句柄

- 直接构造函数接收显式 `id`：`dialog({id: 'edit', ...}, children)`。
- 命名句柄简写将 id 固定为方法名：`dialog.edit(options, children?)` 注册 id `'edit'`，`drawer.filters(...)` 注册 `'filters'`，`overlay.detail(...)` 注册 `'detail'`。
- 基础 alert 和 toast 句柄的工作方式相同：`alert.confirm(...)` 和 `toast.notice(...)` 注册这些方法名。
- 预设 alert 和 toast 句柄使用嵌套方法：`alert.question.deleteConfirm(...)` 注册 id `'deleteConfirm'`，`toast.info.infoToast(...)` 注册 id `'infoToast'`。为预设设置别名会保留该行为：`const infoToast = toast.info; infoToast.customHandle(...)`。
- 直接预设调用（例如 `alert.question({...})` 或 `toast.success({...})`）仍需要显式且唯一的 `id`，以免多个实例冲突。

从事件处理函数（其第三个参数是 `HxContext`）触发模板：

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

- `context.overlay.show(id, model)` 渲染模板并将 `model` 传递给其内容。模型会被注入内容中，因此浮层内的页面节点可以省略 `$model`，并相对于显示的模型绑定 `$field`。
- 使用传入显示回调的原生实例句柄，通过 `context.overlay.hide(instanceHandle, callback?)` 从外部隐藏。
- 对于渲染在浮层内容内部的关闭操作，从 `@hxbl/components` 导入 `findClosestHxOverlayInstance`，并调用 `findClosestHxOverlayInstance(context)?.hide(...)`。它会沿上下文层级查找最近的浮层实例，因此只能在浮层内容内部工作，在浮层之外返回 `undefined`；不要将其用作原生实例句柄的通用替代。

在渲染内容支持的情况下，浮层节点接受 DOM 分组和 `$tooltip`，模板节点上可以使用 `$model`。它们不继承 `HxCommonProps` 尺寸/间距令牌。

## `overlay`

构造函数：`overlay({id, role, ...options}, children?)` 或 `overlay.<handle>({role, ...options}, children?)`。基础工厂上 `id` 和 `role` 为必填；句柄简写提供 `id`。

带显式角色的基础浮层模板。字段：

| 选项 | 类型 | 描述 |
| --- | --- | --- |
| `id` | `string` | 直接调用时必填的唯一模板 id。 |
| `role` | `HxOverlayRole` | 必填角色：`alert`、`dialog`、`drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`、`toast-tl`/`toast-tr`/`toast-br`/`toast-bl`。 |
| `width` | `HxSize` | 浮层宽度令牌。 |
| `maxHeight` | `HxSize` | 浮层最大高度令牌。 |
| `autoGrabFocus` | `boolean` | 打开时获取焦点。 |
| `zIndex` | `number` | Portal 堆叠顺序。 |
| `hideOnClickBackdrop` | `boolean` | 点击背景时关闭。 |
| `hideOnEscape` | `boolean` | 按 Escape 时关闭。 |
| `tabTrap` | `boolean` | 将键盘焦点限制在浮层内部。 |

子节点接受页面内容并接收显示的模型。DOM 分组和 `$tooltip` 应用于浮层内容容器。

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

构造函数：`dialog({id, ...options}, children?)` 或 `dialog.<handle>({...options}, children?)`。直接调用时 `id` 为必填。

角色为 `"dialog"` 的模态对话框模板。它渲染 `HxDialog` 并接受 `width`、`maxHeight`、`autoGrabFocus`、`zIndex`、`hideOnClickBackdrop`、`hideOnEscape` 和 `tabTrap`。子节点接收显示的模型；DOM 分组和 `$tooltip` 应用于对话框内容容器。

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

构造函数：`drawer({id, position?, ...options}, children?)` 或 `drawer.<handle>({position?, ...options}, children?)`。直接调用时 `id` 为必填。

使用 `HxDrawer` 渲染的边缘抽屉模板。它接受与 `dialog` 相同的显示字段，外加 `position`：

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | 抽屉边缘。 |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

构造函数：`alert({id, kind, message, ...options})`、`alert.<handle>({kind, message, ...options})`、预设 `alert.<preset>({id, message, ...options})` 和预设句柄 `alert.<preset>.<handle>({message, ...options})`。

警告浮层模板：基础 `HxAlert` 或预构建的 `HxInfoAlert`、`HxSuccessAlert`、`HxWarnAlert`、`HxErrorAlert` 和 `HxQuestionAlert` 变体。预设为 `info`、`success`、`warn`、`error` 和 `question`。直接调用需要 `id`；命名基础句柄方法和预设句柄方法使用方法名作为 id。

| 选项 | 类型 | 描述 |
| --- | --- | --- |
| `id` | `string` | 直接调用时必填的唯一 id。 |
| `kind` | `HxCalloutKind \| 页面内容` | 预设类型或自定义图标；在基础工厂上为必填。 |
| `message` | 页面内容 | 必填的主消息。 |
| `leadingFooter`、`tailingFooter` | 页面内容 | 自定义页脚按钮；仅基础工厂。 |
| `confirm` | function | `info`、`success`、`warn` 和 `error` 预设的确定的回调。 |
| `yes` | function | `alert.question` 上必填的确认回调。 |
| `no` | function | `alert.question` 上可选的取消回调。 |
| `width`、`autoGrabFocus`、`zIndex`、`tabTrap` | 浮层显示字段 | 尺寸、焦点和堆叠选项。 |

警告的关闭使用组件语义：alert 不会在点击背景或按 Escape 时关闭。预设变体会替换手动构建的页脚。确认对话框请使用 `alert.question`。

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

构造函数：`toast({id, type, message, ...options})`、`toast.<handle>({type, message, ...options})`、预设 `toast.<preset>({id, message, ...options})` 和预设句柄 `toast.<preset>.<handle>({message, ...options})`。

轻提示通知模板：基础 `HxToast` 或预构建的 `HxInfoToast`、`HxSuccessToast`、`HxQuestionToast`、`HxWarnToast` 和 `HxErrorToast` 变体。预设为 `info`、`success`、`question`、`warn` 和 `error`。直接调用需要 `id`；句柄方法使用方法名作为 id。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `id` | `string` | 直接调用时必填 | 唯一 id。 |
| `type` | `HxCalloutKind \| 页面内容` | — | 基础工厂上的预设类型或自定义图标。 |
| `message` | 页面内容 | — | 必填消息。 |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | 轻提示角落。 |
| `dismissDelay` | `boolean \| number` | — | 自动关闭开关或延迟。 |
| `onDismissed` | function | — | 关闭回调。 |
| `leadingFooter`、`tailingFooter` | 页面内容 | — | 自定义页脚；仅基础工厂。 |
| `zIndex` | `number` | — | Portal 堆叠顺序。 |

预设轻提示会渲染一个关闭按钮。`info`、`success`、`question` 和 `warn` 默认自动关闭；`error` 保持打开。轻提示不支持通用布局属性。

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

轻提示没有 `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus` 字段。参见 [Overlay](/components/overlay)、[Alert](/components/alert) 和 [Toast](/components/toast)。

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
