# Konsep

DSL halaman ialah bentuk deklaratif bagi komponen React HX: setiap nod merender tepat satu komponen HX, jadi pokok halaman secara logik sama dengan menulis komponen yang sama dalam React/JSX. Halaman ini menerangkan konvensyen yang dikongsi oleh setiap nod.

## Halaman Ialah Pokok Data Biasa

Pembina mengembalikan objek biasa dengan diskriminator `$nodeType`. Anak bekas tinggal dalam `$children`, sentiasa di akhir. Tiada pembina merender apa-apa; render hanya berlaku dalam `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Diskriminator berawalan `$` supaya ia tidak boleh bertembung dengan prop komponen atau atribut DOM. Prop komponen seperti `color`, `variant` dan `$disabled` terletak pada peringkat atas nod.

Nod bekas ialah `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` dan `drawer`. Nod seperti bekas lain (`tabs`, sel jadual) membawa kandungan halaman bersarang dalam medan mereka sebaliknya. Slot kandungan menerima rentetan, nombor, elemen React, tatasusunan dan nod halaman bersarang di mana sahaja jenis medannya ialah `PageContentOrReactNode`.

## Konvensyen Panggilan Pembina

Setiap pembina mengambil pilihan induk dahulu dan anak terakhir; mana-mana bahagian boleh ditinggalkan di mana komponen masuk akal tanpanya:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Kilang dengan argumen kandungan-dahulu mengikut idea yang sama untuk label atau mesej mereka:

| Panggilan | Argumen pertama | Nota |
| --- | --- | --- |
| `button(text, options?)` | teks atau kandungan label | `text` diperlukan. |
| `label(text?, options?)` | teks atau kandungan label | Tinggalkan `text` apabila terikat melalui `$model`/`$field`; `label(options)` juga sah. |
| `badge(text?, options?)` | teks atau kandungan lencana | Tinggalkan `text` apabila terikat melalui `$model`/`$field`; `badge(options)` juga sah. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | teks atau kandungan label kawalan | Tinggalkan teks apabila kawalan tidak berlabel; `checkbox(options)` juga sah. |
| `basic(tag, options?, children?)` | tag semantik | `tag` ialah salah satu nilai `HxBasicTag` atau `fragment`. |
| `icon(name, options?)` | nama ikon praset | Menggunakan salah satu daripada 62 nama ikon terbina dalam. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | pilihan sahaja | Varian format mengambil corak dahulu: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | pilihan sahaja | `callout.<kind>({message, ...})` membekalkan jenis praset. |
| `page.flex.*` / `page.grid.*` | pilihan dan/atau anak | Menandakan nod yang dibina sebagai akar halaman. |

## Prop dan Empat Kumpulan

Prop komponen diratakan pada peringkat atas nod. Empat kumpulan diasingkan kerana ia adalah kebimbangan DOM atau komposisi peringkat halaman dan bukannya prop komponen:

- `$attrs` — atribut DOM terus bagi elemen yang dirender.
- `$style` — CSS sebaris (`CSSProperties`).
- `$events` — pengendali peristiwa DOM dengan tandatangan `(event, model, context)`.
- `$tooltip` — teks, kandungan halaman, atau `{content, position, zIndex, showDelay, hideDelay}`.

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

`$attrs` menerima objek atau tatasusunan nama atribut:

- Bentuk objek memetakan atribut HTML kepada nilai biasa. Atribut `data-*` tambahan menerima fungsi `(model, context) => value`, dikira semula daripada model pada setiap perubahan. Untuk nilai `data-*`, `true` dirender sebagai nilai atribut kosong, `false`/`null`/`undefined` mengetepikan atribut, dan nilai lain dijadikan rentetan.
- Bentuk tatasusunan ialah singkatan apabila setiap atribut ialah bendera rentetan kosong, contohnya `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Dalam bentuk objek, `emptyValued` menyenaraikan atribut yang ditulis sebagai rentetan kosong, jadi bendera dan atribut bernilai boleh dicampurkan dalam satu objek:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Sifat eksplisit mengambil keutamaan ke atas nama yang sama dalam `emptyValued`. Nama atribut yang tersedia bergantung pada elemen yang dirender; bahagian `bases` perbendaharaan kata menyenaraikannya mengikut jenis elemen.

