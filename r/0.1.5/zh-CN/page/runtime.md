# 运行时与校验

构造函数只构建普通数据。运行时会校验树并将其渲染为 HX React 元素。公共入口与节点类型及 `HxPageRuntime` 类一起从包根导出。

## 渲染

### `renderRoot(node, initializer?)`

校验树、渲染它，并将结果包裹在 `HxRoot` 中，因此返回的元素可以直接挂载，无需额外的 provider 设置。根节点必须是 `$hx-flex` 或 `$hx-grid` 节点（使用 `page.flex` 或 `page.grid` 将其标记为页面根节点）。

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

校验树并渲染它，但不包裹在 `HxRoot` 中。当应用已经提供了 `HxRoot` 时（例如在应用外壳或文档演示中）使用它。`renderRoot` 和 `renderPage` 都接受可选的 [`PageInitOptions`](#page-initialization)。当树无效时，它们返回一个 `<pre>` 元素而不是抛出异常；元素文本以编号的 `Path=..., Message=...` 行列出所有校验问题：

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

渲染会递归遍历树：页面节点分派到其 `$nodeType` 注册的渲染器，数组和内容槽位递归渲染，React 节点原样通过。

### 页面初始化

`renderRoot(node, initializer?)` 和 `renderPage(node, initializer?)` 接受 `PageInitOptions` 对象，用于页面级异步初始化：

| 选项 | 类型 | 行为 |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | 可选。解析当前授权，并传给模型获取。 |
| `params` | `() => PageParameters` | 可选。同步读取页面参数，并传给模型获取。 |
| `model` | `(params?, auth?) => Promise<M extends object>` | 可选。获取页面模型；结果在渲染前挂载为根 `$model`。 |
| `ReadyPage` | `FC<ReadyPageProps>` | 可选。初始化进行中时渲染 `{page}`。 |
| `ErrorPage` | `FC<ErrorPageProps>` | 可选。当 `authorize`、`params` 或 `model` 抛出异常时渲染 `{page, error, reload}`；调用 `reload()` 会重置并重试初始化。 |
| `Page` | `FC<PageProps>` | 可选的高级包装器，替换默认的 `PageWithHxRoot`（用于 `renderRoot`）或 `PageWithoutHxRoot`（用于 `renderPage`）；接收 `{page, options}`。 |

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

初始化在页面挂载时运行，并在 `page` 属性变化时重置/重新运行。`authorize`、`params` 和 `model` 按该顺序执行；失败会设置错误状态并渲染 `ErrorPage` 而不是页面。校验在初始化之前运行，因此后代绑定 `$field` 的页面应带有占位根 `$model`（如上例）或禁用校验。

## 校验

### `validatePage(tree)`

校验由构造函数产生或以普通数据书写的任意树，并收集每个问题而不是抛出异常。返回的收集器具有 `result()`：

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

没有 `$nodeType` 的节点会报告节点路径本身：

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

结果形状为：

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

路径标识失败的节点和字段：根路径是根 `$nodeType`；子节点表示为 `parent[index] > $hx-child`；嵌套字段使用 `parent.field` 或 `parent > $tooltip > $hx-child`。

校验检查项：

- 节点形状以及 `$nodeType` 的存在性和注册；未知节点类型报告 `Unknown node type "..."`。
- 必填字段、字段类型、枚举值、字面量值和内容值（非空字符串、页面节点、React 节点、数组）。
- 响应式状态、变更规则、校验规则、提示键/位置/延迟、DOM 分组（`$attrs`/`$style`/`$events`）以及带标签/带校验字段。
- 模型绑定：除非祖先容器通过模型传播提供，否则 `$model` 为必填；单字段表单节点上 `$field` 为必填。
- 浮层模板 id：id 必须在整个页面树中唯一（除非同一节点对象被引用两次，仍会作为重复项拒绝），遍历时忽略模型数据和 React 元素。

### 配置开关

校验和 `[hx-page]` AI 指引控制台消息在生产环境之外默认启用，在生产环境中禁用（`NODE_ENV=production` 或 `import.meta.env.PROD` / `MODE=production`）。在生产环境中，`validatePage(tree).result()` 不遍历树而返回 `{valid: true, errors: []}`，`renderPage` / `renderRoot` 直接渲染。

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

无论校验成功还是失败，每次校验或渲染都会记录指引消息，且与校验开关相互独立。

## 导出与类型

包根（`@hxbl/page`）导出：

- 构造函数：`page`、`flex`、`grid`、`box`、`separator`、`badge`、`callout`、`basic`、`icon`、`button`、`label`、`input`、`textarea`、`checkbox`、`radio`、`mCheckbox`、`mRadio`、`select`、`mSelect`、`optionsLabel`、`datetime`、`date`、`time`、`upload`、`actions`、`buttonBar`、`pagination`、`panel`、`tabs`、`table`、`overlay`、`dialog`、`drawer`、`alert`、`toast`、`rc`、`hxc`。
- 常量：`ICON_NAMES`。
- 运行时：`renderRoot`、`renderPage`、`validatePage`、`configHxPageValidation`、`configHxPageAiGuidance`、`HxPageRuntime`。
- 类型：节点和选项类型，例如 `PageContentNode`、`PageContentOrReactNode`、`PageContentNodeValidationResult`、`PageContentNodeValidationError`、`PageInitOptions`、`PageProps`、`ReadyPageProps`、`ErrorPageProps`、`PageAuthorization`、`PageParameters`、`FlexNode`、`GridNode`、`InputNode`、`TableNode`，以及各组件专属的节点/选项类型。

`HxPageRuntime` 是导出的运行时辅助函数背后的类。它持有节点注册表（`register(type, render, validate)`）、`validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode` 方法、节点工厂辅助（`buildContentNode`、`isContentNode`、`isReactNode`、`isChildrenNodes`、`isNodeOptions`）以及共享辅助（`resolveAttrs`、`resolveDomAttrs`、`buildDomGroup`、`buildReactProps`、`renderTooltip`、`renderWithLabelTooltip`、`buildWithLabelProps`、`validateDomGroup`、`validateTooltip`、`validateContentValue`、`validateChildren` 等）。标准页面无需直接调用它；它面向高级集成和自定义节点工作公开。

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
