# 行时与校验

构造子唯筑朴素之数据。运行时校验其树，而渲之为 HX React 元素。公之入口，与节点之型及 `HxPageRuntime` 之类，皆自包根而导出。

## 渲染

### `renderRoot(node, initializer?)`

校验其树，渲之，而以 `HxRoot` 裹其果，故所返之元素可直接挂载，无须另行 provider 之设。根节点须为 `$hx-flex` 或 `$hx-grid` 之节点（用 `page.flex` 或 `page.grid` 以标之为页根）。

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

校验其树而渲之，不以 `HxRoot` 裹。若应用已具 `HxRoot`（如在应用之壳或文档之例中），则用之。`renderRoot` 与 `renderPage` 皆受可选之 [`PageInitOptions`](#page-initialization)。树有误时，二者返一 `<pre>` 元素而不抛；其元素之文，以编号之 `Path=..., Message=...` 行列尽校验之诸问题：

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

渲染递归行于树：页面节点按其 `$nodeType` 分派于所注册之渲染器，数组与内容之槽递归而渲，React 节点则原样过之。

### 页面初始化

`renderRoot(node, initializer?)` 与 `renderPage(node, initializer?)` 受 `PageInitOptions` 对象，以备页面层之异步初始化：

| 选项 | 型 | 行 |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | 可选。解当前之授权，而传于模型之取。 |
| `params` | `() => PageParameters` | 可选。同步读页面之参数，而传于模型之取。 |
| `model` | `(params?, auth?) => Promise<M extends object>` | 可选。取页面之模型；其果于渲染前附为根 `$model`。 |
| `ReadyPage` | `FC<ReadyPageProps>` | 可选。初始化未决之时，渲 `{page}`。 |
| `ErrorPage` | `FC<ErrorPageProps>` | 可选。当 `authorize`、`params` 或 `model` 抛时，渲 `{page, error, reload}`；呼 `reload()` 则重置而重试初始化。 |
| `Page` | `FC<PageProps>` | 可选之进阶裹，替默认之 `PageWithHxRoot`（用于 `renderRoot`）或 `PageWithoutHxRoot`（用于 `renderPage`）；受 `{page, options}`。 |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

初始化于页面挂载之时行，而 `page` 属性变时重置／复行。`authorize`、`params` 与 `model` 循此序而行；一失则设误之态，而渲 `ErrorPage` 而非页面。校验先于初始化而行，故后裔系 `$field` 之页，须带占位之根 `$model`（如上例），或禁校验。

## 校验

### `validatePage(tree)`

校验构造子所生之树，或书为朴素数据之树，尽收所遇之问题，而不抛。所返之收集器有 `result()`：

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

无 `$nodeType` 之节点，报其节点之路径：

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

其果之形为：

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

路径指所误之节点与字段：根之路径为根之 `$nodeType`；子书为 `parent[index] > $hx-child`；嵌套之字段用 `parent.field` 或 `parent > $tooltip > $hx-child`。

校验所核：

- 节点之形与 `$nodeType` 之在及注册；未知之节点型报 `Unknown node type "..."`。
- 必填之字段、字段之型、枚举之值、字面之值与内容之值（非空字符串、页面节点、React 节点、数组）。
- 响应之态、变更之规则、校验之规则、提示之键／位／延、DOM 组（`$attrs`/`$style`/`$events`）与附标签／附校验之字段。
- 模型之系属：`$model` 必填，除非祖先之容器以模型传布而供之；单字段之表单节点，`$field` 必填。
- 浮幕模板之 id：id 须于全页面之树唯一（纵同一节点对象两见，仍以重复而拒之），遍历之时，略模型之数据与 React 元素。

### 配置开关

校验与 `[hx-page]` AI 指引之控制台信，于产品之外默认开，于产品中默认关（`NODE_ENV=production` 或 `import.meta.env.PROD` / `MODE=production`）。于产品中，`validatePage(tree).result()` 不遍历树而返 `{valid: true, errors: []}`，`renderPage` / `renderRoot` 径渲之。

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

每次校验或渲染，无论校验成否，皆记指引之信，而与校验之开关相独立。

## 导出与类型

包根（`@hxbl/page`）导出：

- 构造子：`page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`。
- 常量：`ICON_NAMES`。
- 运行时：`renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`。
- 类型：节点与选项之型，如 `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`，及组件专有之节点／选项型。

`HxPageRuntime` 乃所出运行时之助背后之类。掌节点之注册（`register(type, render, validate)`），`validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode` 诸法，节点工厂之助（`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`），及共享之助（`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...）。常页无须直呼之；其为公立，以备进阶之集成与自定节点之事。

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
