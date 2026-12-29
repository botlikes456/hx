# @hxbl/page

`@hxbl/page` ialah DSL halaman yang kecil dan mudah dibaca untuk sistem reka bentuk HX. Halaman ditulis sebagai pokok biasa, jadi kod di skrin mempunyai bentuk yang sama seperti halaman di skrin. Pembina mengembalikan objek biasa dan tidak pernah merender apa-apa sendiri; `renderRoot` mengesahkan pokok itu dan merendernya melalui komponen React HX yang sama yang didokumenkan di bawah [`@hxbl/components`](/components/overview).

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## Pasang

```bash
pnpm add @hxbl/page
```

`@hxbl/components` dan `@hxbl/data` ditarik masuk secara automatik sebagai kebergantungan masa jalan. Import helaian gaya komponen sekali dalam entri aplikasi anda, contohnya `import '@hxbl/components/hx-components.css';`. DSL halaman merender komponen HX tetapi tidak menggabungkan CSS mereka.

## Mula Pantas

Contoh itu membina akar lajur flex dengan baris tindakan dan merendernya dengan `renderRoot`. `renderRoot` mengesahkan pokok itu, merendernya, dan membalut hasilnya dalam `HxRoot`, jadi elemen yang dikembalikan boleh dipasang secara langsung. Gunakan `renderPage` apabila aplikasi sudah menyediakan `HxRoot`.

## Memilih Susun Atur Halaman

Akar halaman mesti memilih mod susun aturnya dahulu:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Setiap pembina mengambil pilihan induk dahulu dan anak terakhir. Mana-mana bahagian boleh ditinggalkan, jadi `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` dan `page.flex.vertical({gapY: 'md'}, [...])` semuanya sah.

`page.flex` dan `page.grid` membina nod `$hx-flex` dan `$hx-grid` yang sama seperti pembina bersarang `flex` dan `grid`; satu-satunya perbezaan ialah penanda `data-hx-page` yang mereka tambah pada nod akar. Akar halaman hanyalah nod flex atau grid paling luar — tiada jenis nod halaman berasingan.

## Pilihan, Prop dan Kumpulan

Objek pilihan meratakan prop komponen pada peringkat atas (`gapX`, `alignItems`, `$visible`, `$model`, ...). Atribut DOM, CSS, pengendali peristiwa dan tooltip ialah kumpulan berasingan:

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — atribut DOM terus, termasuk nilai `data-*` reaktif.
- `$style` — CSS sebaris.
- `$events` — pengendali `onXxx` dengan tandatangan `(event, model, context)`.
- `$tooltip` — teks, nod halaman, atau `{content, position, showDelay, hideDelay}`.

Setiap nod menerima kumpulan yang disokong oleh elemen yang dirender; lihat [Konsep](/page/concepts) untuk peraturan penuh dan prop berkongsi berawalan `$`.

## Katalog Nod

