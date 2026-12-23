# Konsep

DSL halaman adalah bentuk deklaratif dari komponen React HX: setiap node merender tepat satu komponen HX, sehingga pohon halaman secara logis identik dengan menulis komponen yang sama di React/JSX. Halaman ini menjelaskan konvensi yang dipakai bersama oleh setiap node.

## Halaman Adalah Pohon Data Biasa

Konstruktor mengembalikan objek biasa dengan diskriminator `$nodeType`. Anak kontainer berada di `$children`, selalu di akhir. Tidak ada konstruktor yang merender apa pun; rendering hanya terjadi di `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Diskriminator diberi awalan `$` agar tidak pernah bentrok dengan prop komponen atau atribut DOM. Prop komponen seperti `color`, `variant`, dan `$disabled` berada di tingkat atas node.

Node kontainer adalah `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog`, dan `drawer`. Node mirip kontainer lainnya (`tabs`, sel tabel) membawa konten halaman bersarang di field mereka. Slot konten menerima string, angka, elemen React, array, dan node halaman bersarang di mana pun tipe field-nya `PageContentOrReactNode`.

## Konvensi Pemanggilan Konstruktor

Setiap konstruktor menerima opsi induk lebih dulu dan anak terakhir; salah satu bagian boleh dihilangkan jika komponennya tetap masuk akal tanpa bagian itu:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Pabrik dengan argumen konten di awal mengikuti gagasan yang sama untuk label atau pesannya:

| Pemanggilan | Argumen pertama | Catatan |
| --- | --- | --- |
| `button(text, options?)` | teks atau konten label | `text` wajib. |
| `label(text?, options?)` | teks atau konten label | Hilangkan `text` saat terikat melalui `$model`/`$field`; `label(options)` juga valid. |
| `badge(text?, options?)` | teks atau konten badge | Hilangkan `text` saat terikat melalui `$model`/`$field`; `badge(options)` juga valid. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | teks atau konten label kontrol | Hilangkan teks saat kontrol tidak berlabel; `checkbox(options)` juga valid. |
| `basic(tag, options?, children?)` | tag semantik | `tag` adalah salah satu nilai `HxBasicTag` atau `fragment`. |
| `icon(name, options?)` | nama ikon preset | Menggunakan salah satu dari 62 nama ikon bawaan. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | opsi saja | Varian format mengambil pola lebih dulu: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | opsi saja | `callout.<kind>({message, ...})` menyediakan kind preset. |
| `page.flex.*` / `page.grid.*` | opsi dan/atau anak | Menandai node yang dibangun sebagai root halaman. |

## Prop dan Empat Grup

Prop komponen diratakan di tingkat atas node. Empat grup dipisah karena merupakan urusan DOM atau komposisi tingkat halaman, bukan prop komponen:

- `$attrs` — atribut DOM yang diteruskan ke elemen yang dirender.
- `$style` — CSS inline (`CSSProperties`).
- `$events` — handler event DOM dengan signature `(event, model, context)`.
- `$tooltip` — teks, konten halaman, atau `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` menerima objek atau array nama atribut:

- Bentuk objek memetakan atribut HTML ke nilai biasa. Atribut `data-*` juga menerima fungsi `(model, context) => value`, yang dihitung ulang dari model pada setiap perubahan. Untuk nilai `data-*`, `true` dirender sebagai nilai atribut kosong, `false`/`null`/`undefined` menghilangkan atribut, dan nilai lain diubah menjadi string.
- Bentuk array adalah shorthand saat setiap atribut berupa flag string kosong, misalnya `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Di dalam bentuk objek, `emptyValued` mencantumkan atribut yang ditulis sebagai string kosong, sehingga flag dan atribut bernilai dapat dicampur dalam satu objek:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Properti eksplisit lebih diutamakan daripada nama yang sama di `emptyValued`. Nama atribut yang tersedia bergantung pada elemen yang dirender; bagian `bases` pada kosakata mencantumkannya per tipe elemen.

