# Tata Letak

Node tata letak mencerminkan komponen tata letak HX. Node ini menerima prop bersama ukuran, spasi, border, dan penempatan sel yang dijelaskan di [Konsep](/page/concepts), ditambah opsi khusus kontainer di bawah ini. Kontainer flex, grid, box, panel, dan basic mempropagasikan modelnya (terlebih dahulu di-resolve melalui `$field` miliknya jika ditetapkan) ke anak-anaknya.

## Root Halaman

Root halaman adalah node `$hx-flex` atau `$hx-grid` paling luar. Bangun dengan namespace `page` agar root mendapat penanda `data-hx-page`:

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

Konstruktor: `flex`, `flex.horizontal`, `flex.vertical`. Panggil `flex(options?, children?)` atau `flex(children)`.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Diatur oleh `flex.horizontal` (`dir-x`) dan `flex.vertical` (`dir-y`); jangan menulisnya secara manual. |
| `wrap` | `boolean` | `true` | Izinkan anak membungkus ke beberapa baris. |
| `justifyContent` | nilai justify flex | `'normal'` | Distribusi sumbu utama (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | nilai align flex | `'normal'` | Perataan sumbu silang (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | nilai align-content flex | `'normal'` | Distribusi sumbu silang baris yang dibungkus (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Token jarak horizontal/vertikal (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

Konstruktor `flex` saja menyerahkan `direction` kepada `HxFlex`. Opsi tata letak juga muncul sebagai atribut `data-hx-*` pada elemen yang dirender. Anak dapat menggunakan `flexGrow` dan `flexAlignSelf` untuk penempatan per sel.

## `grid`

Konstruktor: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Panggil `grid(options?, children?)` atau `grid(children)`.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Ditulis oleh `grid.c12`/`c15`/`c16`; konstruktor saja menyerahkannya kepada `HxGrid`. |
| `justifyItems` | nilai justify-items grid | `'normal'` | Perataan item pada sumbu inline (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | nilai justify-content grid | `'normal'` | Distribusi kolom (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Perataan item pada sumbu blok. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Distribusi baris. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Jarak kolom dan baris. |

Anak menempatkan dirinya dengan `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf`, dan `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Konstruktor: `box(options?, children?)` atau `box(children)`.

Kontainer pengelompokan `HxBox` dengan prop ukuran, spasi, border, dan sel bersama. Box mempropagasikan model yang di-resolve ke anak langsungnya, sehingga input bersarang boleh menghilangkan `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Konstruktor: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Panel yang dapat dilipat dengan baris header dan body grid. Anak dirender di dalam body `HxGrid` dan mewarisi model panel.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `title` | konten halaman | — | Judul panel; menerima node halaman bersarang. |
| `collapsible` | `boolean` | `false` | Apakah panel dapat dilipat. |
| `defaultCollapsed` | `boolean` | `false` | State terlipat awal. |
| `restoreScroll` | `boolean` | `true` | Pulihkan posisi scroll saat beralih. |
| `headerJustifyContent` | nilai justify flex | `'space-between'` | Perataan sumbu utama header. |
| `headerAlignItems`, `headerAlignContent` | nilai align flex | `'start'` | Perataan sumbu silang header. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Jarak header. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Token padding header. |
| `$header` | objek grup DOM | — | `$attrs`, `$style`, `$events` milik div header. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Jumlah kolom grid body. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | nilai perataan grid | `'normal'` | Perataan grid body. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Jarak body. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Token padding body. |
| `$body` | objek grup DOM | — | `$attrs`, `$style`, `$events` milik grid body. |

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

Konstruktor: `separator(options?)`. Node daun tanpa anak.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Pemisah horizontal atau vertikal. |
| `color` | `HxColor` | — | Token warna pemisah. |
| `size` | `HxSize` | — | Panjang garis (horizontal) atau tinggi vertikal. |

Spasi menggunakan `marginX` / `marginY`.

## `basic`

Konstruktor: `basic(tag, options?, children?)`.

Merender elemen dasar HX semantik. `tag` adalah salah satu dari `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt`, atau `fragment`.

Elemen basic tidak mendukung token ukuran/spasi HxCommonProps, `$visible`, atau `$disabled`; elemen ini hanya menerima `$model` dan grup `$attrs` / `$style` / `$events`. Handler `$events` tetap menggunakan signature `(event, model, context)`. Tag `fragment` merender `HxFragment` dan memerlukan model (milik sendiri atau diwariskan).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Konstruktor: `icon(name, options?)`. `name` adalah salah satu dari 62 preset ikon bawaan (`ICON_NAMES` yang diekspor oleh `@hxbl/page`). Ikon adalah konten, paling baik digunakan di dalam tombol, label, dan callout.

Ikon hanya menerima `marginT`/`marginR`/`marginB`/`marginL`, `$style`, dan `data-hx-*` di `$attrs` (objek atau array nama `data-hx-*`). Ikon tidak mendukung prop umum lain, tooltip, atau handler event. Lihat halaman [Ikon](/components/icons) untuk daftar preset lengkapnya.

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
