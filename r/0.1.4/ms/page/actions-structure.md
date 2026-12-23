# Tindakan dan Struktur

Halaman ini mendokumenkan kawalan tindakan dan nod struktur yang menyusun data: butang, menu juntai bawah, bar butang, tab, jadual dan penomboran.

## `button`

Pembina: `button(text, options?)`. `text` diperlukan dan boleh berupa rentetan, nod halaman atau nod React.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Skema warna. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Gaya visual. |
| `uppercase` | `boolean` | `true` | Transformasi teks huruf besar. Diabaikan apabila `$field` ditetapkan melainkan `valueUseI18N` ditetapkan. |
| `valueUseI18N` | `boolean` | `false` | Terjemah teks terikat model apabila `$field` ditetapkan. |
| `$model`, `$field` | pengikatan model | — | Apabila `$field` ditetapkan, teks butang dibaca daripada medan model dan `text` diabaikan. |

Butang menyokong `$visible`, `$disabled`, `$change`, prop saiz/jarak/sempadan/sel biasa, kumpulan DOM dan `$tooltip`. Klik diletakkan dalam `$events.onClick`; pengendali menerima `(event, model, context)` dan dilindungi oleh pengawal peristiwa berulang (AEMT) komponen.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Lihat [Butang](/components/button).

## `actions`

Pembina: `actions({tailing, leading?, ...options})`. `tailing` diperlukan.

Menu tindakan juntai bawah dengan pencetus boleh konfigurasi dan butang tindakan berkumpulan dalam popup.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `tailing` | kandungan halaman / kumpulan tindakan | diperlukan | Tindakan popup: butang, kumpulan atau kumpulan bersarang; tatasusunan bersarang membentuk kumpulan yang dipisahkan oleh pemisah. |
| `leading` | kandungan halaman / kumpulan tindakan | pencetus menu ikon sahaja | Kandungan pencetus: rentetan, nod halaman/nod React (`HxLabel`/`HxButton`) atau kumpulan tindakan. |
| `color` | `HxColor` | `'primary'` | Skema warna pencetus. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Varian pencetus; `link` tidak disokong. |
| `popupPosition` | `'top' \| 'bottom'` | — | Penempatan popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Penjajaran popup relatif kepada pencetus. |
| `zIndex`, `gapToEdge` | `number` | — | Lapisan popup dan jurang tepi viewport. |
| `justifyContent`, `alignItems`, `alignContent` | nilai penjajaran flex | — | Penjajaran bekas flex actions. |
| `gapX`, `gapY` | `HxGap` | — | Jurang bekas flex actions. |

`actions` menyokong `$visible`, `$change`, `$disabled`, penyebaran `$model`, prop saiz/jarak/sempadan/sel biasa, kumpulan DOM dan `$tooltip`. Ia tiada `$field`.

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

Pembina: `buttonBar(options?)` dan `buttonBar.compact(options?)`.

Bar butang fleksibel dengan kumpulan hadapan dan ekor serta penjajaran automatik. `leading` dan `tailing` menerima kandungan halaman atau tatasusunan kandungan halaman.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `leading`, `tailing` | kandungan halaman atau tatasusunan | — | Kumpulan butang hadapan dan ekor. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Arah susun atur bar. |
| `wrap` | `boolean` | `true` | Balut kumpulan butang ke berbilang baris. |
| `alignItems`, `alignContent` | nilai penjajaran flex | — | Penjajaran paksi silang kandungan bar. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Jurang antara butang. |
| `compact` | `boolean` | — | Ditulis oleh `buttonBar.compact`; merender `HxCompactButtonBar` dengan padding dalaman sifar. |

Justifikasi adalah automatik: `space-between` apabila kedua-dua kumpulan wujud, `start` untuk hadapan sahaja dan `end` untuk ekor sahaja. Bar menerima `$visible`, `$change`, prop susun atur biasa, kumpulan DOM dan `$tooltip`; ia tiada `$disabled` atau `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Lihat [ButtonBar](/components/button-bar).

## `tabs`

Pembina: `tabs({content, ...options})`. `content` ialah tatasusunan tidak kosong bagi penerang tab.

Setiap penerang tab ialah `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` dan `body` menerima kandungan halaman, jadi nod halaman boleh bersarang dalam tab. `$visible`/`$disabled` setiap tab menerima bentuk boolean, fungsi dan pemantau. Nod tabs menyebarkan modelnya kepada kandungan tab.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | diperlukan | Tatasusunan tidak kosong `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Bekas yang digunakan untuk badan tab. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | token padding tab | — | Padding dalam kawasan kandungan tab. |
| `restoreScroll` | `boolean` | `true` | Pulihkan kedudukan tatal semasa menukar tab. |