Untuk styling kustom atau menemukan komponen, utamakan atribut `data-*` daripada `className`. Komponen juga menulis atribut `data-hx-*` miliknya sendiri secara otomatis (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, penanda wrapper, penanda state, ...). Jangan meneruskan atribut yang dihasilkan itu melalui `$attrs`.

### `$events`

Handler menerima `(event, model, context)`:

- `event` adalah event sintetis React.
- `model` adalah model reaktif yang di-resolve (eksplisit atau diwariskan; `undefined` jika tidak ada).
- `context` adalah context HX (`overlay`, `checks`, tooltip, hierarki, tema, dan bahasa).

Nama `onXxx` yang tersedia bergantung pada elemen yang dirender. Handler `onClick` pada tombol dan label dilindungi oleh penjaga repeated-event (AEMT) komponen: selama handler masih berjalan, klik kedua diabaikan; handler yang mengembalikan promise menahan penjaga sampai promise selesai.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

Bentuk objek menerima tepat `content`, `position`, `zIndex`, `showDelay`, dan `hideDelay`. `content` boleh berupa teks, node halaman, atau node React. Ikon dan elemen dasar hanya menerima grup DOM yang didukung komponennya; lihat bagian masing-masing untuk detailnya.

## Prop Hx Bersama

Setiap node hanya mencantumkan prop bersama yang benar-benar diterima komponennya. Prop tersebut tidak tersedia pada setiap node.

