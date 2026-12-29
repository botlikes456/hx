# Pilihan Borang dan Pemilih

Halaman ini merangkumi kawalan berasaskan pilihan, pemilih tarikh/masa dan muat naik. Seperti input borang, ia mengikat kepada model reaktif melalui `$field` (dengan `$model` boleh diwarisi), menyokong medan with-check dan with-label yang dinyatakan di bawah, dan menerima kumpulan DOM serta `$tooltip` di mana komponennya membenarkannya.

## Sumber Pilihan Berkongsi

`mCheckbox`, `mRadio`, `select`, `mSelect` dan `optionsLabel` berkongsi satu model pilihan.

Pilihan ialah `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` dan `selectedLabel` menerima kandungan halaman (rentetan, nod halaman, nod React).

`options` diperlukan dan menerima:

- tatasusunan statik pilihan; atau
- fungsi penyedia segerak/tak segerak `(model, context) => options | Promise<options>`.

Penyedia menerima model dan konteks HX, jadi ia boleh membaca model yang terikat. Gunakan `optionsDependsOn` (laluan atau tatasusunan laluan) untuk memuat semula pilihan dinamik apabila laluan model berubah. `onOptionsChange` mengawal apa yang berlaku apabila pilihan berubah: `'none'`, `'clear'` (lalai) atau fungsi pemetaan `(options) => option | undefined`.

Medan teks memuat/kosong menerima kandungan halaman dan lalai kepada kunci i18n HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) dan `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Pembina: `mCheckbox(options)`. `options` dan `$field` diperlukan.

Kumpulan kotak semak berbilang pilihan. Nilai model terikat ialah tatasusunan nilai yang dipilih.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `options` | sumber pilihan | diperlukan | Tatasusunan statik atau fungsi penyedia. |
| `$field` | rentetan | diperlukan | Laluan model yang terikat pada tatasusunan yang dipilih. |
| `optionsDependsOn` | string \| string[] | — | Laluan yang memuat semula pilihan dinamik. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Tingkah laku apabila pilihan berubah. |
| `toModel` / `fromModel` | fungsi | — | Ubah antara tatasusunan nilai kawalan dan nilai model tersimpan. |
| `maxChecked` | `number` | — | Bilangan maksimum pilihan yang boleh ditanda. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Arah susun atur kumpulan. |
| `lanes` | `number` | — | Bilangan lorong dalam susun atur. |
| `gapX`, `gapY` | `HxGap` | — | Jurang antara pilihan. |
| `enterToSwitchValue` | `boolean` | — | Sama ada Enter menogol pilihan. |
| `spaceToSwitchValue` | `boolean` | — | Sama ada Space menogol pilihan. |
| `optionsOnLoadKey`, `noOptionsKey` | kandungan halaman | lalai i18n | Teks memuat/kosong. |
| medan `$check` | medan with-check | — | Pembalut dan mesej pengesahan. |
| medan `$label` | medan with-label | — | Baris label. |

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

Pembina: `mRadio(options)`. `options` dan `$field` diperlukan.

Kumpulan radio berbilang pilihan. Nilai model terikat ialah nilai pilihan yang dipilih.

Ia menerima medan sumber pilihan yang sama seperti `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` lalai `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, medan `$check` dan medan `$label`). `mRadio` tidak menerima `toModel`/`fromModel` atau `maxChecked`.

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

Pembina: `select(options)`. `options` dan `$field` diperlukan.

Juntai bawah pilih tunggal dengan pilihan statik, segerak atau tak segerak, penapisan, isihan, kedudukan popup, sokongan papan kekunci dan pembalut pengesahan/label pilihan.

