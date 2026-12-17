# 布局

布局节点对应 HX 布局组件。它们接受[概念](/page/concepts)中描述的共享尺寸、间距、边框和单元格放置属性，以及下面这些容器专属选项。flex、grid、box、panel 和 basic 容器会将其模型（若设置了自身 `$field`，则先通过它解析）传播给子节点。

## 页面根节点

页面根节点是最外层的 `$hx-flex` 或 `$hx-grid` 节点。使用 `page` 命名空间来构建它，以便根节点获得 `data-hx-page` 标记：

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

构造函数：`flex`、`flex.horizontal`、`flex.vertical`。调用 `flex(options?, children?)` 或 `flex(children)`。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 由 `flex.horizontal`（`dir-x`）和 `flex.vertical`（`dir-y`）设置；不要手动写入。 |
| `wrap` | `boolean` | `true` | 允许子节点换行到多行。 |
| `justifyContent` | flex justify 值 | `'normal'` | 主轴分布（`start`、`end`、`center`、`normal`、`space-between`、`space-around`、`space-evenly`）。 |
| `alignItems` | flex align 值 | `'normal'` | 交叉轴对齐（`start`、`end`、`center`、`baseline`、`stretch`、`normal`）。 |
| `alignContent` | flex align-content 值 | `'normal'` | 换行行的交叉轴分布（`start`、`end`、`center`、`stretch`、`normal`、`space-between`、`space-around`）。 |
| `gapX`、`gapY` | `HxGap` | — | 水平/垂直间距令牌（`xs`、`sm`、`md`、`lg`、`xl`、`none`）。 |

裸 `flex` 构造函数将 `direction` 交由 `HxFlex` 决定。布局选项还会作为 `data-hx-*` 属性出现在渲染元素上。子节点可以使用 `flexGrow` 和 `flexAlignSelf` 进行逐单元格放置。

## `grid`

构造函数：`grid`、`grid.c12`、`grid.c15`、`grid.c16`。调用 `grid(options?, children?)` 或 `grid(children)`。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | 由 `grid.c12`/`c15`/`c16` 写入；裸构造函数将其交由 `HxGrid` 决定。 |
| `justifyItems` | grid justify-items 值 | `'normal'` | 项目的行内轴对齐（`start`、`end`、`center`、`stretch`、`normal`）。 |
| `justifyContent` | grid justify-content 值 | `'normal'` | 列的分布（`start`、`end`、`center`、`stretch`、`normal`、`space-between`、`space-around`、`space-evenly`）。 |
| `alignItems` | `HxGridAlignItems` | `'normal'` | 项目的块轴对齐。 |
| `alignContent` | `HxGridAlignContent` | `'normal'` | 行的分布。 |
| `gapX`、`gapY` | `HxGap` | `gapX: 'md'` | 列间距和行间距。 |

子节点通过 `gridColumn`、`gridColumnSpan`、`gridRow`、`gridRowSpan`、`gridJustifySelf` 和 `gridAlignSelf` 放置自身：

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

构造函数：`box(options?, children?)` 或 `box(children)`。

带共享尺寸、间距、边框和单元格属性的 `HxBox` 分组容器。它会将解析后的模型传播给直接子节点，因此嵌套输入可以省略 `$model`。

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

构造函数：`panel(options?, children?)`、`panel(options)`、`panel(children)`。

带标题行和 grid 主体的可折叠面板。子节点在主体 `HxGrid` 内渲染并继承面板模型。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `title` | 页面内容 | — | 面板标题；接受嵌套页面节点。 |
| `collapsible` | `boolean` | `false` | 面板是否可折叠。 |
| `defaultCollapsed` | `boolean` | `false` | 初始折叠状态。 |
| `restoreScroll` | `boolean` | `true` | 切换时恢复滚动位置。 |
| `headerJustifyContent` | flex justify 值 | `'space-between'` | 标题栏主轴对齐。 |
| `headerAlignItems`、`headerAlignContent` | flex align 值 | `'start'` | 标题栏交叉轴对齐。 |
| `headerGapX`、`headerGapY` | `HxGap` | — | 标题栏间距。 |
| `headerPaddingX`、`headerPaddingT`、`headerPaddingB` | `HxPadding` | — | 标题栏内边距令牌。 |
| `$header` | DOM 分组对象 | — | 标题栏 div 的 `$attrs`、`$style`、`$events`。 |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | 主体的网格列数。 |
| `bodyJustifyItems`、`bodyJustifyContent`、`bodyAlignItems`、`bodyAlignContent` | grid 对齐值 | `'normal'` | 主体网格对齐。 |
| `bodyGapX`、`bodyGapY` | `HxGap` | — | 主体间距。 |
| `bodyPaddingX`、`bodyPaddingT`、`bodyPaddingB` | `HxPadding` | — | 主体内边距令牌。 |
| `$body` | DOM 分组对象 | — | 主体网格的 `$attrs`、`$style`、`$events`。 |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

构造函数：`separator(options?)`。没有子节点的叶子节点。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 水平或垂直分隔线。 |
| `color` | `HxColor` | — | 分隔线颜色令牌。 |
| `size` | `HxSize` | — | 线条长度（水平）或垂直高度。 |

间距使用 `marginX` / `marginY`。

## `basic`

构造函数：`basic(tag, options?, children?)`。

渲染语义化 HX 基础元素。`tag` 为 `main`、`header`、`footer`、`nav`、`aside`、`section`、`article`、`blockquote`、`div`、`span`、`h1`-`h6`、`p`、`pre`、`code`、`ul`、`ol`、`li`、`dl`、`dd`、`dt` 或 `fragment` 之一。

基础元素不支持 HxCommonProps 的尺寸/间距令牌、`$visible` 或 `$disabled`；它们只接受 `$model` 以及 `$attrs` / `$style` / `$events` 分组。`$events` 处理函数仍使用 `(event, model, context)` 签名。`fragment` 标签渲染 `HxFragment` 并且需要模型（自身的或继承的）。

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

构造函数：`icon(name, options?)`。`name` 为 62 个内置图标预设之一（由 `@hxbl/page` 导出 `ICON_NAMES`）。图标是内容，最好用在按钮、标签和提示横幅内。

图标只接受 `marginT`/`marginR`/`marginB`/`marginL`、`$style` 以及 `data-hx-*` 的 `$attrs`（对象或 `data-hx-*` 名称数组）。它们不支持其他通用属性、提示信息或事件处理函数。完整预设列表参见[图标](/components/icons)页面。

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
