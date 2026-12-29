# Thành phần tùy chỉnh

DSL trang cung cấp các node bố cục, văn bản và nút. Một thành phần trang tùy chỉnh chỉ là một hàm trả về `FlexNode` được dựng từ các node đó, nên có thể tái sử dụng hoặc đặt ở bất kỳ đâu chấp nhận node trang. Các ví dụ dưới đây minh họa một vài thành phần tùy chỉnh thường gặp.

## Đầu trang ứng dụng

Đầu trang ứng dụng là một flex dọc gồm một hàng ngang và đường phân cách dưới. Hàng chứa nhóm thương hiệu, nhãn Home có thể nhấp (`paddingX: 'lg'` để vùng hover có cùng khoảng đệm ngang với nút), vùng nội dung `flexGrow: 1` với các nút điều hướng ghost và nút Sign out. Dùng `$style` hoặc lớp CSS để bật sticky.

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

## Đầu trang trang

Đầu trang trang là một flex dọc gồm hàng breadcrumb, hàng tiêu đề và mô tả tùy chọn. Phân tách các mục breadcrumb bằng nhãn `/`; mục cuối là trang hiện tại nên đặt `color: 'primary'` và không gắn trình xử lý nhấp. Hàng tiêu đề dùng `justifyContent: 'space-between'` và `wrap: true` để các nút thao tác xuống dưới tiêu đề trên màn hình hẹp.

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

## Chân trang cố định

Chân trang cố định là thanh hành động ngang neo ở cuối trang hoặc vùng cuộn. Đặt đường phân cách phía trên hàng, để hành động chính ở cuối và dùng `position: 'sticky'` với `bottom: 0` (hoặc `position: 'fixed'` với lề viewport) để nó luôn hiển thị khi cuộn. Nền flex không trong suốt nên nội dung cuộn không lộ qua.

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

## Khung trang

Với trang ứng dụng chiếm toàn chiều cao, đặt gốc là flex dọc có chiều cao viewport: đầu trang ở đầu, vùng giữa giãn ra và cuộn, chân trang ở cuối. Vùng giữa `flexGrow: 1` mang thanh cuộn, còn đầu trang và chân trang luôn hiển thị.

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
