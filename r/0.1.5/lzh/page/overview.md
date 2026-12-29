# @hxbl/page

`@hxbl/page` 乃为 HX 设计系统而设、小而可读之页面 DSL。页面书为朴素之树，故屏幕之代码与屏幕之页面同形。构造子返朴素对象，未尝自渲何物；`renderRoot` 校验其树，并经 [`@hxbl/components`](/components/overview) 所载之同一 HX React 组件而渲之。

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

`@hxbl/components` 与 `@hxbl/data` 自为运行时依赖而引入。宜于应用入口引入组件样式表一次，如 `import '@hxbl/components/hx-components.css';`。页面 DSL 渲染 HX 组件，然不裹其 CSS。

## 速起

此例以动作之行筑弹性纵列之根，而以 `renderRoot` 渲之。`renderRoot` 校验其树、渲之，并以 `HxRoot` 裹其果，故所返之元素可直接挂载。若应用已具 `HxRoot`，则用 `renderPage`。

## 择页面之布陈

页根须先择其布陈之式：

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

每构造子皆先受父之选项，而末受子。二部皆可略，故 `page.flex.vertical([...])`、`page.flex.vertical({gapY: 'md'})` 与 `page.flex.vertical({gapY: 'md'}, [...])` 皆可。

`page.flex` 与 `page.grid` 所筑之 `$hx-flex` 与 `$hx-grid` 节点，同于嵌套之 `flex` 与 `grid` 构造子；唯异者在所加于根节点之 `data-hx-page` 标记。页根者，特最外之弹性或网格节点耳——别无独立之页面节点之类。

## 选项、属性与组

选项对象铺组件属性于顶层（`gapX`、`alignItems`、`$visible`、`$model`，……）。DOM 属性、CSS、事件处理器与提示，则为别组：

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

- `$attrs` —— 透传之 DOM 属性，含响应式之 `data-*` 值。
- `$style` —— 行内 CSS。
- `$events` —— `onXxx` 处理器，其式为 `(event, model, context)`。
- `$tooltip` —— 文、页面节点，或 `{content, position, showDelay, hideDelay}`。

每一节点皆受其所渲元素所支持之组；全则与共用之 `$` 前缀属性，见[义理](/page/concepts)。

## 节点总目

| 节点 | 义 |
| --- | --- |
| `page.flex.vertical(children)` 或 `(options, children)` | 自上而下布陈之弹性页。 |
| `page.flex.horizontal(children)` 或 `(options, children)` | 自左而右布陈之弹性页。 |
| `page.grid(children)` 或 `(options, children)` | 网格页；`page.grid.c12/c15/c16` 定其列数。 |
| `flex` / `flex.horizontal` / `flex.vertical` | 嵌套之弹性容器。 |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | 嵌套之网格容器。 |
| `box` | 有饰之分群容器，模型可传布。 |
| `panel` | 可折之面板，具首部与网格之体。 |
| `separator` | 水平／竖直之分隔。 |
| `basic(tag, options?, children?)` | 语义之基本元素（`div`、`section`、`h1`-`h6`、列表，……）或 `fragment`。 |
| `icon(name, options?)` | 内建之 SVG 图标预设。 |
| `label(text?, options?)` / `badge(text?, options?)` | 文本标签与徽记（可系于模型，具 i18n／格式之能）。 |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | 图标与消息之提示横幅；`callout.info/success/question/warn/error` 供预设之种。 |
| `optionsLabel({options, $field, ...})` | 所选选项之显示文本。 |
| `button(text, options?)` | 按钮；`text` 为字符串、React 节点或页面节点。 |
| `actions({tailing, ...})` | 下拉操作菜单，具原生弹层／键盘之支持。 |
| `buttonBar` / `buttonBar.compact` | 按钮栏，具首、尾二组。 |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | 系于 `$model`/`$field` 之文本／密码输入。 |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | 数、整数或日期时之格式化输入；日期时之 pattern 自有 `valueFormat`、`defaultValue` 与 `charPlaceholderOnEmpty`。 |
| `textarea(options)` | 多行文本输入。 |
| `checkbox(text?, options?)` / `radio(text?, options?)` | 单复选框／单选框之控。 |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | 依选项之多选控件与下拉，具静态／同步／异步之选项。 |
| `datetime({...})` / `date({...})` / `time({...})` | 日期时、日期、时刻择器，具日历／时刻弹层；显示默认分别为 `@d/ymd :hns`、`@d/ymd` 与 `@d:hns`。 |
| `upload({upload, download, ...})` | 按钮、拖放或画廊之上传。 |
| `tabs({content, ...})` | 标签页，具页面内容之首部／体。 |
| `table({headers, columns, ...})` | 数据表，具排序、筛选、模糊搜索、分页与页脚动作。 |
| `pagination(options)` | 分页之控，具模型系属与回调。 |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | 具唯一 id 之浮幕模板；具名句柄之简式以方法名为 id，预设则用嵌套之句柄或于直呼时明给 `id`。 |
| `hxc(component, options?, children?)` | 渲染 HX React 组件并兼页面共享属性之旁门。 |
| `rc(type, props?, children?)` | 渲染标准 React 组件／标签之进阶旁门。 |

## 文档之图

| 区 | 页 | 内容 |
| --- | --- | --- |
| 指南 | [总览](/page/overview) | 安装、速起、布陈之根、节点总目。 |
| 指南 | [义理](/page/concepts) | 朴素数据树、共享属性、模型系属、校验与渲染。 |
| 布陈 | [布陈](/page/layout) | `flex`、`grid`、`box`、`panel`、`separator`、`basic`、`icon`、布陈之记号。 |
| 陈列 | [陈列](/page/display) | `label`、`badge`、`callout`、`optionsLabel`。 |
| 表单 | [文牍](/page/form-inputs) | `input`、格式化输入、`textarea`、`checkbox`、`radio`。 |
| 表单 | [选器](/page/form-options) | `mCheckbox`、`mRadio`、`select`、`mSelect`、`datetime`/`date`/`time`、`upload`。 |
| 结构 | [动作与结构](/page/actions-structure) | `button`、`actions`、`buttonBar`、`tabs`、`table`、`pagination`。 |
| 浮幕 | [浮幕](/page/overlays) | `overlay`、`dialog`、`drawer`、`alert`、`toast`、具名句柄、`context.overlay`。 |
| 开发 | [旁门](/page/escape-hatch) | `hxc` 与 `rc`。 |
| 开发 | [行时与校验](/page/runtime) | `renderRoot`、`renderPage`、`validatePage`、误之果。 |
| 开发 | [AI 词表](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`、schema、指南与诸式。 |

## 朴素数据与 AI 著文

树为朴素数据，故可检视、可测试、可存储，亦可由 AI 生成：

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

机器可读之词表，乃静态 JSON 资产，附于 `@hxbl/page/ai/vocabulary.json`；不运行此库，亦不赖运行时之导出，即得之。见 [AI 词表](/page/ai-vocabulary)。

## 许可

非商业之用，依 MIT 之条款授权。商业之用，须免费登记而认证。每一商业之项目，须各自登记。见 [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)。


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
