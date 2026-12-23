# Aksi dan Struktur

Halaman ini mendokumentasikan kontrol aksi dan node struktural yang mengatur data: tombol, menu dropdown, button bar, tab, tabel, dan paginasi.

## `button`

Konstruktor: `button(text, options?)`. `text` wajib dan dapat berupa string, node halaman, atau node React.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Skema warna. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Gaya visual. |
| `uppercase` | `boolean` | `true` | Transformasi huruf kapital. Diabaikan saat `$field` ditetapkan kecuali `valueUseI18N` diatur. |
| `valueUseI18N` | `boolean` | `false` | Terjemahkan teks yang terikat model saat `$field` ditetapkan. |
| `$model`, `$field` | pengikatan model | — | Saat `$field` ditetapkan, teks tombol dibaca dari field model dan `text` diabaikan. |

Tombol mendukung `$visible`, `$disabled`, `$change`, prop umum ukuran/spasi/border/sel, grup DOM, dan `$tooltip`. Klik diletakkan di `$events.onClick`; handler menerima `(event, model, context)` dan dilindungi oleh penjaga repeated-event (AEMT) komponen.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Lihat [Button](/components/button).

## `actions`

Konstruktor: `actions({tailing, leading?, ...options})`. `tailing` wajib.

Menu aksi dropdown dengan pemicu yang dapat dikonfigurasi dan tombol aksi berkelompok di dalam popup.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `tailing` | konten halaman / grup aksi | wajib | Aksi popup: tombol, grup, atau grup bersarang; array bersarang membentuk grup yang dipisahkan garis pemisah. |
| `leading` | konten halaman / grup aksi | pemicu menu ikon saja | Konten pemicu: string, node halaman/node React (`HxLabel`/`HxButton`), atau grup aksi. |
| `color` | `HxColor` | `'primary'` | Skema warna pemicu. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Varian pemicu; `link` tidak didukung. |
| `popupPosition` | `'top' \| 'bottom'` | — | Penempatan popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Perataan popup relatif terhadap pemicu. |
| `zIndex`, `gapToEdge` | `number` | — | Lapisan popup dan jarak tepi viewport. |
| `justifyContent`, `alignItems`, `alignContent` | nilai perataan flex | — | Perataan kontainer flex aksi. |
| `gapX`, `gapY` | `HxGap` | — | Jarak kontainer flex aksi. |

`actions` mendukung `$visible`, `$change`, `$disabled`, propagasi `$model`, prop umum ukuran/spasi/border/sel, grup DOM, dan `$tooltip`. Tidak ada `$field`.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

Lihat [Actions](/components/actions).

## `buttonBar`

Konstruktor: `buttonBar(options?)` dan `buttonBar.compact(options?)`.

Button bar fleksibel dengan grup leading dan tailing serta perataan otomatis. `leading` dan `tailing` menerima konten halaman atau array konten halaman.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `leading`, `tailing` | konten halaman atau array | — | Grup tombol leading dan tailing. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Arah tata letak bar. |
| `wrap` | `boolean` | `true` | Bungkus grup tombol ke beberapa baris. |
| `alignItems`, `alignContent` | nilai perataan flex | — | Perataan sumbu silang konten bar. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Jarak antar tombol. |
| `compact` | `boolean` | — | Ditulis oleh `buttonBar.compact`; merender `HxCompactButtonBar` tanpa padding internal. |

Perataan bersifat otomatis: `space-between` saat kedua grup ada, `start` untuk leading saja, dan `end` untuk tailing saja. Bar menerima `$visible`, `$change`, prop tata letak umum, grup DOM, dan `$tooltip`; tidak ada `$disabled` atau `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Lihat [ButtonBar](/components/button-bar).

## `tabs`

Konstruktor: `tabs({content, ...options})`. `content` adalah array deskriptor tab yang tidak kosong.

Setiap deskriptor tab adalah `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` dan `body` menerima konten halaman, sehingga node halaman dapat bersarang di dalam tab. `$visible`/`$disabled` per tab menerima bentuk boolean, fungsi, dan monitor. Node tabs mempropagasikan modelnya ke konten tab.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | wajib | Array tidak kosong dari `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Kontainer yang digunakan untuk body tab. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | token padding tab | — | Padding di dalam area konten tab. |
| `restoreScroll` | `boolean` | `true` | Pulihkan posisi scroll saat beralih tab. |