Pilihan biasa: `options`, `optionsDependsOn`, `onOptionsChange` (lalai `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (lalai `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (lalai `true`), `filterWhenOptionExceed` (lalai `8`), `minPopupWidth`, `maxPopupHeight` (lalai `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (lalai `true`), `enterToOpenPopup` (lalai `false`), `spaceToOpenPopup` (lalai `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), medan `$check` dan medan `$label`.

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

Pembina: `mSelect(options)`. `options` dan `$field` diperlukan.

Juntai bawah pilih berbilang. Nilai model ialah tatasusunan (atau diubah dengan `toModel`/`fromModel`). Ia berkongsi pilihan `select` dan menambah:

- `compact` — paparan padat nilai yang dipilih.
- `toModel` / `fromModel` — ubah antara tatasusunan nilai dan nilai model tersimpan.
- `selectedLabel` — perender label terpilih tersuai.
- `clearable` lalai kepada `true` (manakala `select` lalai kepada `false`).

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

## Pemilih Tarikh dan Masa

Pembina: `datetime(options)`, `date(options)`, `time(options)`. `$field` diperlukan; `$model` boleh diwarisi.

Ketiga-tiganya merender `HxDateTimePicker` (atau komposisi with-check / with-label) dengan input berformat dan popup kalendar/masa. Format paparan mereka lalai mengikut jenis:

| Nod | Lalai `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Jika `displayFormat`/`availableParts` tidak meliputi tarikh penuh atau jujukan masa yang sah, pemilih merendahkan kepada `HxFormatInput`. Format nilai model mengikut lalai akar tarikh masa/tarikh/masa yang dikonfigurasi melainkan `valueFormat` ditetapkan.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `displayFormat` | rentetan atau fungsi format | lalai jenis | Corak paparan Hx (`@d...`), rentetan format dayjs, atau fungsi yang mengembalikan ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Bahagian tarikh/masa tersedia apabila `displayFormat` ialah rentetan atau fungsi format. |
| `defaultValue` | bahagian lalai | — | Digunakan apabila nilai model hilang dan untuk melengkapkan nilai separa. |
| `valueFormat` | `HxDateTimeRelatedFormat` | lalai dikonfigurasi | Format nilai model. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Hari pertama minggu. |
| `weekendDays` | senarai hari hujung minggu | `'default'` | Hari yang diserlahkan sebagai hujung minggu. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Lokal kalendar; `'gregory'` memaksa kalendar Gregorian. |
| `enterToOpenPopup` | `boolean` | `false` | Sama ada Enter membuka popup. |
| `spaceToOpenPopup` | `boolean` | `true` | Sama ada Space membuka popup. |
| `popupPosition` | `'top' \| 'bottom'` | — | Penempatan popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Penjajaran popup. |
| `clearable` | `boolean` | `false` | Sama ada nilai boleh dikosongkan. |
| `placeholder` | `boolean` | `true` | Tunjukkan teks pemegang tempat semasa kosong. |
| `placeholderKey` | kandungan halaman | `~HxCommon.DtpPlaceholder` | Kandungan pemegang tempat. |
| `calendarIcon` | kandungan halaman | — | Ikon kalendar tersuai. |
| `zIndex`, `gapToEdge` | `number` | — | Lapisan popup dan jurang tepi. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | kandungan halaman | lalai i18n | Kandungan butang tindakan popup. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Sama ada perubahan nilai disegerakkan ke model serta-merta atau semasa pengesahan. |
| medan `$check` | medan with-check | — | Pembalut dan mesej pengesahan. |
| medan `$label` | medan with-label | — | Baris label. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Lihat [DateTimePicker](/components/date-time-picker).

## `upload`

Pembina: `upload(options)`. `upload`, `download` dan `$field` diperlukan.

Model menyimpan tatasusunan nilai `HxUploadFile`. `read`/`write` mengubah penyimpanan model; `upload`/`download`/`preview`/`thumbnail` melaksanakan IO.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `upload` | fungsi | diperlukan | Muat naik fail dan kembalikan entri fail muat naik. |
| `download` | fungsi | diperlukan | Muat turun fail tersimpan. |
| `$field` | rentetan | diperlukan | Laluan model yang terikat pada tatasusunan fail. |
| `color` | `HxUploadColor` | `'primary'` | Skema warna. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Persembahan butang, seret dan lepas atau galeri. |
| `maxFileCount` | `number` | — | Bilangan maksimum fail. |
| `maxFileSize` | `number` | — | Saiz fail maksimum. |
| `accept` | `string \| string[]` | — | Jenis MIME/sambungan yang diterima. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Petunjuk tangkapan asli. |
| `read` / `write` | fungsi | — | Ubah penyimpanan model. |
| `preview` / `thumbnail` | fungsi | — | Penyedia pratonton / lakaran kecil fail. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | kandungan halaman | lalai i18n | Teks butang/kawasan muat naik. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | medan with-check | — | Pengesahan; upload menyokong `$check` dan `$checkMsg` tetapi **bukan** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | medan with-label | — | Baris label. |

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
