# Susun Atur

Nod susun atur mencerminkan komponen susun atur HX. Ia menerima prop saiz, jarak, sempadan dan penempatan sel yang dikongsi yang diterangkan dalam [Konsep](/page/concepts), campur pilihan khusus bekas di bawah. Bekas flex, grid, box, panel dan basic menyebarkan model mereka (diselesaikan melalui `$field` mereka sendiri dahulu apabila ditetapkan) kepada anak mereka.

## Akar Halaman

Akar halaman ialah nod `$hx-flex` atau `$hx-grid` paling luar. Binanya dengan ruang nama `page` supaya akar mendapat penanda `data-hx-page`:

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

Pembina: `flex`, `flex.horizontal`, `flex.vertical`. Panggil `flex(options?, children?)` atau `flex(children)`.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Ditetapkan oleh `flex.horizontal` (`dir-x`) dan `flex.vertical` (`dir-y`); jangan tulisnya secara manual. |
| `wrap` | `boolean` | `true` | Benarkan anak membalut ke berbilang baris. |
| `justifyContent` | nilai justify flex | `'normal'` | Pengagihan paksi utama (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | nilai align flex | `'normal'` | Penjajaran paksi silang (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | nilai align-content flex | `'normal'` | Pengagihan paksi silang baris terbungkus (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Token jurang mendatar/menegak (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

Pembina `flex` kosong menyerahkan `direction` kepada `HxFlex`. Pilihan susun atur juga muncul sebagai atribut `data-hx-*` pada elemen yang dirender. Anak boleh menggunakan `flexGrow` dan `flexAlignSelf` untuk penempatan setiap sel.

## `grid`

Pembina: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Panggil `grid(options?, children?)` atau `grid(children)`.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Ditulis oleh `grid.c12`/`c15`/`c16`; pembina kosong menyerahkannya kepada `HxGrid`. |
| `justifyItems` | nilai justify-items grid | `'normal'` | Penjajaran paksi sebaris item (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | nilai justify-content grid | `'normal'` | Pengagihan lajur (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Penjajaran paksi blok item. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Pengagihan baris. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Jurang lajur dan baris. |

Anak meletakkan diri mereka dengan `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` dan `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Pembina: `box(options?, children?)` atau `box(children)`.

Bekas pengelompokan `HxBox` dengan prop saiz, jarak, sempadan dan sel yang dikongsi. Ia menyebarkan model yang diselesaikannya kepada anak langsungnya, jadi input bersarang boleh mengetepikan `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Pembina: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Panel boleh lipat dengan baris pengepala dan badan grid. Anak dirender dalam `HxGrid` badan dan mewarisi model panel.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `title` | kandungan halaman | — | Tajuk panel; menerima nod halaman bersarang. |
| `collapsible` | `boolean` | `false` | Sama ada panel boleh dilipat. |
| `defaultCollapsed` | `boolean` | `false` | Keadaan terlipat awal. |
| `restoreScroll` | `boolean` | `true` | Pulihkan kedudukan tatal semasa menogol. |
| `headerJustifyContent` | nilai justify flex | `'space-between'` | Penjajaran paksi utama pengepala. |
| `headerAlignItems`, `headerAlignContent` | nilai align flex | `'start'` | Penjajaran paksi silang pengepala. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Jurang pengepala. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Token padding pengepala. |
| `$header` | objek kumpulan DOM | — | `$attrs`, `$style`, `$events` div pengepala. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Bilangan lajur grid badan. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | nilai penjajaran grid | `'normal'` | Penjajaran grid badan. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Jurang badan. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Token padding badan. |
| `$body` | objek kumpulan DOM | — | `$attrs`, `$style`, `$events` grid badan. |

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

Pembina: `separator(options?)`. Nod daun tanpa anak.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Pemisah mendatar atau menegak. |
| `color` | `HxColor` | — | Token warna pemisah. |
| `size` | `HxSize` | — | Panjang garisan (mendatar) atau tinggi menegak. |

Jarak menggunakan `marginX` / `marginY`.

## `basic`

Pembina: `basic(tag, options?, children?)`.

Merender elemen asas HX semantik. `tag` ialah salah satu daripada `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt`, atau `fragment`.

Elemen asas tidak menyokong token saiz/jarak `HxCommonProps`, `$visible` atau `$disabled`; ia menerima hanya `$model` dan kumpulan `$attrs` / `$style` / `$events`. Pengendali `$events` masih menggunakan tandatangan `(event, model, context)`. Tag `fragment` merender `HxFragment` dan memerlukan model (sendiri atau diwarisi).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Pembina: `icon(name, options?)`. `name` ialah salah satu daripada 62 praset ikon terbina dalam (`ICON_NAMES` dieksport oleh `@hxbl/page`). Ikon ialah kandungan, paling baik digunakan dalam butang, label dan seruan.

Ikon menerima hanya `marginT`/`marginR`/`marginB`/`marginL`, `$style`, dan `$attrs` `data-hx-*` (objek atau tatasusunan nama `data-hx-*`). Ia tidak menyokong prop biasa lain, tooltip atau pengendali peristiwa. Lihat halaman [Ikon](/components/icons) untuk senarai praset penuh.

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
