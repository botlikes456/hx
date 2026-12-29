# WithCheck

## Penggunaan Dasar

HOC validasi dan komponen pesan mandiri. Memvalidasi data model melalui fungsi `handle` kustom yang dipicu oleh pemantauan field reaktif.

---

## HxWithCheck (HOC)

Membungkus komponen reaktif mana pun dengan validasi. Secara internal berlangganan ke perubahan field melalui `ERO.on()`, memanggil fungsi `handle` saat field yang dipantau berubah, dan menampilkan hasilnya sebagai pesan error/peringatan di bawah komponen yang dibungkus.

Ada dua titik masuk:

- `HxWithCheckWithSupplyOn(C, options)` menyuplai path monitor pada waktu pembuatan melalui `options.$supplyOn` yang wajib.
- `HxWithCheck(C)` menyuplai `$supplyOn` per instance melalui prop.

Saat keduanya ada, `options.$supplyOn` waktu pembuatan lebih diutamakan daripada prop instance.

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

Dengan `HxWithCheck(C)`, berikan `$supplyOn` pada setiap instance sebagai gantinya:

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$check` | `DynamicCheck` | — | Pemeriksaan validasi (satu aturan), lihat DynamicCheck di bawah |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Mengembalikan path field yang dipantau; digunakan sebagai `on` untuk pemeriksaan yang menghilangkan `on` miliknya. Tersedia pada `HxWithCheck`; opsi waktu pembuatan lebih diutamakan |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Selalu render elemen DOM pesan untuk mencegah pergeseran tata letak |
| `$domCheckBox` | atribut HTML | — | Atribut tambahan pada `<div>` pembungkus |
| `$domCheckMsg` | atribut HTML | — | Atribut tambahan pada `<span>` pesan |

Setiap prop komponen yang dibungkus juga diterima dan diteruskan kepadanya. HOC me-resolve `$visible`, `$disabled`, dan `$readonly` sendiri — bentuk boolean / fungsi / monitor yang sama dengan komponen lain (bentuk fungsi dievaluasi saat mount / render ulang induk dan tidak mengikuti perubahan model; gunakan bentuk monitor untuk perubahan yang digerakkan model) — dan meneruskan boolean yang telah di-resolve ke bawah, sehingga komponen yang dibungkus dan `<div>` pembungkus selalu sepakat tentang state. Prop tata letak (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) dikonsumsi oleh pembungkus alih-alih komponen yang dibungkus, dan `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` yang telah di-resolve ditulis ke `<div data-hx-with-check-box="">` tata letak bersama keduanya, sehingga pembungkus dapat di-styling dari luar. Pembungkus juga membawa `data-hx-with-check=""`, tetapi hanya saat aturan `$check` dideklarasikan.

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check` menerima satu aturan. Jalankan beberapa pemeriksaan untuk field yang sama di dalam satu `handle` dan kembalikan kegagalan pertama; saat pemeriksaan bergantung pada field lain, cantumkan semuanya di `on`.

