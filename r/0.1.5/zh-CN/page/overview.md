# @hxbl/page

`@hxbl/page` 是面向 HX 设计系统的小巧、可读的页面 DSL。页面以一棵普通的树来书写，因此屏幕上的代码与屏幕上的页面具有相同的形状。构造函数返回普通对象，本身从不渲染任何内容；`renderRoot` 会校验这棵树，并通过 [`@hxbl/components`](/components/overview) 中记录的同一批 HX React 组件将其渲染出来。

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## 安装

```bash
pnpm add @hxbl/page
```

`@hxbl/components` 和 `@hxbl/data` 会作为运行时依赖自动引入。请在应用入口处导入一次组件样式表，例如 `import '@hxbl/components/hx-components.css';`。页面 DSL 负责渲染 HX 组件，但不会打包它们的 CSS。

## 快速开始

该示例构建了一个带操作行的 flex 纵向根节点，并使用 `renderRoot` 渲染它。`renderRoot` 会校验树、渲染它，并将结果包裹在 `HxRoot` 中，因此返回的元素可以直接挂载。如果应用已经提供了 `HxRoot`，请使用 `renderPage`。

## 选择页面布局

页面根节点必须先选择其布局模式：

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

每个构造函数都先接收父级选项、最后接收子节点。任一部分都可以省略，因此 `page.flex.vertical([...])`、`page.flex.vertical({gapY: 'md'})` 和 `page.flex.vertical({gapY: 'md'}, [...])` 都是合法的。

`page.flex` 和 `page.grid` 构建的 `$hx-flex` 与 `$hx-grid` 节点与嵌套的 `flex` 和 `grid` 构造函数完全相同；唯一的区别是它们为根节点添加的 `data-hx-page` 标记。页面根节点就是最外层的 flex 或 grid 节点——不存在单独的页面节点类型。

## 选项、属性与分组

选项对象在顶层扁平化组件属性（`gapX`、`alignItems`、`$visible`、`$model` 等）。DOM 属性、CSS、事件处理函数和提示信息则是独立的分组：

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — 透传的 DOM 属性，包括响应式的 `data-*` 值。
- `$style` — 内联 CSS。
- `$events` — 签名为 `(event, model, context)` 的 `onXxx` 处理函数。
- `$tooltip` — 文本、页面节点，或 `{content, position, showDelay, hideDelay}`。

每个节点都接受其渲染元素所支持的分组；完整规则与共享的 `$` 前缀属性见[概念](/page/concepts)。

## 节点目录

| 节点 | 含义 |
| --- | --- |
| `page.flex.vertical(children)` 或 `(options, children)` | 从上到下排布的 flex 页面。 |
| `page.flex.horizontal(children)` 或 `(options, children)` | 从左到右排布的 flex 页面。 |
| `page.grid(children)` 或 `(options, children)` | grid 页面；`page.grid.c12/c15/c16` 固定列数。 |
| `flex` / `flex.horizontal` / `flex.vertical` | 嵌套的 flex 容器。 |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | 嵌套的 grid 容器。 |
| `box` | 带模型传播的带样式分组容器。 |
| `panel` | 带标题栏和 grid 主体的可折叠面板。 |
| `separator` | 水平/垂直分隔线。 |
| `basic(tag, options?, children?)` | 语义化基础元素（`div`、`section`、`h1`-`h6`、列表等）或 `fragment`。 |
| `icon(name, options?)` | 内置 SVG 图标预设。 |
| `label(text?, options?)` / `badge(text?, options?)` | 文本标签与徽章（支持模型绑定、i18n/格式化）。 |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | 图标 + 消息的提示横幅；`callout.info/success/question/warn/error` 提供预设类型。 |
| `optionsLabel({options, $field, ...})` | 显示所选选项的文本。 |
| `button(text, options?)` | 按钮；`text` 可以是字符串、React 节点或页面节点。 |
| `actions({tailing, ...})` | 带原生弹出层/键盘支持的下拉操作菜单。 |
| `buttonBar` / `buttonBar.compact` | 带前置/后置组的按钮栏。 |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | 绑定到 `$model`/`$field` 的文本/密码输入框。 |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | 数字、整数或日期时间格式化输入；日期时间模式拥有 `valueFormat`、`defaultValue` 和 `charPlaceholderOnEmpty`。 |
| `textarea(options)` | 多行文本输入。 |
| `checkbox(text?, options?)` / `radio(text?, options?)` | 单个复选框/单选控件。 |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | 基于选项的多选控件与下拉选择，支持静态/同步/异步选项。 |
| `datetime({...})` / `date({...})` / `time({...})` | 带日历/时间弹出层的日期时间、日期和时间选择器；显示默认值为 `@d/ymd :hns`、`@d/ymd` 和 `@d:hns`。 |
| `upload({upload, download, ...})` | 按钮、拖放或图库上传。 |
| `tabs({content, ...})` | 带页面内容标题/主体的标签页。 |
| `table({headers, columns, ...})` | 支持排序、筛选、模糊搜索、分页和页脚操作的数据表格。 |
| `pagination(options)` | 带模型绑定与回调的分页控件。 |
| `overlay`、`dialog`、`drawer`、`alert`、`toast` | 带唯一 id 的浮层模板；命名句柄简写将 id 固定为方法名，预设使用嵌套句柄或在直接调用时显式指定 `id`。 |
| `hxc(component, options?, children?)` | 用于带页面共享属性的 HX React 组件的扩展入口。 |
| `rc(type, props?, children?)` | 用于标准 React 组件/标签的高级扩展入口。 |

## 文档地图

| 领域 | 页面 | 内容 |
| --- | --- | --- |
| 指南 | [概述](/page/overview) | 安装、快速开始、布局根节点、节点目录。 |
| 指南 | [概念](/page/concepts) | 普通数据树、共享属性、模型绑定、校验与渲染。 |
| 布局 | [布局](/page/layout) | `flex`、`grid`、`box`、`panel`、`separator`、`basic`、`icon`、布局令牌。 |
| 展示 | [展示](/page/display) | `label`、`badge`、`callout`、`optionsLabel`。 |
| 表单 | [表单输入](/page/form-inputs) | `input`、格式化输入、`textarea`、`checkbox`、`radio`。 |
| 表单 | [选项与选择器](/page/form-options) | `mCheckbox`、`mRadio`、`select`、`mSelect`、`datetime`/`date`/`time`、`upload`。 |
| 结构 | [操作与结构](/page/actions-structure) | `button`、`actions`、`buttonBar`、`tabs`、`table`、`pagination`。 |
| 浮层 | [浮层](/page/overlays) | `overlay`、`dialog`、`drawer`、`alert`、`toast`、命名句柄、`context.overlay`。 |
| 开发 | [扩展入口](/page/escape-hatch) | `hxc` 与 `rc`。 |
| 开发 | [运行时与校验](/page/runtime) | `renderRoot`、`renderPage`、`validatePage`、错误结果。 |
| 开发 | [AI 词汇表](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`、schema、指南与模式。 |

## 普通数据与 AI 编写

由于树是普通数据，它可以被检查、测试、存储以及由 AI 生成：

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

机器可读的词汇表是随 `@hxbl/page/ai/vocabulary.json` 发布的静态 JSON 资源；无需运行库，也无需依赖运行时导出即可使用。参见 [AI 词汇表](/page/ai-vocabulary)。

## 许可证

非商业使用按 MIT 条款授权。商业使用需要免费注册并认证。每个商业项目必须单独注册。参见 [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)。


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