`tabs` juga menerima prop sempadan, saiz/jarak dan penempatan sel biasa, `$visible`, `$change`, `$model`, kumpulan DOM dan `$tooltip`; ia tiada `$disabled` atau `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

Lalai `contentContainerType: 'grid'` membalut setiap badan tab dalam grid 12 lajur, jadi grid badan selebar penuh memerlukan `gridColumnSpan: 12` (atau tetapkan `contentContainerType: 'block'`).

Lihat [Tabs](/components/tabs).

## `table`

Pembina: `table({headers, columns, $field, ...options})`. `headers`, `columns` dan `$field` diperlukan; `$model` boleh diwarisi.

Nilai model pada `$field` ialah tatasusunan baris. Nod halaman dalam kandungan sel menerima setiap baris sebagai `$model` mereka, jadi sel mengikat medan baris dengan `$field` relatif kepada baris. Pengepala, sel, pilihan dan kunci i18n menerima kandungan halaman.

- `headers` — tatasusunan sel pengepala; `title` menerima kandungan halaman, campur pilihan pengepala HxTable (`width`, ...).
- `columns` — tatasusunan entri lajur `{content}` atau fungsi `(tableModel, rows, row, rowIndex) => column entries`. Lajur boleh berupa sel biasa, sel bersarang atau sel baris penuh kumpulan.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `headers` | sel pengepala | diperlukan | Takrif baris pengepala. |
| `columns` | entri lajur atau fungsi | diperlukan | Perender sel; kandungan halaman menerima setiap baris sebagai `$model`. |
| `$field` | rentetan | diperlukan | Laluan model tatasusunan baris. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Keterlihatan garisan grid. |
| `stripeRow` | `boolean` | `true` | Latar belakang baris berselang-seli. |
| `scrollHeight` | `number` | — | Tinggi bekas tatal. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Sematkan lajur hadapan/ekor. |
| `rowIndex` | `boolean` | `false` | Tunjukkan lajur indeks baris. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Saiz lajur indeks baris. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | pilihan baris bersarang | `32`, `false`, `true` | Susun atur dan tingkah laku hover baris bersarang. |
| `pagination` | konfigurasi penomboran jadual | — | Konfigurasi `HxPagination` bersarang dengan kunci kandungan halaman dan `$field`/`$model` sendiri. |
| `buttons` | konfigurasi butang jadual | — | Butang pengaki (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Kekalkan baris gilir pembuangan merentas halaman. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Susun atur butang pengaki. |
| `sortColumns` | entri lajur isihan | — | Dayakan isihan; entri mempunyai `key`, `text` kandungan halaman dan `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | entri lajur penapis | — | Dayakan penapisan; entri mempunyai `key`, `text` kandungan halaman, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) dan `options` halaman. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Mod cetusan carian kabur. |
| `onCriteriaChanged` | fungsi | — | Ambil sisi pelayan apabila kriteria isihan/penapis/kabur/penomboran berubah. |
| `renderPrepare` | fungsi | — | Penyediaan baris sisi klien untuk isihan, penapisan, carian kabur dan penomboran. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Mod render borang / peninggalan pengepala. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Tetapan lapisan popup untuk panel isihan/penapis. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | kandungan halaman | lalai i18n | Semua kunci teks jadual menerima kandungan halaman; lalai ialah kunci `~HxCommon.Table*` / `~HxCommon.*Button`. |
| medan `$check` | medan with-check | — | Pembalut pengesahan; disusun melalui `HxWithCheckWithSupplyOn` kerana tiada pembalut jadual siap sedia. |
| medan `$label` | medan with-label | — | Baris label. |

Render sisi klien menggabungkan `renderPrepare` dengan objek `pagination` bersarang; render sisi pelayan menukar baris melalui `onCriteriaChanged`. Jadual tiada `$disabled`. Lihat [Jadual](/components/table) untuk bentuk kriteria penuh dan kontrak penyediaan.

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

Pembina: `pagination({$model?, $field?, ...options})`. `$model` diperlukan melainkan diwarisi; `$field` adalah pilihan.

Model (atau sub-objek pada `$field`) memegang medan `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages` dan `totalItems`.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Nilai yang ditawarkan dalam pilih saiz halaman. |
| `showPageSize` | `boolean` | `false` | Tunjukkan pemilih saiz halaman. |
| `read` / `write` | fungsi | — | Sesuaikan penyimpanan penomboran. |
| `onPageNumberChange` | panggilan balik tak segerak | — | Panggilan balik perubahan nombor halaman; boleh menolak untuk bergulung balik. |
| `onPageSizeChange` | panggilan balik tak segerak | — | Panggilan balik perubahan saiz halaman; boleh menolak untuk bergulung balik. |
| `onPageChanged` | panggilan balik tak segerak | — | Panggilan balik perubahan halaman gabungan. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Kedudukan penunjuk memuat. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | kandungan halaman | lalai i18n | Kunci teks jumlah/halaman. |
| `alignContent` | nilai align-content flex | — | Susun atur kandungan penomboran. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Jurang antara kawalan penomboran. |

Nod penomboran menyokong `$visible`, `$change`, `$model`/`$field`, prop flex/susun atur biasa, kumpulan DOM dan `$tooltip`. Ia tidak menyokong `$disabled`. Lihat [Pagination](/components/pagination).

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
