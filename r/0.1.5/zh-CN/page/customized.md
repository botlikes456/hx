# 自定义组件

页面 DSL 提供布局、文本和按钮等节点。自定义页面组件本质上就是一个返回 `FlexNode` 的函数，可以用这些节点自由组合，并在任何接受页面节点的位置复用。下面给出几个常见的自定义组件示例。

## 应用页头

应用页头是一个纵向 flex：上面一行横向排列，底部加分隔线。行内依次是品牌组、可点击的 Home 标签（设置 `paddingX: 'lg'`，使其悬停背景的横向留白与按钮一致）、`flexGrow: 1` 的内容区（放 ghost 导航按钮）以及 Sign out 按钮。将它放在页面外壳的第一个子节点，中间内容区滚动时它就会固定在顶部。

```ts
const appHeader = () =>
	flex.vertical({
		wrap: false,
		$style: {position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100}
	}, [
		flex.horizontal({alignItems: 'center', gapX: 'md', paddingX: 'xl', paddingT: 'sm', paddingB: 'sm'}, [
			flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
				icon('house'),
				label('HX Admin')
			]),
			label('Home', {clickable: true, hoverable: true, paddingX: 'lg', $events: {onClick: () => (void 0)}}),
			flex.horizontal({alignItems: 'center', gapX: 'sm', flexGrow: 1}, [
				button('Orders', {variant: 'ghost', $events: {onClick: () => (void 0)}}),
				button('Customers', {variant: 'ghost', $events: {onClick: () => (void 0)}})
			]),
			button('Sign out', {variant: 'ghost', $events: {onClick: () => (void 0)}})
		]),
		separator()
	]);
```

## 页面页头

页面页头是一个纵向 flex，包含面包屑行、标题行和可选描述。面包屑条目之间用 `/` 标签分隔；最后一项表示当前页，设置为 `color: 'primary'` 且不绑定点击事件。标题行使用 `justifyContent: 'space-between'` 与 `wrap: true`，窄屏时操作按钮会换行到标题下方。

```ts
const pageHeader = () =>
	flex.vertical({
		wrap: false,
		paddingX: 'xl', paddingT: 'lg', paddingB: 'md', gapY: 'sm',
		$style: {position: 'sticky', top: '49px', zIndex: 99}
	}, [
		flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
			label('Orders', {clickable: true, hoverable: true, $events: {onClick: () => (void 0)}}),
			label('/'),
			label('SO-1001', {color: 'primary'})
		]),
		flex.horizontal({
			justifyContent: 'space-between', alignItems: 'center', wrap: true, gapX: 'md', gapY: 'sm'
		}, [
			label('Order SO-1001', {$style: {fontSize: 'calc(var(--hx-font-size-sm) * 1.25)', fontWeight: 'var(--hx-font-weight-bold)'}}),
			flex.horizontal({alignItems: 'center', gapX: 'sm', wrap: true}, [
				button('Export', {variant: 'outline', $events: {onClick: () => (void 0)}}),
				button('Approve', {$events: {onClick: () => (void 0)}})
			])
		]),
		label('Created 2026-12-20 · 12 items · Pending approval', {color: 'waive'})
	]);
```

## 底部固定操作栏

底部固定操作栏是固定在页面底部的横向操作条。上方加一条分隔线，主操作放在最后，并把它放在页面外壳的最后一个子节点、滚动内容区之外，这样内容滚动时它就会固定在底部。flex 的背景不透明，滚动内容不会透出。

```ts
const pageFooter = () =>
	flex.vertical({
		wrap: false,
		$style: {position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100}
	}, [
		separator(),
		flex.horizontal({
			alignItems: 'center', justifyContent: 'space-between', gapX: 'md',
			paddingX: 'xl', paddingT: 'sm', paddingB: 'sm'
		}, [
			label('Last saved 10:24', {color: 'waive'}),
			flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
				button('Cancel', {variant: 'ghost', $events: {onClick: () => (void 0)}}),
				button('Save draft', {variant: 'outline', $events: {onClick: () => (void 0)}}),
				button('Submit', {$events: {onClick: () => (void 0)}})
			])
		])
	]);
```

## 页面外壳

要构建占满视口的应用页面，把根节点设为带视口高度的纵向 flex：页头放最前，中间区域占据剩余空间并滚动，页脚放最后。中间的 `flexGrow: 1` 容器承载滚动条，页头和页脚始终可见。