| Prop | Bentuk | Arti |
| --- | --- | --- |
| `$model` | `HxObject` | Model reaktif yang dibaca dan ditulis node. Kontainer mempropagasikannya (atau sub-model yang di-resolve dari `$field` miliknya sendiri) ke anak langsung. |
| `$field` | string path | Path field relatif terhadap `$model` node; mendukung `a.b`, `a.b.[0]`, `./`, `../`, dan `/abs`. Path yang di-resolve diekspos secara otomatis sebagai `data-hx-model-path`. |
| `$visible` | boolean \| `(model) => boolean` \| monitor | Apakah elemen terlihat (default `true`). Elemen tersembunyi mendapat `data-hx-visible="no"`. |
| `$disabled` | boolean \| `(model) => boolean` \| monitor | Apakah elemen nonaktif (default `false`). |
| `$readonly` | boolean \| `(model) => boolean` \| monitor | Status read-only pada input, format-input, textarea, dan pemilih datetime. |
| `$change` | `{on, handle}` \| array aturan | Listener perubahan model; kembalikan `'repaint'` (atau array yang memuatnya) untuk meminta render ulang. |
| Ukuran | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Token ukuran (`xs`, `sm`, `md`, `lg`, `xl`). |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Token padding (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margin | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Token margin (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Border | `border`, `borderRadius` | Flag border dan token radius. |
| Penempatan sel | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Penempatan sel di dalam induk flex atau grid. Dipetakan ke prop gaya `fGrow` / `gCol` milik komponen secara internal. |

Catatan penerapan:

- Komponen `HxStdProps` menambahkan `$visible` + `$change`; `HxEditProps` menambahkan `$disabled`; field read-only menambahkan `$readonly`; komponen formulir satu-field menambahkan `$model`/`$field` dengan `$field` wajib.
- `HxCommonProps` menambahkan prop ukuran, spasi, border, dan penempatan sel; node juga dapat menerima grup DOM dan `$tooltip` seperti yang dicantumkan pada kumpulan field-nya.
- `$disabled` tidak ada pada `flex`, `grid`, `panel`, `tabs`, `table`, dan `pagination`. Node overlay tidak menerima token ukuran/spasi; node tersebut mengekspos field khusus overlay.
- Elemen `basic` hanya menerima `$model` dan grup DOM; `icon` hanya menerima margin, `$style`, dan `data-hx-*` di `$attrs`.
- Propagasi `$model` melewati `flex`, `grid`, `box`, `panel`, `tabs`, dan `basic`. `$model` anak eksplisit menimpa yang diwariskan. Templat overlay menerima model yang diteruskan ke `context.overlay.show(id, model)`.

### Bentuk state reaktif

Bentuk boolean, fungsi, dan monitor bekerja sama untuk `$visible`, `$disabled`, dan `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

Bentuk fungsi dievaluasi saat mount dan saat identitas fungsi berubah, tetapi tidak dievaluasi ulang saat model berubah. Gunakan bentuk monitor untuk state yang digerakkan model. Dalam monitor, `on` adalah path atau array path relatif terhadap `$model`; `handle` mengembalikan boolean baru; `default` menyediakan nilai awal tanpa memanggil `handle`. Nilai kembalian `undefined` diperlakukan sebagai `true` untuk `$visible` dan `false` untuk `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` menerima satu aturan atau array aturan. Ini membutuhkan `$model` untuk me-resolve dan berlangganan ke path. Kembalikan `null`, `undefined`, tidak ada, atau nilai lain untuk tidak melakukan repaint.

## Pengikatan dan Pewarisan Model

Buat model dengan `ERO.reactive` dari [`@hxbl/data`](/data/overview), ikat kontainer root dengan `$model`, dan biarkan turunannya menggunakan `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Kontainer dengan `$field` me-resolve path itu sebagai sub-model sebelum meneruskannya ke anak; kontainer bersarang melanjutkan propagasinya. Node turunan karena itu dapat menghilangkan `$model` dan menggunakan `$field` relatif terhadap model yang diwariskan. Sintaks path mendukung path titik, indeks array (`items.[0].name`), titik-relatif (`./name`), relatif-parent (`../name`), dan absolut (`/customer.name`).

Saat model terikat, elemen yang dirender mendapat `data-hx-model-path` dengan path yang di-resolve, misalnya `data-hx-model-path="customer.name"`. Atribut ini dihilangkan bila tidak ada model reaktif yang terikat.

## Wrapper With-Label dan With-Check

Node formulir yang mendukung pelabelan dan validasi menerima field wrapper secara langsung tanpa memerlukan node tata letak tambahan.

### Field with-label

`$label`, `$labelTooltip`, dan `$labelBox` ada pada label dan badge serta pada field formulir yang didukung. Dengan `$label` atau `$labelTooltip`, node dirender melalui `HxWithLabel`, menambahkan baris label di atas komponen. Tanpa keduanya, komponen biasa dirender dan `$labelBox` diabaikan.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` adalah konten halaman. `icon` memilih `'required'` (default), `'info'`, `'question'`, atau konten halaman/node React kustom apa pun.

### Field with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox`, dan `$checkMsg` ada pada node formulir dengan wrapper with-check; upload mendukung `$check` dan `$checkMsg` tetapi tidak `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` adalah satu aturan:

- `on` — path yang dipantau; default-nya `$field` node. Cantumkan setiap field yang dibaca `handle`.
- `handle(event, model, context)` — kembalikan `undefined` agar lolos, string untuk pesan error, atau `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — membatasi dispatch manual `context.checks.check(...)` yang mana yang menjalankan aturan; perubahan nilai mengabaikannya.
- `alwaysKeepMessageDOM` — selalu render elemen pesan untuk mencegah pergeseran tata letak.

Jalankan beberapa pemeriksaan untuk satu field di dalam satu `handle` dan kembalikan kegagalan pertama.

## Internasionalisasi

String yang diteruskan ke komponen adalah kunci i18n bila diberi awalan `~`, misalnya `label('~Common.Save')`. Awalan `~` di-resolve melalui paket bahasa HX yang terpasang; escape tilde literal dengan `\~`. Nilai yang terikat model dapat memilih translasi dengan `valueUseI18N` pada label, badge, dan button.

## Validasi dan Rendering

`validatePage(tree)` mengumpulkan setiap masalah yang ditemukan alih-alih melempar error. `renderRoot` dan `renderPage` memvalidasi terlebih dahulu dan mengembalikan elemen error `<pre>` yang mencantumkan setiap masalah saat pohon tidak valid. Lihat [Runtime dan Validasi](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
