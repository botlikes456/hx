# 义理

页面 DSL 乃 HX React 组件之声明之形：每一节点恰渲一 HX 组件，故页面之树，于理同于以 React/JSX 书同样之组件。此页述诸节点共守之约。

## 页面乃朴素数据之树

构造子返以 `$nodeType` 为判别字段之朴素对象。容器之子存于 `$children`，恒列于末。无构造子渲何物；渲染唯于 `renderRoot` / `renderPage` 中行之。

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

判别字段冠以 `$`，故永不与组件属性或 DOM 属性相冲。组件属性如 `color`、`variant` 与 `$disabled`，居节点之顶层。

容器节点为 `flex`、`grid`、`box`、`panel`、`basic`、`overlay`、`dialog` 与 `drawer`。他类容器（`tabs`、表之单元格）则藏嵌套之页面内容于其字段。内容之槽，凡字段之型为 `PageContentOrReactNode` 者，皆受字符串、数、React 元素、数组与嵌套之页面节点。

## 构造子之呼法

每构造子皆先受父之选项，而末受子；若组件于无所此亦成，则二部皆可略：

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

以内容为先元之工厂，其标签或消息亦循此意：

| 呼 | 首元 | 注 |
| --- | --- | --- |
| `button(text, options?)` | 标签之文或内容 | `text` 必填。 |
| `label(text?, options?)` | 标签之文或内容 | 以 `$model`/`$field` 系属时可略 `text`；`label(options)` 亦可。 |
| `badge(text?, options?)` | 徽记之文或内容 | 以 `$model`/`$field` 系属时可略 `text`；`badge(options)` 亦可。 |
| `checkbox(text?, options?)` / `radio(text?, options?)` | 控件标签之文或内容 | 控件无标签时可略其文；`checkbox(options)` 亦可。 |
| `basic(tag, options?, children?)` | 语义之标签 | `tag` 为 `HxBasicTag` 诸值之一或 `fragment`。 |
| `icon(name, options?)` | 预设图标之名 | 用六十二内建图标名之一。 |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | 唯选项 | 格式化之变体以 pattern 为先元：`input.number(pattern, options)`。 |
| `callout({kind, message, ...})` | 唯选项 | `callout.<kind>({message, ...})` 供预设之种。 |
| `page.flex.*` / `page.grid.*` | 选项与／或子 | 标所筑之节点为页根。 |

## 属性与四组

组件属性铺于节点之顶层。四组别之，以其为 DOM 之事，或页面层之组合，而非组件之属性：

- `$attrs` —— 所渲元素透传之 DOM 属性。
- `$style` —— 行内 CSS（`CSSProperties`）。
- `$events` —— DOM 事件处理器，其式为 `(event, model, context)`。
- `$tooltip` —— 文、页面内容，或 `{content, position, zIndex, showDelay, hideDelay}`。

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` 受一对象，或属性名之数组：

- 对象之式，以 HTML 属性映朴素之值。`data-*` 属性另受 `(model, context) => value` 之函数，随模型每变而重算。于 `data-*` 之值，`true` 渲为空之属性值，`false`/`null`/`undefined` 略其属性，余者字符串化之。
- 数组之式，乃诸属性皆为无值标记时之简式，如 `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`。
- 对象之式中，`emptyValued` 列书为空字符串之属性，故标记与有值之属性可混于一对象：

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

显陈之属性优先于 `emptyValued` 中同名者。可用之属性名，依所渲之元素而定；词表之 `bases` 节，按元素之型列之。

欲自定其饰，或寻组件之位，宜用 `data-*` 属性，而勿用 `className`。组件亦自书其 `data-hx-*` 属性（`data-hx-model-path`、`data-hx-visible`、`data-hx-disabled`、包裹之标、状态之标，……）。勿经 `$attrs` 传此所生之属性。

### `$events`

处理器受 `(event, model, context)`：

- `event` 乃 React 之合成事件。
- `model` 乃所解之响应式模型（明给或承传；无则为 `undefined`）。
- `context` 乃 HX 之上下文（`overlay`、`checks`、提示、层级、主题与语言）。

可用之 `onXxx` 名，依所渲之元素而定。按钮与标签之 `onClick` 处理器，为组件重复事件（AEMT）之护所护：处理器尚行时，再击则弃之；返 Promise 之处理器守此护至其定。

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

对象之式，恰受 `content`、`position`、`zIndex`、`showDelay` 与 `hideDelay`。`content` 可为文、页面节点或 React 节点。图标与基本元素，唯受其组件所支持之 DOM 组；详见各节。

## 共享之 Hx 属性

每一节点唯列其组件实受之共享属性。非每节点皆具。

| 属性 | 之形 | 义 |
| --- | --- | --- |
| `$model` | `HxObject` | 节点所读所写之响应式模型。容器传之（或传以其自有 `$field` 所解之子模型）于直系之子。 |
| `$field` | 路径字符串 | 相对于节点 `$model` 之字段路径；受 `a.b`、`a.b.[0]`、`./`、`../` 与 `/abs`。所解之路径自显为 `data-hx-model-path`。 |
| `$visible` | boolean \| `(model) => boolean` \| 监视 | 元素可见与否（默认 `true`）。隐者得 `data-hx-visible="no"`。 |
| `$disabled` | boolean \| `(model) => boolean` \| 监视 | 元素禁用与否（默认 `false`）。 |
| `$readonly` | boolean \| `(model) => boolean` \| 监视 | 输入、格式化输入、多行文与日期时择器之只读之态。 |
| `$change` | `{on, handle}` \| 规则之数组 | 模型变更之听者；返 `'repaint'`（或含之之数组）以请重绘。 |
| 尺寸 | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | 尺寸之记号（`xs`, `sm`, `md`, `lg`, `xl`）。 |
| 内距 | `paddingX`, `paddingY`, `paddingT`, `paddingB` | 内距之记号（`xs`, `sm`, `md`, `lg`, `xl`, `none`）。 |
| 外距 | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | 外距之记号（`xs`, `sm`, `md`, `lg`, `xl`, `none`）。 |
| 边 | `border`, `borderRadius` | 边之标与圆角之记号。 |
| 单元格之位 | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | 于弹性或网格父中单元格之位。内映于组件之 `fGrow` / `gCol` 样式属性。 |

适用之注：

- `HxStdProps` 组件加 `$visible` + `$change`；`HxEditProps` 加 `$disabled`；只读之字段加 `$readonly`；单字段之表单组件加 `$model`/`$field`，而 `$field` 必填。
- `HxCommonProps` 加尺寸、间隙、边与单元格位之属性；节点亦或受 DOM 组与 `$tooltip`，如其所列字段集。
- `$disabled` 不见于 `flex`、`grid`、`panel`、`tabs`、`table` 与 `pagination`。浮幕节点不受尺寸／间隙之记号；而显浮幕专有之字段。
- `basic` 元素唯受 `$model` 与 DOM 组；`icon` 唯受外距、`$style` 与 `data-hx-*` 之 `$attrs`。
- `$model` 之传布过 `flex`、`grid`、`box`、`panel`、`tabs` 与 `basic`。子显给之 `$model` 掩所承者。浮幕模板受传于 `context.overlay.show(id, model)` 之模型。

### 响应之态诸形

布尔、函数与监视三形，于 `$visible`、`$disabled` 与 `$readonly` 皆同：

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

函数之形，于挂载时及函数之身变时求之，然不随模型之变而重求。模型驱动之态，当用监视之形。监视之中，`on` 为相对于 `$model` 之路径或路径之数组；`handle` 返新之布尔；`default` 于不呼 `handle` 时供其初值。返 `undefined` 者，于 `$visible` 视为 `true`，于 `$disabled`/`$readonly` 视为 `false`。

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` 受一规则，或规则之数组。须 `$model` 得解，乃能订阅其路径。返 `null`、`undefined`、无物或他值，皆不请重绘。

