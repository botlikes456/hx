# คอมโพเนนต์กำหนดเอง

DSL หน้าเพจมีโหนดเลย์เอาต์ ข้อความ และปุ่ม คอมโพเนนต์หน้าเพจแบบกำหนดเองก็เป็นเพียงฟังก์ชันที่คืนค่า `FlexNode` ที่ประกอบจากโหนดเหล่านั้น จึงนำกลับมาใช้หรือวางไว้ที่ใดก็ได้ที่รับโหนหน้า ตัวอย่างด้านล่างแสดงคอมโพเนนต์กำหนดเองที่ใช้บ่อยบางส่วน

## ส่วนหัวแอป

ส่วนหัวแอปเป็น flex แนวตั้งที่มีแถวแนวนอนและเส้นคั่นด้านล่าง แถวประกอบด้วยกลุ่มแบรนด์ ป้าย Home ที่คลิกได้ (`paddingX: 'lg'` เพื่อให้พื้นที่ hover มีระยะขอบแนวนอนเท่ากับปุ่ม) พื้นที่เนื้อหาที่มี `flexGrow: 1` สำหรับปุ่มนำทางแบบ ghost และปุ่ม Sign out ใช้ `$style` หรือคลาส CSS สำหรับการตรึงตำแหน่ง sticky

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

## ส่วนหัวหน้า

ส่วนหัวหน้าเป็น flex แนวตั้งที่มีแถว breadcrumb แถวชื่อเรื่อง และคำอธิบายเสริม คั่นรายการ breadcrumb ด้วยป้าย `/` รายการสุดท้ายคือหน้าปัจจุบัน จึงกำหนด `color: 'primary'` และไม่ผูกตัวจัดการคลิก แถวชื่อเรื่องใช้ `justifyContent: 'space-between'` และ `wrap: true` เพื่อให้ปุ่มการทำงานลงมาอยู่ใต้ชื่อเรื่องบนหน้าจอแคบ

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

## ฟุตเตอร์ติดล่าง

ฟุตเตอร์ติดล่างคือแถบการทำงานแนวนอนที่ยึดติดด้านล่างของหน้าหรือพื้นที่เลื่อน วางเส้นคั่นเหนือแถว วางการทำงานหลักไว้ท้ายสุด และใช้ `position: 'sticky'` กับ `bottom: 0` (หรือ `position: 'fixed'` พร้อมระยะขอบ viewport) เพื่อให้ยังมองเห็นขณะเลื่อน ฉากหลังของ flex ทึบ เนื้อหาที่เลื่อนจะไม่ทะลุขึ้นมา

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

## เปลือกหน้า

สำหรับหน้าแอปที่ใช้ความสูงเต็ม viewport ให้ตั้ง root เป็น flex แนวตั้งสูงเท่า viewport: ส่วนหัวอยู่หน้า พื้นที่กลางขยายและเลื่อน ฟุตเตอร์อยู่ท้าย พื้นที่กลาง `flexGrow: 1` รับแถบเลื่อน ขณะที่ส่วนหัวและฟุตเตอร์ยังคงมองเห็น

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
