# Input Formulir

Node kontrol formulir mengikat langsung ke model reaktif: `$field` wajib dan menamai path untuk dibaca/ditulis, sedangkan `$model` boleh dihilangkan bila diwariskan dari kontainer leluhur (`flex`, `grid`, `box`, `panel`, `tabs`, atau `basic`). Semuanya mendukung `$visible`, `$disabled`, `$change`, field with-label, dan field with-check yang dijelaskan di [Konsep](/page/concepts), kecuali disebutkan lain.

## `input`

Konstruktor: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` menyerahkan `type` kepada `HxInput`; `input.text` menulis `text`; `input.pwd` menulis `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)`, dan `input.datetime(pattern, options)` adalah pabrik format-input yang dijelaskan di bawah; semuanya juga tersedia pada objek namespace `input` yang sama.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Model reaktif; dapat diwariskan. |
| `$field` | string | wajib | Path field yang diikat. |
| `placeholder` | konten halaman | — | Placeholder yang ditampilkan saat kosong; string mempertahankan semantik i18n `~key`. |
| `prefix`, `suffix` | array konten halaman | — | Konten yang ditampilkan sebelum/sesudah input di dalam wrapper HxInputBox. |
| `selectAll` | `boolean` | `true` | Pilih semua teks saat fokus. |
| `emitChangeOnBlur` | `boolean` | `false` | Perbarui model hanya saat blur atau Enter; jika tidak, terapkan `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Jeda debounce dalam milidetik sebelum menyimpan; nilai negatif dijepit ke `0`. |
| `toModel` | `(value, context) => any` | — | Konversi nilai tampilan ke nilai model yang disimpan. |
| `fromModel` | `(value, context) => string` | — | Konversi nilai model ke nilai tampilan. |
| `$box` | objek grup DOM | — | `$attrs` / `$style` / `$events` milik div wrapper HxInputBox. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | field with-check | — | Wrapper with-check dan pesan validasi. |
| `$label`, `$labelTooltip`, `$labelBox` | field with-label | — | Baris label di atas input. |

Rendering memilih komponen HX yang tepat secara otomatis: `HxInput` biasa, `HxWithCheckInput`, atau komposisi `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` yang sesuai.

### Label prefix dan suffix tertanam

Untuk hiasan tertanam, bungkus konten dalam `label(...)` dan berikan hook gaya opsional melalui `$attrs`:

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

- `data-hx-label-input-embed` — setiap `HxLabel` tertanam di dalam prefix/suffix.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — hanya label teks di sisi tersebut (tidak pernah label ikon). Label teks yang berdekatan di sisi yang sama otomatis menghilangkan padding duplikat.
- `data-hx-label-svg-icon` — label tertanam khusus ikon; gabungkan hanya dengan `data-hx-label-input-embed`.
- Jika ada atribut yang membutuhkan nilai, gunakan bentuk objek dengan `emptyValued` untuk flag-nya.

Atribut yang sama bekerja pada node `input` dan format-input karena semuanya dirender melalui `HxInputBox`. Lihat [Komponen Input](/components/input) dan [Format Input](/components/format-input).

## Format Input

Konstruktor:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

Pola adalah argumen pertama; `$field` wajib di `options`. Konstruktor ini menerima opsi input umum yang sama dengan `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, field `$check`, field `$label`) dan menambahkan:

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `pattern` | string pola atau pola terurai | wajib | Pola `@n...`, `@i...`, atau `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Format nilai model pola datetime; hanya valid untuk pola datetime. |
| `defaultValue` | bagian temporal default | — | Bagian default pola datetime; hanya valid untuk pola datetime. |
| `charPlaceholderOnEmpty` | `boolean` | — | Tampilkan placeholder garis bawah saat input pola datetime kosong; hanya valid untuk pola datetime. |

Validasi juga memeriksa opsi khusus pola: `valueFormat`, `defaultValue`, dan `charPlaceholderOnEmpty` ditolak pada pola number dan integer. Node merender `HxFormatInput`, atau komposisi with-check / with-label sesuai kebutuhan.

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

Untuk sintaks pola, lihat dokumentasi [Format Input](/components/format-input).

## `textarea`

Konstruktor: `textarea(options)`. `$field` wajib; `$model` dapat diwariskan.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Baris yang terlihat awal. |
| `autoRows` | `boolean \| number` | — | Perilaku tumbuh otomatis; angka menetapkan batas baris. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | Perilaku resize CSS. |
| `charLimit` | `number` | — | Jumlah karakter maksimum. |
| `placeholder` | konten halaman | — | Teks placeholder. |
| `selectAll` | `boolean` | `true` | Pilih semua teks saat fokus. |
| `emitChangeOnBlur` | `boolean` | `false` | Simpan hanya saat blur/Enter. |
| `emitChangeDelay` | `number` | `150` | Jeda debounce dalam milidetik. |
| `$box` | objek grup DOM | — | Grup DOM div wrapper; dengan validasi, `$checkBox` digabungkan ke dalamnya. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | field with-check | — | Wrapper validasi dan pesan. |
| `$label`, `$labelTooltip`, `$labelBox` | field with-label | — | Baris label. |

Merender `HxTextarea`, `HxWithCheckTextarea`, atau komposisi with-label. Lihat [Textarea](/components/textarea).

## `checkbox`

Konstruktor: `checkbox(text?, options?)` atau `checkbox(options)`. `$field` wajib; `$model` dapat diwariskan.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `text` | konten halaman | — | Teks label, node halaman, atau node React; argumen pertama konstruktor opsional. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Pasangan nilai checked/unchecked. Elemen ketiga adalah predikat yang menentukan apakah nilai model dianggap checked. |
| `enterToSwitchValue` | `boolean` | `false` | Apakah Enter mengubah nilai. |
| `spaceToSwitchValue` | `boolean` | `true` | Apakah Spasi mengubah nilai. |
| field `$check` | field with-check | — | Wrapper validasi dan pesan. |
| field `$label` | field with-label | — | Baris label. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Merender `HxCheckbox` atau `HxWithCheckCheckbox` dengan pembungkusan with-label opsional. Lihat [Checkbox](/components/checkbox).

## `radio`

Konstruktor: `radio(text?, options?)` atau `radio(options)`. `$field` wajib; `$model` dapat diwariskan.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `text` | konten halaman | — | Teks label, node halaman, atau node React; argumen pertama konstruktor opsional. |
| `values` | `HxRadioValuePair` | `[true, false]` | Pasangan nilai checked/unchecked, opsional dengan predikat. |
| `allowUnchecked` | `boolean` | `false` | Izinkan menghapus pilihan radio yang sudah dipilih. |
| `enterToSwitchValue` | `boolean` | `false` | Apakah Enter memilih radio. |
| `spaceToSwitchValue` | `boolean` | `true` | Apakah Spasi memilih radio. |
| field `$check` | field with-check | — | Wrapper validasi dan pesan. |
| field `$label` | field with-label | — | Baris label. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Merender `HxRadio` atau `HxWithCheckRadio` dengan pembungkusan with-label opsional. Lihat [Radio](/components/radio).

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
