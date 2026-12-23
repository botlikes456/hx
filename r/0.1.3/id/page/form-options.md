# Opsi Formulir dan Pemilih

Halaman ini membahas kontrol berbasis opsi, pemilih tanggal/waktu, dan upload. Seperti input formulir, kontrol ini mengikat ke model reaktif melalui `$field` (dengan `$model` dapat diwariskan), mendukung field with-check dan with-label yang disebutkan di bawah, serta menerima grup DOM dan `$tooltip` di tempat komponennya mengizinkan.

## Sumber Opsi Bersama

`mCheckbox`, `mRadio`, `select`, `mSelect`, dan `optionsLabel` berbagi satu model opsi.

Sebuah opsi adalah `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` dan `selectedLabel` menerima konten halaman (string, node halaman, node React).

`options` wajib dan menerima:

- array statis opsi; atau
- fungsi penyedia sync/async `(model, context) => options | Promise<options>`.

Penyedia menerima model dan context HX, sehingga dapat membaca model yang terikat. Gunakan `optionsDependsOn` (sebuah path atau array path) untuk memuat ulang opsi dinamis saat path model berubah. `onOptionsChange` mengontrol apa yang terjadi saat opsi berubah: `'none'`, `'clear'` (default), atau fungsi pemetaan `(options) => option | undefined`.

Field teks loading/kosong menerima konten halaman dan default-nya adalah kunci i18n HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) dan `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Konstruktor: `mCheckbox(options)`. `options` dan `$field` wajib.

Grup checkbox multi-opsi. Nilai model yang terikat adalah array nilai yang dipilih.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `options` | sumber opsi | wajib | Array statis atau fungsi penyedia. |
| `$field` | string | wajib | Path model yang terikat ke array terpilih. |
| `optionsDependsOn` | string \| string[] | — | Path yang memuat ulang opsi dinamis. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Perilaku saat opsi berubah. |
| `toModel` / `fromModel` | fungsi | — | Transformasi antara array nilai kontrol dan nilai model yang disimpan. |
| `maxChecked` | `number` | — | Jumlah maksimum opsi yang dapat dicentang. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Arah tata letak grup. |
| `lanes` | `number` | — | Jumlah lajur dalam tata letak. |
| `gapX`, `gapY` | `HxGap` | — | Jarak antar opsi. |
| `enterToSwitchValue` | `boolean` | — | Apakah Enter mengubah opsi. |
| `spaceToSwitchValue` | `boolean` | — | Apakah Spasi mengubah opsi. |
| `optionsOnLoadKey`, `noOptionsKey` | konten halaman | default i18n | Teks loading/kosong. |
| field `$check` | field with-check | — | Wrapper validasi dan pesan. |
| field `$label` | field with-label | — | Baris label. |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

Lihat [MCheckbox](/components/mcheckbox).

## `mRadio`

Konstruktor: `mRadio(options)`. `options` dan `$field` wajib.

Grup radio multi-opsi. Nilai model yang terikat adalah nilai opsi yang dipilih.

Menerima field sumber opsi yang sama dengan `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` default `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, field `$check`, dan field `$label`). `mRadio` tidak menerima `toModel`/`fromModel` atau `maxChecked`.

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

Lihat [MRadio](/components/mradio).

## `select`

Konstruktor: `select(options)`. `options` dan `$field` wajib.

Dropdown pilihan tunggal dengan opsi statis, sync, atau async, penyaringan, pengurutan, penempatan popup, dukungan keyboard, dan wrapper validasi/label opsional.