Untuk gaya tersuai atau mencari komponen, utamakan atribut `data-*` daripada `className`. Komponen juga menulis atribut `data-hx-*` mereka sendiri secara automatik (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, penanda pembalut, penanda keadaan, ...). Jangan hantar atribut yang dijana itu melalui `$attrs`.

### `$events`

Pengendali menerima `(event, model, context)`:

- `event` ialah peristiwa sintetik React.
- `model` ialah model reaktif yang diselesaikan (eksplisit atau diwarisi; `undefined` apabila tiada).
- `context` ialah konteks HX (`overlay`, `checks`, tooltip, hierarki, tema dan bahasa).

Nama `onXxx` yang tersedia bergantung pada elemen yang dirender. Pengendali `onClick` butang dan label dilindungi oleh pengawal peristiwa berulang (AEMT) komponen: semasa pengendali masih berjalan, klik kedua diabaikan; pengendali yang mengembalikan janji memegang pengawal sehingga ia selesai.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

Bentuk objek menerima tepat `content`, `position`, `zIndex`, `showDelay` dan `hideDelay`. `content` boleh berupa teks, nod halaman atau nod React. Ikon dan elemen asas hanya menerima kumpulan DOM yang disokong komponen mereka; lihat bahagian mereka untuk butiran.

## Prop Hx Berkongsi

Setiap nod menyenaraikan hanya prop berkongsi yang benar-benar diterima oleh komponennya. Ia tidak tersedia pada setiap nod.