- **`on`**: Path field model mana yang dipantau. Saat dihilangkan, HOC menggunakan `$supplyOn` — opsi waktu pembuatan pada `HxWithCheckWithSupplyOn` atau prop `$supplyOn` pada `HxWithCheck` (biasanya `$field` komponen yang dibungkus). Tanpa keduanya, aturan tidak berjalan saat nilai berubah: peringatan dicatat, dan aturan hanya berjalan saat [dikirim secara manual](#manual-check). Hanya komponen siap pakai (dibuat dengan `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) yang menyuplai `$field` secara otomatis.
- **`handle`**: Dipanggil saat field yang dipantau berubah, dan saat aturan dikirim secara manual. Kembalikan `undefined` untuk lolos, `string` untuk pesan error, atau `{ level, message }` untuk pesan tingkat warn/error (warn=kuning, error=merah).
- **`scopes`**: Membatasi aturan ke dispatch manual yang menamai salah satu scope ini; perubahan nilai mengabaikannya. Lihat [Pemeriksaan manual](#manual-check).

### Pola Umum

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

Saat `true`, elemen DOM pesan selalu ada (dengan teks kosong saat tidak ada error). Ini mencegah pergeseran tata letak saat pesan validasi muncul/hilang.

Ini hanya berlaku saat aturan `$check` dideklarasikan: tanpa `handle` non-null, flag tidak berpengaruh, dan tidak ada DOM pesan yang dirender sama sekali.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Pemeriksaan manual

Setiap komponen tervalidasi mendaftarkan aturannya ke provider, sehingga satu panggilan menjalankan semuanya, misalnya saat submit. `useHxContext().checks.check(callback, options?)` menjalankan aturan terdaftar dan memperbarui pesannya. Callback menerima satu objek dan dipanggil secara async: saat aturan mengembalikan pesan, ia memanggil `callback({ hasError: true, errors })` setelah setiap aturan berjalan dan pesannya dirender; saat tidak ada aturan yang mengembalikan pesan, ia memanggil `callback({ hasError: false })` setelah aturan berjalan. `options` menerima `scopes` (bentuk sama dengan `$check.scopes`), plus `autofocus` dan `ignoreWarn`, yang default-nya berasal dari `configHxWithCheckContext`.

- `hasError` bernilai `true` saat setidaknya satu aturan mengembalikan pesan. Tingkat `warn` ikut dihitung.
- `errors` mencantumkan hasil dalam urutan aturan berjalan, masing-masing `{ error, context, el }`: `HxCheckResultWithLevel`, context komponen yang memunculkannya, dan elemen pesannya.
- `el` hanya membantu scroll ke atau memfokuskan pesan. Ini adalah elemen pesan setelah elemen itu dirender, dan tidak ada saat aturan tidak merender pesan.
- `scopes` memilih aturan yang dijalankan. Aturan dengan `scopes` hanya berjalan untuk dispatch yang menamai salah satunya. Aturan dengan `HxAnyCheckScope` di `scopes`-nya, atau tanpa `scopes`, berjalan pada setiap dispatch. Dispatch tanpa `scopes`, atau dengan `HxAnyCheckScope` di array-nya, menjalankan setiap aturan.

Setiap aturan memiliki anggaran pemanggilan `invokeTimeout` (default 100 ms, minimum 100). Aturan yang melempar error secara sinkron, atau tidak melapor kembali dalam anggaran, menggagalkan dispatch secara tertutup: callback mendapat `{ hasError: true, errors: [] }`. `errors` sengaja kosong alih-alih daftar parsial, jadi perlakukan `hasError: true` tanpa error sebagai "aturan tidak dapat dievaluasi".

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

Aturan menerima event perubahan yang `pathToParent`-nya adalah `HxManualCheckField`, karena tidak ada nilai yang berubah.

---

## HxCheckMessage

Pesan validasi mandiri — berguna saat pesan harus muncul terpisah dari input, atau untuk validasi lintas field yang tidak terikat ke satu input.

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$check` | `DynamicCheck` | — | Pemeriksaan validasi (satu aturan) |
| `$checkProps` | `P` | — | Prop yang diteruskan ke `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Mengembalikan path field yang dipantau; digunakan sebagai `on` untuk pemeriksaan yang tidak menentukan `on` sendiri |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Selalu render DOM pesan |

Selama pesan ditampilkan, elemen membawa `data-hx-checked="warn"` atau `data-hx-checked="error"`.

---

## Komponen Tervalidasi Siap Pakai

Masing-masing dibuat melalui `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (varian textarea dan upload adalah pembungkus tulisan tangan). Semuanya menerima semua prop komponen dasar plus `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| Komponen | Dasar |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## Membuat Komponen Tervalidasi Kustom

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

Saat `$supplyOn` diberikan — baik sebagai opsi waktu pembuatan pada `HxWithCheckWithSupplyOn` maupun sebagai prop instance pada `HxWithCheck` — setiap `DynamicCheck` yang menghilangkan `on` akan menggunakannya sebagai path monitor. Jika keduanya diberikan, opsi waktu pembuatan menang. Begitulah `HxWithCheckInput` bekerja — `on` disimpulkan dari `$field`.

## Konfigurasi Global

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```
