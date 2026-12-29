# @hxbl/page

`@hxbl/page` adalah DSL halaman yang kecil dan mudah dibaca untuk sistem desain HX. Sebuah halaman ditulis sebagai pohon biasa, sehingga kode di layar memiliki bentuk yang sama dengan halaman di layar. Konstruktor mengembalikan objek biasa dan tidak pernah merender apa pun sendiri; `renderRoot` memvalidasi pohon dan merendernya melalui komponen React HX yang sama yang didokumentasikan di bawah [`@hxbl/components`](/components/overview).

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

## Instalasi

```bash
pnpm add @hxbl/page
```

`@hxbl/components` dan `@hxbl/data` ditarik secara otomatis sebagai dependensi runtime. Impor stylesheet komponen sekali di entri aplikasi Anda, misalnya `import '@hxbl/components/hx-components.css';`. DSL halaman merender komponen HX tetapi tidak menyertakan CSS-nya.

## Mulai Cepat

Contoh ini membangun root kolom flex dengan baris aksi dan merendernya dengan `renderRoot`. `renderRoot` memvalidasi pohon, merendernya, dan membungkus hasilnya dalam `HxRoot`, sehingga elemen yang dikembalikan dapat di-mount langsung. Gunakan `renderPage` saat aplikasi sudah menyediakan `HxRoot`.

## Memilih Tata Letak Halaman

Root halaman harus memilih mode tata letaknya terlebih dahulu:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Setiap konstruktor menerima opsi induk lebih dulu dan anak terakhir. Salah satu bagian boleh dihilangkan, sehingga `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` dan `page.flex.vertical({gapY: 'md'}, [...])` semuanya valid.

`page.flex` dan `page.grid` membangun node `$hx-flex` dan `$hx-grid` yang sama dengan konstruktor bersarang `flex` dan `grid`; satu-satunya perbedaan adalah penanda `data-hx-page` yang mereka tambahkan ke node root. Root halaman hanyalah node flex atau grid paling luar — tidak ada tipe node halaman terpisah.

## Opsi, Prop, dan Grup

Objek opsi meratakan prop komponen di tingkat atas (`gapX`, `alignItems`, `$visible`, `$model`, ...). Atribut DOM, CSS, handler event, dan tooltip dipisah ke grup tersendiri:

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

- `$attrs` — atribut DOM yang diteruskan, termasuk nilai `data-*` yang reaktif.
- `$style` — CSS inline.
- `$events` — handler `onXxx` dengan signature `(event, model, context)`.
- `$tooltip` — teks, node halaman, atau `{content, position, showDelay, hideDelay}`.

Setiap node menerima grup yang didukung elemen yang direndernya; lihat [Konsep](/page/concepts) untuk aturan lengkap dan prop bersama berawalan `$`.

## Katalog Node

| Node | Arti |
| --- | --- |
| `page.flex.vertical(children)` atau `(options, children)` | Halaman flex dengan tata letak dari atas ke bawah. |
| `page.flex.horizontal(children)` atau `(options, children)` | Halaman flex dengan tata letak dari kiri ke kanan. |
| `page.grid(children)` atau `(options, children)` | Halaman grid; `page.grid.c12/c15/c16` menetapkan jumlah kolom. |
| `flex` / `flex.horizontal` / `flex.vertical` | Kontainer flex bersarang. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Kontainer grid bersarang. |
| `box` | Kontainer pengelompokan bergaya dengan propagasi model. |
| `panel` | Panel yang dapat dilipat dengan header dan body grid. |
| `separator` | Pemisah horizontal/vertikal. |
| `basic(tag, options?, children?)` | Elemen dasar semantik (`div`, `section`, `h1`-`h6`, daftar, ...) atau `fragment`. |
| `icon(name, options?)` | Preset ikon SVG bawaan. |
| `label(text?, options?)` / `badge(text?, options?)` | Label teks dan badge (terikat model, mendukung i18n/format). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Banner callout ikon + pesan; `callout.info/success/question/warn/error` menyediakan kind preset. |
| `optionsLabel({options, $field, ...})` | Teks tampilan opsi yang dipilih. |
| `button(text, options?)` | Tombol; `text` berupa string, node React, atau node halaman. |
| `actions({tailing, ...})` | Menu aksi dropdown dengan dukungan popup/keyboard native. |
| `buttonBar` / `buttonBar.compact` | Button bar dengan grup leading/tailing. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Input teks/kata sandi yang terikat ke `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Input terformat angka, integer, atau datetime; pola datetime memiliki `valueFormat`, `defaultValue`, dan `charPlaceholderOnEmpty`. |
| `textarea(options)` | Input teks multibaris. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Kontrol checkbox/radio tunggal. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Kontrol multi berbasis opsi dan dropdown dengan opsi statis/sync/async. |
| `datetime({...})` / `date({...})` / `time({...})` | Pemilih tanggal-waktu, tanggal, dan waktu dengan popup kalender/waktu; default tampilan adalah `@d/ymd :hns`, `@d/ymd`, dan `@d:hns`. |
| `upload({upload, download, ...})` | Upload tombol, drag-and-drop, atau galeri. |
| `tabs({content, ...})` | Tab dengan header/body konten halaman. |
| `table({headers, columns, ...})` | Tabel data dengan pengurutan, penyaringan, pencarian fuzzy, paginasi, dan aksi footer. |
| `pagination(options)` | Kontrol paginasi dengan pengikatan model dan callback. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Templat overlay dengan id unik; shorthand handle bernama menetapkan id ke nama metode, dan preset menggunakan handle bersarang atau `id` eksplisit pada pemanggilan langsung. |
| `hxc(component, options?, children?)` | Escape hatch untuk komponen React HX dengan prop bersama halaman. |
| `rc(type, props?, children?)` | Escape hatch lanjutan untuk komponen/tag React standar. |

## Peta Dokumentasi

| Area | Halaman | Isi |
| --- | --- | --- |
| Panduan | [Ikhtisar](/page/overview) | Instalasi, mulai cepat, root tata letak, katalog node. |
| Panduan | [Konsep](/page/concepts) | Pohon data biasa, prop bersama, pengikatan model, validasi, dan rendering. |
| Tata Letak | [Tata Letak](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, token tata letak. |
| Tampilan | [Tampilan](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Formulir | [Input Formulir](/page/form-inputs) | `input`, input terformat, `textarea`, `checkbox`, `radio`. |
| Formulir | [Opsi Formulir dan Pemilih](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Struktur | [Aksi dan Struktur](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Overlay | [Overlay](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, handle bernama, `context.overlay`. |
| Pengembangan | [Escape Hatch](/page/escape-hatch) | `hxc` dan `rc`. |
| Pengembangan | [Runtime dan Validasi](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, hasil error. |
| Pengembangan | [Kosakata AI](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, skema, panduan, dan pola. |

## Data Biasa dan Penulisan oleh AI

Karena pohonnya berupa data biasa, pohon ini dapat diperiksa, diuji, disimpan, dan dihasilkan oleh AI:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Kosakata yang dapat dibaca mesin adalah aset JSON statis yang dikirim di `@hxbl/page/ai/vocabulary.json`; kosakata ini tersedia tanpa menjalankan pustaka dan tanpa mengandalkan ekspor runtime. Lihat [Kosakata AI](/page/ai-vocabulary).

## Lisensi

Penggunaan nonkomersial dilisensikan dengan ketentuan MIT. Penggunaan komersial memerlukan registrasi dan sertifikasi gratis. Setiap proyek komersial harus didaftarkan secara terpisah. Lihat [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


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
