# Paparan

Nod paparan merender kandungan hanya-baca: teks, tag status, sepanduk seruan dan teks paparan pilihan. Ia menyokong pengikatan `$model`/`$field` berkongsi, keadaan reaktif dan kumpulan DOM di mana komponen asas membenarkannya.

## `label`

Pembina: `label(text?, options?)` atau `label(options)`. Teks boleh ditinggalkan apabila label terikat pada model melalui `$model`/`$field`.

`label` merender `HxLabel`: teks statik, nilai model, atau nod halaman/nod React bersarang.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `text` | kandungan halaman | — | Teks, nod halaman atau nod React; rentetan bermula dengan `~` ialah kunci i18n. |
| `color` | `HxColor` | — | Token warna teks (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Render latar belakang legap menggunakan `color`. |
| `clickable` | `boolean` | — | Dayakan gaya boleh klik. |
| `hoverable` | `boolean` | — | Dayakan gaya hover. |
| `hovered` | `boolean` | — | Paksa keadaan hover bebas daripada penuding. |
| `active` | `boolean` | — | Tandakan label aktif. |
| `indent` | `boolean` | — | Inden kandungan sebaris pada kedua-dua belah. |
| `valueUseI18N` | `boolean` | `false` | Jalankan terjemahan i18n pada nilai yang terikat melalui `$model`/`$field`. |
| `format` | `HxFormats` | — | Format nilai terikat (`df`, `nf0`, `nf2`, ...); mengatasi terjemahan i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | medan with-label | — | Render label melalui `HxWithLabel` apabila `$label` atau `$labelTooltip` ditetapkan. |

Label terikat model menerima `$model`/`$field`; `$disabled`, `$visible` dan `$change` disokong. Cangkuk gaya senario seperti `data-hx-label-single-line-ellipsis` ialah atribut `data-hx-*` yang dipilih masuk melalui `$attrs`. Lihat [Komponen Label](/components/label) untuk butiran komponen asas.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Pembina: `badge(text?, options?)` atau `badge(options)`. Teks boleh ditinggalkan apabila terikat melalui `$model`/`$field`.

Lencana yang dibina atas `HxLabel` untuk tag status, kiraan dan anotasi.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `text` | kandungan halaman | — | Teks lencana, nod halaman atau nod React. Apabila `$model` dan `$field` ditetapkan, teks lencana datang daripada nilai model sebaliknya. |
| `color` | `HxColor` | `'primary'` | Tema warna lencana. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Gaya visual. |
| `size` | `'sm' \| 'std'` | `'sm'` | Saiz lencana. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Jejari sudut, termasuk jejari pil. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding mendatar, termasuk `text-indent` untuk penjajaran dengan inden label. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Bendera gaya interaktif. |
| `indent` | `boolean` | — | Inden kandungan sebaris pada kedua-dua belah. |
| `valueUseI18N` | `boolean` | `false` | Terjemah nilai model yang terikat melalui `$model`/`$field`. |
| `format` | `HxFormats` | — | Format nilai terikat; mengatasi terjemahan i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | medan with-label | — | Balut melalui `HxWithLabel`. |

Lencana menyokong `$disabled`, `$visible` dan `$change`. Lihat [Komponen Lencana](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Pembina: `callout({kind, message, ...options})` dan kilang praset `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Sepanduk dengan ikon dan mesej. Bentuk asas memerlukan `kind`, yang boleh berupa nilai praset `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) atau nod halaman ikon tersuai/nod React. Kilang praset mengisi jenis dan hanya memerlukan `message`.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| kandungan halaman | — | Diperlukan pada kilang asas. Jenis praset atau nod ikon tersuai. |
| `message` | kandungan halaman | — | Diperlukan. Kandungan yang ditunjukkan di sebelah ikon. |
| `justifyContent`, `alignItems`, `alignContent` | nilai align flex | — | Penjajaran flex bekas seruan. |
| `gapX`, `gapY` | `HxGap` | — | Jurang dalam seruan. |

Ia juga menerima prop biasa `HxFlex` standard (saiz, padding, margin, sempadan, penempatan sel), `$model`, kumpulan DOM dan `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Lihat [Komponen Seruan](/components/callout).

## `optionsLabel`

Pembina: `optionsLabel({options, $field, ...options})`. `options` dan `$field` diperlukan; `$model` boleh diwarisi.

Merender teks paparan pilihan yang dipilih dalam model (atau senarai pilihan yang dipilih). Ia menerima sumber pilihan berkongsi yang diterangkan dalam [Pilihan Borang dan Pemilih](/page/form-options):

- `options` — tatasusunan statik `{value, label, selectedLabel?, $visible?, $disabled?}`, atau fungsi segerak/tak segerak `(model, context) => options`.
- `optionsDependsOn` — laluan yang perubahannya memuat semula pilihan dinamik.
- `onOptionsChange` — `'none'` atau `'clear'` atau fungsi pemetaan.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — kandungan halaman untuk keadaan memuat, kosong dan tidak dijumpai (lalai ialah kunci i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` dan `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — pembalut with-label.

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

Lihat [Komponen Label Pilihan](/components/options-label).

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
