# Tampilan

Node tampilan merender konten read-only: teks, tag status, banner callout, dan teks tampilan opsi. Node ini mendukung pengikatan `$model`/`$field` bersama, state reaktif, dan grup DOM di tempat komponen yang mendasarinya mengizinkannya.

## `label`

Konstruktor: `label(text?, options?)` atau `label(options)`. Teks boleh dihilangkan saat label terikat ke model melalui `$model`/`$field`.

`label` merender `HxLabel`: teks statis, nilai model, atau node halaman/node React bersarang.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `text` | konten halaman | — | Teks, node halaman, atau node React; string yang diawali `~` adalah kunci i18n. |
| `color` | `HxColor` | — | Token warna teks (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Render latar belakang opaque menggunakan `color`. |
| `clickable` | `boolean` | — | Aktifkan styling yang dapat diklik. |
| `hoverable` | `boolean` | — | Aktifkan styling hover. |
| `hovered` | `boolean` | — | Paksa state hover terlepas dari pointer. |
| `active` | `boolean` | — | Tandai label aktif. |
| `indent` | `boolean` | — | Beri indentasi pada konten inline di kedua sisi. |
| `valueUseI18N` | `boolean` | `false` | Jalankan translasi i18n pada nilai yang terikat melalui `$model`/`$field`. |
| `format` | `HxFormats` | — | Format nilai yang terikat (`df`, `nf0`, `nf2`, ...); menimpa translasi i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | field with-label | — | Render label melalui `HxWithLabel` saat `$label` atau `$labelTooltip` ditetapkan. |

Label yang terikat model menerima `$model`/`$field`; `$disabled`, `$visible`, dan `$change` didukung. Hook gaya skenario seperti `data-hx-label-single-line-ellipsis` adalah atribut `data-hx-*` opsional yang diteruskan melalui `$attrs`. Lihat [Komponen Label](/components/label) untuk detail komponen yang mendasarinya.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Konstruktor: `badge(text?, options?)` atau `badge(options)`. Teks boleh dihilangkan saat terikat melalui `$model`/`$field`.

Badge yang dibangun di atas `HxLabel` untuk tag status, jumlah, dan anotasi.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `text` | konten halaman | — | Teks badge, node halaman, atau node React. Saat `$model` dan `$field` ditetapkan, teks badge berasal dari nilai model sebagai gantinya. |
| `color` | `HxColor` | `'primary'` | Tema warna badge. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Gaya visual. |
| `size` | `'sm' \| 'std'` | `'sm'` | Ukuran badge. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Radius sudut, termasuk radius pil. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding horizontal, termasuk `text-indent` untuk menyelaraskan dengan indentasi label. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Flag styling interaktif. |
| `indent` | `boolean` | — | Beri indentasi pada konten inline di kedua sisi. |
| `valueUseI18N` | `boolean` | `false` | Terjemahkan nilai model yang terikat melalui `$model`/`$field`. |
| `format` | `HxFormats` | — | Format nilai yang terikat; menimpa translasi i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | field with-label | — | Bungkus melalui `HxWithLabel`. |

Badge mendukung `$disabled`, `$visible`, dan `$change`. Lihat [Komponen Badge](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Konstruktor: `callout({kind, message, ...options})` dan pabrik preset `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Banner dengan ikon dan pesan. Bentuk dasar mewajibkan `kind`, yang dapat berupa nilai preset `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) atau node halaman/node React ikon kustom. Pabrik preset mengisi kind dan hanya mewajibkan `message`.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| konten halaman | — | Wajib pada pabrik dasar. Kind preset atau node ikon kustom. |
| `message` | konten halaman | — | Wajib. Konten yang ditampilkan di sebelah ikon. |
| `justifyContent`, `alignItems`, `alignContent` | nilai perataan flex | — | Perataan flex kontainer callout. |
| `gapX`, `gapY` | `HxGap` | — | Jarak di dalam callout. |

Callout juga menerima prop umum `HxFlex` standar (ukuran, padding, margin, border, penempatan sel), `$model`, grup DOM, dan `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Lihat [Komponen Callout](/components/callout).

## `optionsLabel`

Konstruktor: `optionsLabel({options, $field, ...options})`. `options` dan `$field` wajib; `$model` dapat diwariskan.

Merender teks tampilan opsi yang dipilih di model (atau daftar opsi yang dipilih). Node ini menerima sumber opsi bersama yang dijelaskan di [Opsi Formulir dan Pemilih](/page/form-options):

- `options` — array statis `{value, label, selectedLabel?, $visible?, $disabled?}`, atau fungsi sync/async `(model, context) => options`.
- `optionsDependsOn` — path yang perubahannya memuat ulang opsi dinamis.
- `onOptionsChange` — `'none'` atau `'clear'` atau fungsi pemetaan.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — konten halaman untuk state loading, kosong, dan tidak ditemukan (default-nya adalah kunci i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions`, dan `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — wrapper with-label.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

Lihat [Komponen Options Label](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
