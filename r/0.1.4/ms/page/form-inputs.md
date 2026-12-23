# Input Borang

Nod kawalan borang mengikat terus kepada model reaktif: `$field` diperlukan dan menamakan laluan untuk dibaca/ditulis, manakala `$model` boleh ditinggalkan apabila diwarisi daripada bekas nenek moyang (`flex`, `grid`, `box`, `panel`, `tabs` atau `basic`). Kesemuanya menyokong `$visible`, `$disabled`, `$change`, medan with-label dan medan with-check yang diterangkan dalam [Konsep](/page/concepts), melainkan dinyatakan sebaliknya.

## `input`

Pembina: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` menyerahkan `type` kepada `HxInput`; `input.text` menulis `text`; `input.pwd` menulis `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` dan `input.datetime(pattern, options)` ialah kilang input format yang diterangkan di bawah; ia juga tersedia pada objek ruang nama `input` yang sama.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Model reaktif; boleh diwarisi. |
| `$field` | rentetan | diperlukan | Laluan medan untuk diikat. |
| `placeholder` | kandungan halaman | — | Pemegang tempat yang ditunjukkan semasa kosong; rentetan mengekalkan semantik i18n `~key`. |
| `prefix`, `suffix` | tatasusunan kandungan halaman | — | Kandungan yang ditunjukkan sebelum/selepas input dalam pembalut HxInputBox. |
| `selectAll` | `boolean` | `true` | Pilih semua teks semasa fokus. |
| `emitChangeOnBlur` | `boolean` | `false` | Kemas kini model hanya semasa blur atau Enter; jika tidak, gunakan `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Lengah debounce dalam milisaat sebelum komit; nilai negatif ditampan kepada `0`. |
| `toModel` | `(value, context) => any` | — | Tukar nilai paparan kepada nilai model tersimpan. |
| `fromModel` | `(value, context) => string` | — | Tukar nilai model kepada nilai paparan. |
| `$box` | objek kumpulan DOM | — | `$attrs` / `$style` / `$events` div pembalut HxInputBox. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | medan with-check | — | Pembalut with-check dan mesej pengesahan. |
| `$label`, `$labelTooltip`, `$labelBox` | medan with-label | — | Baris label di atas input. |

Render memilih komponen HX yang betul secara automatik: `HxInput` biasa, `HxWithCheckInput`, atau komposisi `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` yang sepadan.

### Label awalan dan akhiran tertanam

Untuk hiasan tertanam, balut kandungan dalam `label(...)` dan hantar cangkuk gaya pilihan masuk melalui `$attrs`:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — setiap `HxLabel` tertanam dalam awalan/akhiran.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — hanya label teks pada sisi itu (tidak pernah label ikon). Label teks bersebelahan pada sisi yang sama membuang padding pendua secara automatik.
- `data-hx-label-svg-icon` — label tertanam ikon sahaja; gabungkan dengan `data-hx-label-input-embed` sahaja.
- Jika mana-mana atribut memerlukan nilai, gunakan bentuk objek dengan `emptyValued` untuk bendera.

Atribut yang sama berfungsi pada nod `input` dan input format kerana semuanya dirender melalui `HxInputBox`. Lihat [Komponen Input](/components/input) dan [Input Format](/components/format-input).

## Input Format

Pembina:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

Corak ialah argumen pertama; `$field` diperlukan dalam `options`. Ia menerima pilihan input biasa yang sama seperti `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, medan `$check`, medan `$label`) dan menambah:

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `pattern` | rentetan corak atau corak terhurai | diperlukan | Corak `@n...`, `@i...` atau `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Format nilai model corak tarikh masa; sah hanya untuk corak tarikh masa. |
| `defaultValue` | lalai temporal | — | Bahagian lalai corak tarikh masa; sah hanya untuk corak tarikh masa. |
| `charPlaceholderOnEmpty` | `boolean` | — | Tunjukkan pemegang tempat garis bawah semasa input corak tarikh masa kosong; sah hanya untuk corak tarikh masa. |

Pengesahan juga menyemak pilihan khusus corak: `valueFormat`, `defaultValue` dan `charPlaceholderOnEmpty` ditolak pada corak nombor dan integer. Nod merender `HxFormatInput`, atau komposisi with-check / with-label mengikut keperluan.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

Untuk sintaks corak, lihat dokumentasi [Input Format](/components/format-input).

## `textarea`

Pembina: `textarea(options)`. `$field` diperlukan; `$model` boleh diwarisi.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Baris kelihatan awal. |
| `autoRows` | `boolean \| number` | — | Tingkah laku kembang automatik; nombor menetapkan had baris. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | Tingkah laku saiz semula CSS. |
| `charLimit` | `number` | — | Kiraan aksara maksimum. |
| `placeholder` | kandungan halaman | — | Teks pemegang tempat. |
| `selectAll` | `boolean` | `true` | Pilih semua teks semasa fokus. |
| `emitChangeOnBlur` | `boolean` | `false` | Komit hanya semasa blur/Enter. |
| `emitChangeDelay` | `number` | `150` | Lengah debounce dalam milisaat. |
| `$box` | objek kumpulan DOM | — | Kumpulan DOM div pembalut; dengan pengesahan, `$checkBox` digabungkan ke dalamnya. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | medan with-check | — | Pembalut dan mesej pengesahan. |
| `$label`, `$labelTooltip`, `$labelBox` | medan with-label | — | Baris label. |

Merender `HxTextarea`, `HxWithCheckTextarea`, atau komposisi with-label. Lihat [Textarea](/components/textarea).

## `checkbox`

Pembina: `checkbox(text?, options?)` atau `checkbox(options)`. `$field` diperlukan; `$model` boleh diwarisi.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `text` | kandungan halaman | — | Teks label, nod halaman atau nod React; argumen pertama pembina pilihan. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Pasangan nilai bertanda/ tidak bertanda. Elemen ketiga ialah predikat yang menentukan sama ada nilai model bertanda. |
| `enterToSwitchValue` | `boolean` | `false` | Sama ada Enter menogol nilai. |
| `spaceToSwitchValue` | `boolean` | `true` | Sama ada Space menogol nilai. |
| medan `$check` | medan with-check | — | Pembalut dan mesej pengesahan. |
| medan `$label` | medan with-label | — | Baris label. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Merender `HxCheckbox` atau `HxWithCheckCheckbox` dengan pembalutan with-label pilihan. Lihat [Kotak Semak](/components/checkbox).

## `radio`

Pembina: `radio(text?, options?)` atau `radio(options)`. `$field` diperlukan; `$model` boleh diwarisi.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `text` | kandungan halaman | — | Teks label, nod halaman atau nod React; argumen pertama pembina pilihan. |
| `values` | `HxRadioValuePair` | `[true, false]` | Pasangan nilai bertanda/tidak bertanda, dengan predikat pilihan. |
| `allowUnchecked` | `boolean` | `false` | Benarkan mengosongkan radio yang sudah dipilih. |
| `enterToSwitchValue` | `boolean` | `false` | Sama ada Enter memilih radio. |
| `spaceToSwitchValue` | `boolean` | `true` | Sama ada Space memilih radio. |
| medan `$check` | medan with-check | — | Pembalut dan mesej pengesahan. |
| medan `$label` | medan with-label | — | Baris label. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Merender `HxRadio` atau `HxWithCheckRadio` dengan pembalutan with-label pilihan. Lihat [Radio](/components/radio).

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