```ts
page.flex.vertical({
	wrap: false,
	$style: {minHeight: '100vh', paddingTop: '49px', paddingBottom: '49px', boxSizing: 'border-box'}
}, [
	appHeader(),
	flex.vertical({
		wrap: false,
		$style: {width: '100%', maxWidth: '960px', margin: '0 auto'}
	}, [
		pageHeader(),
		flex.vertical({wrap: false, paddingX: 'xl', paddingB: 'xl', gapY: 'md'}, [
			label('Page content')
		])
	]),
	pageFooter()
]);
```


#### Demo: shell

```tsx
import {button, flex, icon, label, page, renderPage, separator} from '@hxbl/page';

const noop = () => (void 0);

const appHeader = () => flex.vertical({
	wrap: false,
	$style: {position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100}
}, [
	flex.horizontal({
		alignItems: 'center', gapX: 'md', paddingX: 'xl', paddingT: 'sm', paddingB: 'sm'
	}, [
		flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
			icon('house'),
			label('HX Admin')
		]),
		label('Home', {clickable: true, hoverable: true, paddingX: 'lg', $events: {onClick: noop}}),
		flex.horizontal({alignItems: 'center', gapX: 'sm', flexGrow: 1}, [
			button('Orders', {variant: 'ghost', $events: {onClick: noop}}),
			button('Customers', {variant: 'ghost', $events: {onClick: noop}})
		]),
		button('Sign out', {variant: 'ghost', $events: {onClick: noop}})
	]),
	separator()
]);

const pageHeader = () => flex.vertical({
	wrap: false,
	paddingX: 'xl', paddingT: 'lg', paddingB: 'md', gapY: 'sm',
	$style: {position: 'sticky', top: '49px', zIndex: 99}
}, [
	flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
		label('Orders', {clickable: true, hoverable: true, $events: {onClick: noop}}),
		label('/'),
		label('SO-1001', {color: 'primary'})
	]),
	flex.horizontal({
		justifyContent: 'space-between', alignItems: 'center', wrap: true, gapX: 'md', gapY: 'sm'
	}, [
		label('Order SO-1001', {
			$style: {fontSize: 'calc(var(--hx-font-size-sm) * 1.25)', fontWeight: 'var(--hx-font-weight-bold)'}
		}),
		flex.horizontal({alignItems: 'center', gapX: 'sm', wrap: true}, [
			button('Export', {variant: 'outline', $events: {onClick: noop}}),
			button('Approve', {$events: {onClick: noop}})
		])
	]),
	label('Created 2026-12-20 · 12 items · Pending approval', {color: 'waive'})
]);

const pageFooter = () => flex.vertical({
	wrap: false,
	$style: {position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100}
}, [
	separator(),
	flex.horizontal({
		alignItems: 'center', justifyContent: 'space-between', gapX: 'md',
		paddingX: 'xl', paddingT: 'sm', paddingB: 'sm'
	}, [
		label('Last saved 10:24', {color: 'waive'}),
		flex.horizontal({alignItems: 'center', gapX: 'sm'}, [
			button('Cancel', {variant: 'ghost', $events: {onClick: noop}}),
			button('Save draft', {variant: 'outline', $events: {onClick: noop}}),
			button('Submit', {$events: {onClick: noop}})
		])
	])
]);

export default () => renderPage(page.flex.vertical({
	wrap: false,
	$style: {
		minHeight: '100vh',
		paddingTop: '49px',
		paddingBottom: '49px',
		boxSizing: 'border-box',
		background: 'var(--hx-bg-color-hover)'
	}
}, [
	appHeader(),
	flex.vertical({
		wrap: false,
		$style: {width: '100%', maxWidth: '960px', margin: '0 auto'}
	}, [
		pageHeader(),
		flex.vertical({wrap: false, paddingX: 'xl', paddingB: 'xl', gapY: 'sm'}, [
			label('Order items', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label('1. Standing desk · Qty 1 · $899.00'),
			label('2. Monitor arm · Qty 2 · $129.00'),
			label('3. Mechanical keyboard · Qty 1 · $159.00'),
			label('4. Desk mat · Qty 1 · $39.00'),
			label('5. USB-C dock · Qty 1 · $219.00'),
			label('6. Webcam · Qty 1 · $89.00'),
			label('7. Headset · Qty 1 · $149.00'),
			label('8. Cable organizer · Qty 2 · $19.00'),
			label('9. Laptop stand · Qty 1 · $69.00'),
			label('10. Docking station · Qty 1 · $179.00'),
			label('11. Wireless mouse · Qty 1 · $59.00'),
			label('12. Monitor light bar · Qty 1 · $99.00'),
			label('13. Footrest · Qty 1 · $79.00'),
			label('14. Surge protector · Qty 1 · $39.00')
		])
	]),
	pageFooter()
]));
```
