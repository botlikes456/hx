# Runtime dan Validasi

Konstruktor hanya membangun data biasa. Runtime memvalidasi pohon dan merendernya menjadi elemen React HX. Titik masuk publiknya diekspor dari root paket bersama tipe node dan kelas `HxPageRuntime`.

## Rendering

### `renderRoot(node, initializer?)`

Memvalidasi pohon, merendernya, dan membungkus hasilnya dalam `HxRoot`, sehingga elemen yang dikembalikan dapat di-mount langsung tanpa setup provider tambahan. Node root harus berupa node `$hx-flex` atau `$hx-grid` (gunakan `page.flex` atau `page.grid` untuk menandainya sebagai root halaman).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Memvalidasi pohon dan merendernya tanpa membungkus dalam `HxRoot`. Gunakan saat aplikasi sudah menyediakan `HxRoot` (misalnya di dalam app shell atau demo dokumentasi). Baik `renderRoot` maupun `renderPage` menerima [`PageInitOptions`](#page-initialization) opsional. Saat pohon tidak valid, keduanya mengembalikan elemen `<pre>` alih-alih melempar error; teks elemen mencantumkan setiap masalah validasi sebagai baris bernomor `Path=..., Message=...`:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Rendering menelusuri pohon secara rekursif: node halaman mengirim ke perender terdaftar untuk `$nodeType`-nya, array dan slot konten dirender secara rekursif, dan node React diteruskan tanpa perubahan.

### Inisialisasi Halaman

`renderRoot(node, initializer?)` dan `renderPage(node, initializer?)` menerima objek `PageInitOptions` untuk setup async tingkat halaman:

| Opsi | Tipe | Perilaku |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Opsional. Me-resolve otorisasi saat ini, yang diteruskan ke pengambilan model. |
| `params` | `() => PageParameters` | Opsional. Membaca parameter halaman secara sinkron, yang diteruskan ke pengambilan model. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Opsional. Mengambil model halaman; hasilnya dipasang sebagai `$model` root sebelum rendering. |
| `ReadyPage` | `FC<ReadyPageProps>` | Opsional. Merender `{page}` saat inisialisasi masih tertunda. |
| `ErrorPage` | `FC<ErrorPageProps>` | Opsional. Merender `{page, error, reload}` saat `authorize`, `params`, atau `model` melempar error; memanggil `reload()` mereset dan mencoba ulang inisialisasi. |
| `Page` | `FC<PageProps>` | Pembungkus lanjutan opsional yang menggantikan `PageWithHxRoot` (untuk `renderRoot`) atau `PageWithoutHxRoot` (untuk `renderPage`) default; menerima `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

Inisialisasi berjalan saat halaman di-mount dan direset/dijalankan ulang setiap kali prop `page` berubah. `authorize`, `params`, dan `model` berjalan dalam urutan tersebut; kegagalan menetapkan state error dan merender `ErrorPage` alih-alih halaman. Validasi berjalan sebelum inisialisasi, sehingga halaman yang turunannya mengikat `$field` sebaiknya membawa placeholder `$model` root (seperti di atas) atau menonaktifkan validasi.

## Validasi

### `validatePage(tree)`

Memvalidasi pohon apa pun yang dihasilkan konstruktor atau ditulis sebagai data biasa dan mengumpulkan setiap masalah alih-alih melempar error. Collector yang dikembalikan memiliki `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

Node tanpa `$nodeType` melaporkan path node itu sendiri:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

Bentuk hasilnya adalah:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Path mengidentifikasi node dan field yang gagal: path root adalah `$nodeType` root; anak dialamatkan sebagai `parent[index] > $hx-child`; field bersarang menggunakan `parent.field` atau `parent > $tooltip > $hx-child`.

Pemeriksaan validasi:

- Bentuk node dan keberadaan serta registrasi `$nodeType`; tipe node yang tidak dikenal melaporkan `Unknown node type "..."`.
- Field wajib, tipe field, nilai enum, nilai literal, dan nilai konten (string tidak kosong, node halaman, node React, array).
- State reaktif, aturan perubahan, aturan validasi, kunci/posisi/jeda tooltip, grup DOM (`$attrs`/`$style`/`$events`), dan field with-label/with-check.
- Pengikatan model: `$model` wajib kecuali kontainer leluhur menyediakannya melalui propagasi model; `$field` wajib pada node formulir satu-field.
- Id templat overlay: id harus unik di seluruh pohon halaman (kecuali objek node yang sama dirujuk dua kali, yang tetap ditolak sebagai duplikat), mengabaikan data model dan elemen React selama penelusuran.

### Sakelar Konfigurasi

Validasi dan pesan konsol panduan AI `[hx-page]` aktif secara default di luar produksi dan nonaktif di produksi (`NODE_ENV=production` atau `import.meta.env.PROD` / `MODE=production`). Di produksi, `validatePage(tree).result()` mengembalikan `{valid: true, errors: []}` tanpa menelusuri pohon, dan `renderPage` / `renderRoot` merender secara langsung.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

Pesan panduan dicatat pada setiap validasi atau render terlepas dari apakah validasi berhasil atau gagal, secara independen dari sakelar validasi.

## Ekspor dan Tipe

Root paket (`@hxbl/page`) mengekspor:

- Konstruktor: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Konstanta: `ICON_NAMES`.
- Runtime: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Tipe: tipe node dan opsi seperti `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`, serta tipe node/opsi khusus komponen.

`HxPageRuntime` adalah kelas di balik helper runtime yang diekspor. Kelas ini menyimpan registry node (`register(type, render, validate)`), metode `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, helper pabrik node (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`), dan helper bersama (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Halaman standar tidak perlu memanggilnya secara langsung; kelas ini publik untuk integrasi lanjutan dan pekerjaan node kustom.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