## 模型系属与承传

以 [`@hxbl/data`](/data/overview) 之 `ERO.reactive` 造模型，以 `$model` 系于根容器，令后裔用 `$field`：

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

具 `$field` 之容器，先解其路径为子模型，乃传于子；嵌套之容器续其传布。故后裔之节点可略 `$model`，而用相对于所承模型之 `$field`。路径之语法受点路径、数组之索引（`items.[0].name`）、点相对（`./name`）、父相对（`../name`）与绝对（`/customer.name`）之形。

凡系于模型，所渲元素得 `data-hx-model-path`，书所解之路径，如 `data-hx-model-path="customer.name"`。无所系之响应式模型则略之。

## 附标签与附校验之裹

能受标签与校验之表单节点，径受裹之字段，无须额外之布陈节点。

### 附标签之字段

`$label`、`$labelTooltip` 与 `$labelBox` 见标签、徽记及所支持之表单字段。具 `$label` 或 `$labelTooltip` 者，节点经 `HxWithLabel` 而渲，于组件之上加标签之行。二者皆无，则渲朴素之组件，而 `$labelBox` 见略。

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` 为页面内容。`icon` 择 `'required'`（默认）、`'info'`、`'question'`，或任一自定之页面内容／React 节点。

### 附校验之字段

`$check`、`alwaysKeepMessageDOM`、`$checkBox` 与 `$checkMsg` 见具附校验之裹之表单节点；上传受 `$check` 与 `$checkMsg`，然不受 `$checkBox`。

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` 乃单条规则：

- `on` —— 所监之路径（诸路径）；默认取节点之 `$field`。凡 `handle` 所读之字段，尽列之。
- `handle(event, model, context)` —— 返 `undefined` 则过，返字符串则为误之消息，或 `{level: 'warn' | 'error', message: ReactNode}`。
- `scopes` —— 限唯指名此诸域之手动 `context.checks.check(...)` 发此规则；值之变则不顾之。
- `alwaysKeepMessageDOM` —— 恒渲消息之元素，以防布陈之移。

同一字段之数检，可于一 `handle` 中行之，而返首败者。

## 国际化

传于组件之字符串，冠以 `~` 者乃 i18n 之键，如 `label('~Common.Save')`。`~` 之前缀经所装之 HX 语言包而解；字面之波浪号，以 `\~` 遁之。系于模型之值，可于标签、徽记与按钮以 `valueUseI18N` 择入译制。

## 校验与渲染

`validatePage(tree)` 尽收所遇之问题，而不抛。`renderRoot` 与 `renderPage` 先行校验，遇误则抛一误，尽列诸问题。见[行时与校验](/page/runtime)。

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
