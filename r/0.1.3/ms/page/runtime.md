# Masa Jalan dan Pengesahan

Pembina hanya membina data biasa. Masa jalan mengesahkan pokok itu dan merendernya menjadi elemen React HX. Titik masuk awam dieksport daripada akar pakej bersama jenis nod dan kelas `HxPageRuntime`.

## Render

### `renderRoot(node, initializer?)`

Mengesahkan pokok itu, merendernya, dan membalut hasilnya dalam `HxRoot`, jadi elemen yang dikembalikan boleh dipasang terus tanpa persediaan penyedia tambahan. Nod akar mesti nod `$hx-flex` atau `$hx-grid` (gunakan `page.flex` atau `page.grid` untuk menandakannya sebagai akar halaman).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Mengesahkan pokok itu dan merendernya tanpa membalut dalam `HxRoot`. Gunakannya apabila aplikasi sudah menyediakan `HxRoot` (contohnya dalam rangka aplikasi atau demo dokumen). Kedua-dua `renderRoot` dan `renderPage` menerima [`PageInitOptions`](#page-initialization) pilihan. Apabila pokok tidak sah, ia mengembalikan elemen `<pre>` dan bukannya melempar; teks elemen menyenaraikan setiap masalah pengesahan sebagai baris `Path=..., Message=...` bernombor:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Render menelusuri pokok secara rekursif: nod halaman menghantar kepada perender berdaftar bagi `$nodeType` mereka, tatasusunan dan slot kandungan dirender secara rekursif, dan nod React lulus tanpa perubahan.

### Permulaan Halaman

`renderRoot(node, initializer?)` dan `renderPage(node, initializer?)` menerima objek `PageInitOptions` untuk persediaan tak segerak peringkat halaman:

| Pilihan | Jenis | Tingkah Laku |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Pilihan. Menyelesaikan kebenaran semasa, dihantar ke ambilan model. |
| `params` | `() => PageParameters` | Pilihan. Membaca parameter halaman secara segerak, dihantar ke ambilan model. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Pilihan. Mengambil model halaman; hasilnya dilampirkan sebagai `$model` akar sebelum render. |
| `ReadyPage` | `FC<ReadyPageProps>` | Pilihan. Merender `{page}` semasa permulaan belum selesai. |
| `ErrorPage` | `FC<ErrorPageProps>` | Pilihan. Merender `{page, error, reload}` apabila `authorize`, `params` atau `model` melempar; memanggil `reload()` menetapkan semula dan mencuba semula permulaan. |
| `Page` | `FC<PageProps>` | Pembalut lanjutan pilihan yang menggantikan lalai `PageWithHxRoot` (untuk `renderRoot`) atau `PageWithoutHxRoot` (untuk `renderPage`); menerima `{page, options}`. |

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

Permulaan berjalan apabila halaman dipasang dan menetapkan semula/berjalan semula setiap kali prop `page` berubah. `authorize`, `params` dan `model` berjalan dalam susunan itu; kegagalan menetapkan keadaan ralat dan merender `ErrorPage` dan bukannya halaman. Pengesahan berjalan sebelum permulaan, jadi halaman yang keturunannya mengikat `$field` perlu membawa `$model` akar pemegang tempat (seperti di atas) atau melumpuhkan pengesahan.

## Pengesahan

### `validatePage(tree)`

Mengesahkan mana-mana pokok yang dihasilkan oleh pembina atau ditulis sebagai data biasa dan mengumpul setiap masalah dan bukannya melempar. Pengumpul yang dikembalikan mempunyai `result()`:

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

Nod tanpa `$nodeType` melaporkan laluan nod itu sendiri:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

Bentuk hasil ialah:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Laluan mengenal pasti nod dan medan yang gagal: laluan akar ialah `$nodeType` akar; anak ditujukan sebagai `parent[index] > $hx-child`; medan bersarang menggunakan `parent.field` atau `parent > $tooltip > $hx-child`.

Semakan pengesahan:

- Bentuk nod dan kehadiran serta pendaftaran `$nodeType`; jenis nod tidak diketahui melaporkan `Unknown node type "..."`.
- Medan yang diperlukan, jenis medan, nilai enum, nilai literal dan nilai kandungan (rentetan tidak kosong, nod halaman, nod React, tatasusunan).
- Keadaan reaktif, peraturan perubahan, peraturan pengesahan, kunci/kedudukan/lengah tooltip, kumpulan DOM (`$attrs`/`$style`/`$events`) dan medan with-label/with-check.
- Pengikatan model: `$model` diperlukan melainkan bekas nenek moyang menyediakannya melalui penyebaran model; `$field` diperlukan pada nod borang medan tunggal.
- Id templat tindanan: id mesti unik di seluruh pokok halaman (melainkan objek nod yang sama dirujuk dua kali, yang masih ditolak sebagai pendua), mengabaikan data model dan elemen React semasa penjelajahan.

### Suis Konfigurasi

Pengesahan dan mesej konsol panduan AI `[hx-page]` didayakan secara lalai di luar pengeluaran dan dilumpuhkan dalam pengeluaran (`NODE_ENV=production` atau `import.meta.env.PROD` / `MODE=production`). Dalam pengeluaran, `validatePage(tree).result()` mengembalikan `{valid: true, errors: []}` tanpa menjelajah pokok, dan `renderPage` / `renderRoot` merender terus.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

Mesej panduan dicatat pada setiap pengesahan atau render tanpa mengira sama ada pengesahan berjaya atau gagal, secara bebas daripada suis pengesahan.

## Eksport dan Jenis

Akar pakej (`@hxbl/page`) mengeksport:

- Pembina: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Pemalar: `ICON_NAMES`.
- Masa jalan: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Jenis: jenis nod dan pilihan seperti `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`, dan jenis nod/pilihan khusus komponen.

`HxPageRuntime` ialah kelas di belakang pembantu masa jalan yang dieksport. Ia memegang pendaftaran nod (`register(type, render, validate)`), kaedah `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, pembantu kilang nod (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) dan pembantu berkongsi (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Halaman standard tidak perlu memanggilnya secara langsung; ia awam untuk integrasi lanjutan dan kerja nod tersuai.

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