| Nod | Makna |
| --- | --- |
| `page.flex.vertical(children)` atau `(options, children)` | Halaman flex yang disusun dari atas ke bawah. |
| `page.flex.horizontal(children)` atau `(options, children)` | Halaman flex yang disusun dari kiri ke kanan. |
| `page.grid(children)` atau `(options, children)` | Halaman grid; `page.grid.c12/c15/c16` menetapkan bilangan lajur. |
| `flex` / `flex.horizontal` / `flex.vertical` | Bekas flex bersarang. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Bekas grid bersarang. |
| `box` | Bekas kumpulan bergaya dengan penyebaran model. |
| `panel` | Panel boleh lipat dengan pengepala dan badan grid. |
| `separator` | Pemisah mendatar/menegak. |
| `basic(tag, options?, children?)` | Elemen asas semantik (`div`, `section`, `h1`-`h6`, senarai, ...) atau `fragment`. |
| `icon(name, options?)` | Praset SVG ikon terbina dalam. |
| `label(text?, options?)` / `badge(text?, options?)` | Label teks dan lencana (terikat model, mampu i18n/format). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Sepanduk seruan ikon + mesej; `callout.info/success/question/warn/error` membekalkan jenis praset. |
| `optionsLabel({options, $field, ...})` | Papar teks pilihan yang dipilih. |
| `button(text, options?)` | Butang; `text` ialah rentetan, nod React atau nod halaman. |
| `actions({tailing, ...})` | Menu tindakan juntai bawah dengan sokongan popup/papan kekunci asli. |
| `buttonBar` / `buttonBar.compact` | Bar butang dengan kumpulan hadapan/ekor. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Input teks/kata laluan yang terikat pada `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Input berformat nombor, integer atau tarikh masa; corak tarikh masa memiliki `valueFormat`, `defaultValue` dan `charPlaceholderOnEmpty`. |
| `textarea(options)` | Input teks berbilang baris. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Kawalan kotak semak/radio tunggal. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Kawalan berbilang berasaskan pilihan dan juntai bawah dengan pilihan statik/segerak/tak segerak. |
| `datetime({...})` / `date({...})` / `time({...})` | Pemilih tarikh masa, tarikh dan masa dengan popup kalendar/masa; nilai lalai paparan ialah `@d/ymd :hns`, `@d/ymd` dan `@d:hns`. |
| `upload({upload, download, ...})` | Muat naik butang, seret dan lepas atau galeri. |
| `tabs({content, ...})` | Tab dengan pengepala/badan kandungan halaman. |
| `table({headers, columns, ...})` | Jadual data dengan isihan, penapisan, carian kabur, penomboran dan tindakan pengaki. |
| `pagination(options)` | Kawalan penomboran dengan pengikatan model dan panggilan balik. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Templat tindanan dengan id unik; singkatan pengendali bernama menetapkan id kepada nama kaedah, dan praset menggunakan pengendali bersarang atau `id` eksplisit pada panggilan terus. |
| `hxc(component, options?, children?)` | Pintu keluar untuk komponen React HX dengan prop berkongsi halaman. |
| `rc(type, props?, children?)` | Pintu keluar lanjutan untuk komponen/tag React standard. |

## Peta Dokumentasi

| Kawasan | Halaman | Kandungan |
| --- | --- | --- |
| Panduan | [Gambaran Keseluruhan](/page/overview) | Pasang, mula pantas, akar susun atur, katalog nod. |
| Panduan | [Konsep](/page/concepts) | Pokok data biasa, prop berkongsi, pengikatan model, pengesahan dan render. |
| Susun Atur | [Susun Atur](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, token susun atur. |
| Paparan | [Paparan](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Borang | [Input Borang](/page/form-inputs) | `input`, input format, `textarea`, `checkbox`, `radio`. |
| Borang | [Pilihan Borang dan Pemilih](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Struktur | [Tindakan dan Struktur](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Tindanan | [Tindanan](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, pengendali bernama, `context.overlay`. |
| Pembangunan | [Pintu Keluar](/page/escape-hatch) | `hxc` dan `rc`. |
| Pembangunan | [Masa Jalan dan Pengesahan](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, keputusan ralat. |
| Pembangunan | [Perbendaharaan Kata AI](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, skema, panduan dan corak. |

## Data Biasa dan Penulisan AI

Kerana pokok itu ialah data biasa, ia boleh diperiksa, diuji, disimpan, dan dijana oleh AI:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Perbendaharaan kata boleh dibaca mesin ialah aset JSON statik yang dihantar di `@hxbl/page/ai/vocabulary.json`; ia tersedia tanpa menjalankan pustaka dan tanpa bergantung pada eksport masa jalan. Lihat [Perbendaharaan Kata AI](/page/ai-vocabulary).

## Lesen

Penggunaan bukan komersial dilesenkan di bawah terma MIT. Penggunaan komersial memerlukan pendaftaran dan pensijilan percuma. Setiap projek komersial mesti didaftarkan secara berasingan. Lihat [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