Opsi umum: `options`, `optionsDependsOn`, `onOptionsChange` (default `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (default `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (default `true`), `filterWhenOptionExceed` (default `8`), `minPopupWidth`, `maxPopupHeight` (default `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (default `true`), `enterToOpenPopup` (default `false`), `spaceToOpenPopup` (default `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), field `$check`, dan field `$label`.

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

Lihat [Select](/components/select).

## `mSelect`

Konstruktor: `mSelect(options)`. `options` dan `$field` wajib.

Dropdown multi-pilih. Nilai model adalah array (atau ditransformasi dengan `toModel`/`fromModel`). Ini berbagi opsi `select` dan menambahkan:

- `compact` — tampilan ringkas nilai terpilih.
- `toModel` / `fromModel` — transformasi antara array nilai dan nilai model yang disimpan.
- `selectedLabel` — perender label terpilih kustom.
- `clearable` default-nya `true` (sedangkan `select` default-nya `false`).

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

Lihat [MSelect](/components/mselect).

## Pemilih Tanggal dan Waktu

Konstruktor: `datetime(options)`, `date(options)`, `time(options)`. `$field` wajib; `$model` dapat diwariskan.

Ketiganya merender `HxDateTimePicker` (atau komposisi with-check / with-label) dengan input terformat dan popup kalender/waktu. Format tampilan default-nya bergantung pada jenis:

| Node | Default `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Jika `displayFormat`/`availableParts` tidak mencakup tanggal lengkap atau urutan waktu yang valid, pemilih turun ke `HxFormatInput`. Format nilai model mengikuti default root datetime/date/time yang dikonfigurasi kecuali `valueFormat` ditetapkan.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `displayFormat` | string format atau fungsi | default jenis | Pola tampilan Hx (`@d...`), string format dayjs, atau fungsi yang mengembalikan ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Bagian tanggal/waktu yang tersedia saat `displayFormat` berupa string format atau fungsi. |
| `defaultValue` | bagian default | — | Digunakan saat nilai model hilang dan untuk melengkapi nilai parsial. |
| `valueFormat` | `HxDateTimeRelatedFormat` | default terkonfigurasi | Format nilai model. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Hari pertama dalam seminggu. |
| `weekendDays` | daftar hari akhir pekan | `'default'` | Hari yang disorot sebagai akhir pekan. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Lokal kalender; `'gregory'` memaksa kalender Gregorian. |
| `enterToOpenPopup` | `boolean` | `false` | Apakah Enter membuka popup. |
| `spaceToOpenPopup` | `boolean` | `true` | Apakah Spasi membuka popup. |
| `popupPosition` | `'top' \| 'bottom'` | — | Penempatan popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Perataan popup. |
| `clearable` | `boolean` | `false` | Apakah nilai dapat dihapus. |
| `placeholder` | `boolean` | `true` | Tampilkan teks placeholder saat kosong. |
| `placeholderKey` | konten halaman | `~HxCommon.DtpPlaceholder` | Konten placeholder. |
| `calendarIcon` | konten halaman | — | Ikon kalender kustom. |
| `zIndex`, `gapToEdge` | `number` | — | Lapisan popup dan jarak tepi. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | konten halaman | default i18n | Konten tombol aksi popup. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Apakah perubahan nilai disinkronkan ke model secara langsung atau saat konfirmasi. |
| field `$check` | field with-check | — | Wrapper validasi dan pesan. |
| field `$label` | field with-label | — | Baris label. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Lihat [DateTimePicker](/components/date-time-picker).

## `upload`

Konstruktor: `upload(options)`. `upload`, `download`, dan `$field` wajib.

Model menyimpan array nilai `HxUploadFile`. `read`/`write` mentransformasi penyimpanan model; `upload`/`download`/`preview`/`thumbnail` mengimplementasikan IO.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `upload` | fungsi | wajib | Upload file dan kembalikan entri upload-file. |
| `download` | fungsi | wajib | Unduh file yang tersimpan. |
| `$field` | string | wajib | Path model yang terikat ke array file. |
| `color` | `HxUploadColor` | `'primary'` | Skema warna. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Presentasi tombol, drag-and-drop, atau galeri. |
| `maxFileCount` | `number` | — | Jumlah file maksimum. |
| `maxFileSize` | `number` | — | Ukuran file maksimum. |
| `accept` | `string \| string[]` | — | Tipe MIME/ekstensi yang diterima. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Petunjuk capture native. |
| `read` / `write` | fungsi | — | Transformasi penyimpanan model. |
| `preview` / `thumbnail` | fungsi | — | Penyedia pratinjau / thumbnail file. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | konten halaman | default i18n | Teks tombol/area upload. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | field with-check | — | Validasi; upload mendukung `$check` dan `$checkMsg` tetapi **tidak** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | field with-label | — | Baris label. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

Lihat [Upload](/components/upload).

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
