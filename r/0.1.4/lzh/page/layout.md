# 布陈

布陈之节点，映 HX 之布陈组件。受[义理](/page/concepts)所述共享之尺寸、间隙、边与单元格位之属性，及下之容器专有选项。弹性、网格、匣、面板与基本容器，皆传其模型（若设，先经其自有 `$field` 而解）于其子。

## 页根

页根者，最外之 `$hx-flex` 或 `$hx-grid` 节点也。以 `page` 之命名空间筑之，则根得 `data-hx-page` 之标：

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

构造子：`flex`、`flex.horizontal`、`flex.vertical`。呼 `flex(options?, children?)` 或 `flex(children)`。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 由 `flex.horizontal`（`dir-x`）与 `flex.vertical`（`dir-y`）设之；勿手书之。 |
| `wrap` | `boolean` | `true` | 许子折于多行。 |
| `justifyContent` | 弹性 justify 值 | `'normal'` | 主轴之分布（`start`、`end`、`center`、`normal`、`space-between`、`space-around`、`space-evenly`）。 |
| `alignItems` | 弹性 align 值 | `'normal'` | 交叉轴之对齐（`start`、`end`、`center`、`baseline`、`stretch`、`normal`）。 |
| `alignContent` | 弹性 align-content 值 | `'normal'` | 折行之交叉轴分布（`start`、`end`、`center`、`stretch`、`normal`、`space-between`、`space-around`）。 |
| `gapX`, `gapY` | `HxGap` | — | 横／纵之间隙记号（`xs`、`sm`、`md`、`lg`、`xl`、`none`）。 |

朴素之 `flex` 构造子，留 `direction` 于 `HxFlex`。布陈之选项亦见于所渲元素之 `data-hx-*` 属性。子可以 `flexGrow` 与 `flexAlignSelf` 定其单元格之位。

## `grid`

构造子：`grid`、`grid.c12`、`grid.c15`、`grid.c16`。呼 `grid(options?, children?)` 或 `grid(children)`。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | 由 `grid.c12`/`c15`/`c16` 书之；朴素之构造子留之 `HxGrid`。 |
| `justifyItems` | 网格 justify-items 值 | `'normal'` | 项之行轴对齐（`start`、`end`、`center`、`stretch`、`normal`）。 |
| `justifyContent` | 网格 justify-content 值 | `'normal'` | 列之分布（`start`、`end`、`center`、`stretch`、`normal`、`space-between`、`space-around`、`space-evenly`）。 |
| `alignItems` | `HxGridAlignItems` | `'normal'` | 项之块轴对齐。 |
| `alignContent` | `HxGridAlignContent` | `'normal'` | 行之分布。 |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | 列与行之间隙。 |

子以 `gridColumn`、`gridColumnSpan`、`gridRow`、`gridRowSpan`、`gridJustifySelf` 与 `gridAlignSelf` 自定其位：

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

构造子：`box(options?, children?)` 或 `box(children)`。

`HxBox` 之分群容器，具共享之尺寸、间隙、边与单元格位之属性。传其所解之模型于直系之子，故嵌套之输入可略 `$model`。

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

构造子：`panel(options?, children?)`、`panel(options)`、`panel(children)`。

可折之面板，具首部之行与网格之体。子渲于体之 `HxGrid` 中，而承面板之模型。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `title` | 页面内容 | — | 面板之题；受嵌套之页面节点。 |
| `collapsible` | `boolean` | `false` | 面板能否折。 |
| `defaultCollapsed` | `boolean` | `false` | 初时折否。 |
| `restoreScroll` | `boolean` | `true` | 开阖时复滚之位置。 |
| `headerJustifyContent` | 弹性 justify 值 | `'space-between'` | 首部主轴之对齐。 |
| `headerAlignItems`, `headerAlignContent` | 弹性对齐值 | `'start'` | 首部交叉轴之对齐。 |
| `headerGapX`, `headerGapY` | `HxGap` | — | 首部之间隙。 |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | 首部之内距记号。 |
| `$header` | DOM 组对象 | — | 首部 div 之 `$attrs`、`$style`、`$events`。 |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | 体之网格列数。 |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | 网格对齐值 | `'normal'` | 体之网格对齐。 |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | 体之间隙。 |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | 体之内距记号。 |
| `$body` | DOM 组对象 | — | 体之网格的 `$attrs`、`$style`、`$events`。 |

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

构造子：`separator(options?)`。叶节点，无子。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 水平或竖直之分隔。 |
| `color` | `HxColor` | — | 分隔之色记号。 |
| `size` | `HxSize` | — | 线之长（水平）或竖直之高。 |

间隙用 `marginX` / `marginY`。

## `basic`

构造子：`basic(tag, options?, children?)`。

渲语义之 HX 基本元素。`tag` 为 `main`、`header`、`footer`、`nav`、`aside`、`section`、`article`、`blockquote`、`div`、`span`、`h1`-`h6`、`p`、`pre`、`code`、`ul`、`ol`、`li`、`dl`、`dd`、`dt` 或 `fragment` 之一。

基本元素不受 `HxCommonProps` 之尺寸／间隙记号、`$visible` 或 `$disabled`；唯受 `$model` 与 `$attrs` / `$style` / `$events` 诸组。`$events` 之处理器仍用 `(event, model, context)` 之式。`fragment` 之标签渲 `HxFragment`，须有模型（自有或所承）。

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

构造子：`icon(name, options?)`。`name` 为六十二内建图标预设之一（`@hxbl/page` 所出之 `ICON_NAMES`）。图标乃内容，宜用于按钮、标签与提示之内。

图标唯受 `marginT`/`marginR`/`marginB`/`marginL`、`$style` 与 `data-hx-*` 之 `$attrs`（对象，或 `data-hx-*` 名之数组）。不受他共享属性、提示或事件处理器。全预置之目，见[图标](/components/icons)页。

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
