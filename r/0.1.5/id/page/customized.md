# Komponen Khusus

DSL halaman menyediakan node tata letak, teks, dan tombol. Komponen halaman khusus hanyalah fungsi yang mengembalikan `FlexNode` yang dibangun dari node-node tersebut, sehingga dapat digunakan ulang atau ditempatkan di mana pun node halaman diterima. Contoh di bawah menunjukkan beberapa komponen khusus yang umum.

## Header Aplikasi

Header aplikasi adalah flex vertikal dengan satu baris horizontal dan pemisah di bawah. Baris berisi grup merek, label Home yang dapat diklik (`paddingX: 'lg'` agar area hover memiliki padding horizontal yang sama dengan tombol), area konten `flexGrow: 1` dengan tombol navigasi ghost, dan tombol Sign out. Gunakan `$style` atau kelas CSS untuk posisi sticky.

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

## Header Halaman

Header halaman adalah flex vertikal dengan baris breadcrumb, baris judul, dan deskripsi opsional. Pisahkan item breadcrumb dengan label `/`; item terakhir adalah halaman saat ini, jadi beri `color: 'primary'` dan tanpa penangan klik. Baris judul memakai `justifyContent: 'space-between'` dan `wrap: true` agar tombol aksi turun ke bawah judul pada layar sempit.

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

## Footer Tetap di Bawah

Footer tetap adalah bilah aksi horizontal yang tertambat di bagian bawah halaman atau area gulir. Letakkan pemisah di atas baris, simpan aksi utama di akhir, dan gunakan `position: 'sticky'` dengan `bottom: 0` (atau `position: 'fixed'` dengan jarak viewport) agar tetap terlihat saat menggulir. Latar flex tidak transparan sehingga konten yang digulir tidak tembus.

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

## Shell Halaman

Untuk halaman aplikasi setinggi viewport, jadikan root flex vertikal dengan tinggi viewport: header di awal, area tengah tumbuh dan menggulir, footer di akhir. Kontainer tengah `flexGrow: 1` membawa scrollbar, sementara header dan footer tetap terlihat.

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