| Prop | Bentuk | Makna |
| --- | --- | --- |
| `$model` | `HxObject` | Model reaktif yang dibaca dan ditulis oleh nod. Bekas menyebarkannya (atau sub-model yang diselesaikan daripada `$field` mereka sendiri) kepada anak langsung. |
| `$field` | rentetan laluan | Laluan medan relatif kepada `$model` nod; menyokong `a.b`, `a.b.[0]`, `./`, `../` dan `/abs`. Laluan yang diselesaikan didedahkan secara automatik sebagai `data-hx-model-path`. |
| `$visible` | boolean \| `(model) => boolean` \| pemantau | Sama ada elemen kelihatan (lalai `true`). Elemen tersembunyi mendapat `data-hx-visible="no"`. |
| `$disabled` | boolean \| `(model) => boolean` \| pemantau | Sama ada elemen dilumpuhkan (lalai `false`). |
| `$readonly` | boolean \| `(model) => boolean` \| pemantau | Keadaan hanya-baca pada input, format-input, textarea dan pemilih tarikh masa. |
| `$change` | `{on, handle}` \| tatasusunan peraturan | Pendengar perubahan model; kembalikan `'repaint'` (atau tatasusunan yang mengandunginya) untuk meminta cat semula. |
| Saiz | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Token saiz (`xs`, `sm`, `md`, `lg`, `xl`). |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Token padding (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margin | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Token margin (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Sempadan | `border`, `borderRadius` | Bendera sempadan dan token jejari. |
| Penempatan sel | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Penempatan sel dalam induk flex atau grid. Ia dipetakan kepada prop gaya `fGrow` / `gCol` komponen secara dalaman. |

Nota kebolehgunaan:

- Komponen `HxStdProps` menambah `$visible` + `$change`; `HxEditProps` menambah `$disabled`; medan hanya-baca menambah `$readonly`; komponen borang medan tunggal menambah `$model`/`$field` dengan `$field` diperlukan.
- `HxCommonProps` menambah prop saiz, jarak, sempadan dan penempatan sel; nod juga boleh menerima kumpulan DOM dan `$tooltip` seperti yang disenaraikan pada set medan mereka.
- `$disabled` tiada pada `flex`, `grid`, `panel`, `tabs`, `table` dan `pagination`. Nod tindanan tidak mengambil token saiz/jarak; ia mendedahkan medan khusus tindanan sebaliknya.
- Elemen `basic` menerima hanya `$model` dan kumpulan DOM; `icon` menerima margin, `$style` dan `$attrs` `data-hx-*` sahaja.
- Penyebaran `$model` melalui `flex`, `grid`, `box`, `panel`, `tabs` dan `basic`. `$model` anak yang eksplisit mengatasi yang diwarisi. Templat tindanan menerima model yang dihantar kepada `context.overlay.show(id, model)`.

### Bentuk keadaan reaktif

Bentuk boolean, fungsi dan pemantau berfungsi dengan cara yang sama untuk `$visible`, `$disabled` dan `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

Bentuk fungsi dinilai semasa pemasangan dan apabila identiti fungsi berubah, tetapi ia tidak dinilai semula pada perubahan model. Gunakan bentuk pemantau untuk keadaan yang dipacu model. Dalam pemantau, `on` ialah laluan atau tatasusunan laluan relatif kepada `$model`; `handle` mengembalikan boolean baharu; `default` membekalkan nilai awal tanpa memanggil `handle`. Pulangan `undefined` dianggap sebagai `true` untuk `$visible` dan `false` untuk `$disabled`/`$readonly`.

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

`$change` menerima satu peraturan atau tatasusunan peraturan. Ia memerlukan `$model` untuk menyelesaikan dan melanggan laluan. Kembalikan `null`, `undefined`, tiada atau mana-mana nilai lain untuk tiada cat semula.

## Pengikatan dan Pewarisan Model

Cipta model dengan `ERO.reactive` daripada [`@hxbl/data`](/data/overview), ikat bekas akar dengan `$model`, dan biarkan keturunan menggunakan `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Bekas dengan `$field` menyelesaikan laluan itu sebagai sub-model sebelum menghantarnya kepada anak; bekas bersarang meneruskan penyebaran. Nod keturunan boleh oleh itu mengetepikan `$model` dan menggunakan `$field` relatif kepada model yang diwarisi. Sintaks laluan menyokong laluan titik, indeks tatasusunan (`items.[0].name`), relatif titik (`./name`), relatif induk (`../name`) dan mutlak (`/customer.name`).

Apabila model terikat, elemen yang dirender mendapat `data-hx-model-path` dengan laluan yang diselesaikan, contohnya `data-hx-model-path="customer.name"`. Ia ditinggalkan apabila tiada model reaktif terikat.

## Pembalut With-Label dan With-Check

Nod borang yang menyokong pelabelan dan pengesahan menerima medan pembalut secara langsung dan bukannya memerlukan nod susun atur tambahan.

### Medan with-label

`$label`, `$labelTooltip` dan `$labelBox` wujud pada label dan lencana serta pada medan borang yang disokong. Dengan `$label` atau `$labelTooltip`, nod dirender melalui `HxWithLabel`, menambah baris label di atas komponen. Tanpa kedua-duanya, komponen biasa dirender dan `$labelBox` diabaikan.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` ialah kandungan halaman. `icon` memilih `'required'` (lalai), `'info'`, `'question'`, atau mana-mana kandungan halaman/nod React tersuai.

### Medan with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox` dan `$checkMsg` wujud pada nod borang dengan pembalut with-check; upload menyokong `$check` dan `$checkMsg` tetapi bukan `$checkBox`.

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

`$check` ialah satu peraturan:

- `on` — laluan untuk dipantau; lalai kepada `$field` nod. Senaraikan setiap medan yang dibaca oleh `handle`.
- `handle(event, model, context)` — kembalikan `undefined` untuk lulus, rentetan untuk mesej ralat, atau `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — mengehadkan penghantaran `context.checks.check(...)` manual yang menjalankan peraturan; perubahan nilai mengabaikannya.
- `alwaysKeepMessageDOM` — sentiasa render elemen mesej untuk mengelakkan anjakan susun atur.

Jalankan beberapa semakan satu medan dalam satu `handle` dan kembalikan kegagalan pertama.

## Pengantarabangsaan

Rentetan yang dihantar kepada komponen ialah kunci i18n apabila berawalan `~`, contohnya `label('~Common.Save')`. Awalan `~` diselesaikan melalui pek bahasa HX yang dipasang; lepaskan tilde literal dengan `\~`. Nilai terikat model boleh memilih untuk terjemahan dengan `valueUseI18N` pada label, lencana dan butang.

## Pengesahan dan Render

`validatePage(tree)` mengumpul setiap masalah yang ditemui dan bukannya melempar. `renderRoot` dan `renderPage` mengesahkan dahulu dan mengembalikan elemen ralat `<pre>` yang menyenaraikan setiap masalah apabila pokok tidak sah. Lihat [Masa Jalan dan Pengesahan](/page/runtime).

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