`tabs` juga menerima prop umum border, ukuran/spasi, dan penempatan sel, `$visible`, `$change`, `$model`, grup DOM, dan `$tooltip`; tidak ada `$disabled` atau `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

Default `contentContainerType: 'grid'` membungkus setiap body tab dalam grid 12 kolom, sehingga body grid selebar penuh memerlukan `gridColumnSpan: 12` (atau atur `contentContainerType: 'block'`).

Lihat [Tabs](/components/tabs).

## `table`

Konstruktor: `table({headers, columns, $field, ...options})`. `headers`, `columns`, dan `$field` wajib; `$model` dapat diwariskan.

Nilai model pada `$field` adalah array baris. Node halaman di konten sel menerima setiap baris sebagai `$model` mereka, sehingga sel mengikat field baris dengan `$field` relatif terhadap baris. Header, sel, opsi, dan kunci i18n menerima konten halaman.

- `headers` — array sel header; `title` menerima konten halaman, ditambah opsi header HxTable (`width`, ...).
- `columns` — array entri kolom `{content}` atau fungsi `(tableModel, rows, row, rowIndex) => column entries`. Kolom dapat berupa sel biasa, sel bersarang, atau sel grup satu baris penuh.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `headers` | sel header | wajib | Definisi baris header. |
| `columns` | entri kolom atau fungsi | wajib | Perender sel; konten halaman menerima setiap baris sebagai `$model`. |
| `$field` | string | wajib | Path model array baris. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Visibilitas garis grid. |
| `stripeRow` | `boolean` | `true` | Latar belakang baris bergantian. |
| `scrollHeight` | `number` | — | Tinggi kontainer scroll. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Pin kolom awal/akhir. |
| `rowIndex` | `boolean` | `false` | Tampilkan kolom indeks baris. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Ukuran kolom indeks baris. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | opsi baris bersarang | `32`, `false`, `true` | Tata letak baris bersarang dan perilaku hover. |
| `pagination` | konfigurasi paginasi tabel | — | Konfigurasi `HxPagination` bersarang dengan kunci konten halaman dan `$field`/`$model` miliknya sendiri. |
| `buttons` | konfigurasi tombol tabel | — | Tombol footer (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Pertahankan antrean penghapusan lintas halaman. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Tata letak tombol footer. |
| `sortColumns` | entri kolom urut | — | Mengaktifkan pengurutan; entrinya memiliki `key`, konten halaman `text`, dan `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | entri kolom filter | — | Mengaktifkan penyaringan; entrinya memiliki `key`, konten halaman `text`, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`), dan `options` halaman. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Mode pemicu pencarian fuzzy. |
| `onCriteriaChanged` | fungsi | — | Pengambilan sisi server saat kriteria urut/filter/fuzzy/paginasi berubah. |
| `renderPrepare` | fungsi | — | Persiapan baris sisi klien untuk pengurutan, penyaringan, pencarian fuzzy, dan paginasi. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Mode rendering formulir / penghilangan header. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Pengaturan lapisan popup untuk panel urut/filter. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | konten halaman | default i18n | Semua kunci teks tabel menerima konten halaman; default-nya adalah kunci `~HxCommon.Table*` / `~HxCommon.*Button`. |
| field `$check` | field with-check | — | Wrapper validasi; dikomposisikan melalui `HxWithCheckWithSupplyOn` karena tidak ada wrapper tabel bawaan. |
| field `$label` | field with-label | — | Baris label. |

Rendering sisi klien menggabungkan `renderPrepare` dengan objek `pagination` bersarang; rendering sisi server menukar baris melalui `onCriteriaChanged`. Tabel tidak memiliki `$disabled`. Lihat [Table](/components/table) untuk bentuk kriteria lengkap dan kontrak persiapan.

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

Konstruktor: `pagination({$model?, $field?, ...options})`. `$model` wajib kecuali diwariskan; `$field` opsional.

Model (atau sub-objek pada `$field`) menyimpan field `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages`, dan `totalItems`.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Nilai yang ditawarkan di select ukuran halaman. |
| `showPageSize` | `boolean` | `false` | Tampilkan pemilih ukuran halaman. |
| `read` / `write` | fungsi | — | Sesuaikan penyimpanan paginasi. |
| `onPageNumberChange` | callback async | — | Callback perubahan nomor halaman; dapat reject untuk mengembalikan nilai. |
| `onPageSizeChange` | callback async | — | Callback perubahan ukuran halaman; dapat reject untuk mengembalikan nilai. |
| `onPageChanged` | callback async | — | Callback perubahan halaman gabungan. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Posisi indikator loading. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | konten halaman | default i18n | Kunci teks total/halaman. |
| `alignContent` | nilai align-content flex | — | Tata letak konten paginasi. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Jarak antar kontrol paginasi. |

Node paginasi mendukung `$visible`, `$change`, `$model`/`$field`, prop flex/tata letak umum, grup DOM, dan `$tooltip`. Tidak mendukung `$disabled`. Lihat [Pagination](/components/pagination).

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
