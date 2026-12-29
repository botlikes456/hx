# WithCheck

## Penggunaan Asas

HOC pengesahan dan komponen mesej berasingan. Mengesahkan data model melalui fungsi `handle` tersuai yang dicetuskan oleh pemantauan medan reaktif.

---

## HxWithCheck (HOC)

Membalut mana-mana komponen reaktif dengan pengesahan. Secara dalaman melanggan perubahan medan melalui `ERO.on()`, memanggil fungsi `handle` apabila medan yang dipantau berubah, dan memaparkan hasilnya sebagai mesej ralat/amaran di bawah komponen yang dibalut.

Terdapat dua titik masuk:

- `HxWithCheckWithSupplyOn(C, options)` membekalkan laluan monitor semasa penciptaan melalui `options.$supplyOn` yang diperlukan.
- `HxWithCheck(C)` membekalkan `$supplyOn` bagi setiap instans melalui prop.

Apabila kedua-duanya wujud, `options.$supplyOn` semasa penciptaan diutamakan berbanding prop instans.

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

Dengan `HxWithCheck(C)`, hantar `$supplyOn` pada setiap instans sebaliknya:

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

| Prop | Jenis | Lalai | Penerangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$check` | `DynamicCheck` | — | Semakan pengesahan (satu peraturan), lihat DynamicCheck di bawah |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Memulangkan laluan medan untuk dipantau; digunakan sebagai `on` untuk semakan yang tidak menyertakan `on` sendiri. Tersedia pada `HxWithCheck`; pilihan semasa penciptaan diutamakan |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Sentiasa render elemen DOM mesej untuk mengelakkan peralihan susun atur |
| `$domCheckBox` | HTML attributes | — | Atribut tambahan pada `<div>` pembalut |
| `$domCheckMsg` | HTML attributes | — | Atribut tambahan pada `<span>` mesej |

Setiap prop komponen yang dibalut juga diterima dan dihantar kepadanya. HOC ini menyelesaikan `$visible`, `$disabled` dan `$readonly` sendiri — bentuk boolean / fungsi / monitor yang sama seperti mana-mana komponen lain (bentuk fungsi dinilai semasa mount / render semula induk dan tidak mengikut perubahan model; gunakan bentuk monitor untuk perubahan yang dipacu model) — dan menurunkan boolean yang telah diselesaikan, supaya komponen yang dibalut dan `<div>` pembalut sentiasa sependapat tentang state. Prop susun atur (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) digunakan oleh pembalut dan bukan oleh komponen yang dibalut, dan `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` yang telah diselesaikan ditulis pada `<div data-hx-with-check-box="">` pembalut susun atur bersama-sama dengannya, supaya pembalut boleh digayakan dari luar. Pembalut turut membawa `data-hx-with-check=""`, tetapi hanya apabila peraturan `$check` diisytiharkan.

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

`$check` mengambil satu peraturan. Jalankan beberapa semakan bagi medan yang sama dalam satu `handle` dan pulangkan kegagalan pertama; apabila semakan bergantung pada medan lain, senaraikan semuanya dalam `on`.

- **`on`**: Laluan medan model yang hendak dipantau. Apabila ditinggalkan, HOC menggunakan `$supplyOn` — pilihan semasa penciptaan pada `HxWithCheckWithSupplyOn` atau prop `$supplyOn` pada `HxWithCheck` (biasanya `$field` komponen yang dibalut). Jika kedua-duanya tiada, peraturan tidak dijalankan pada perubahan nilai: amaran direkodkan, dan peraturan hanya dijalankan apabila ia [dihantar secara manual](#manual-check). Hanya komponen siap bina (yang dicipta dengan `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) yang membekalkan `$field` secara automatik.
- **`handle`**: Dipanggil apabila medan yang dipantau berubah, dan apabila peraturan dihantar secara manual. Pulangkan `undefined` untuk lulus, `string` untuk mesej ralat, atau `{ level, message }` untuk mesej tahap amaran/ralat (warn=kuning, error=merah).
- **`scopes`**: Menghadkan peraturan kepada penghantaran manual yang menamakan salah satu skop ini; perubahan nilai mengabaikannya. Lihat [Semakan manual](#manual-check).

### Corak Biasa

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

Apabila `true`, elemen DOM mesej sentiasa wujud (dengan teks kosong apabila tiada ralat). Ini mengelakkan peralihan susun atur apabila mesej pengesahan muncul/hilang.

Ia hanya terpakai apabila peraturan `$check` diisytiharkan: tanpa `handle` yang bukan null, bendera ini tidak berkesan, dan tiada DOM mesej dirender langsung.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Semakan manual

Setiap komponen yang disahkan mendaftarkan peraturannya dengan provider, jadi satu panggilan menjalankan semuanya, contohnya semasa hantar. `useHxContext().checks.check(callback, options?)` menjalankan peraturan berdaftar dan mengemas kini mesejnya. Callback menerima satu objek dan dipanggil secara tak segerak: apabila peraturan memulangkan mesej, ia memanggil `callback({ hasError: true, errors })` selepas setiap peraturan dijalankan dan mesej dirender; apabila tiada peraturan memulangkan mesej, ia memanggil `callback({ hasError: false })` sebaik peraturan selesai dijalankan. `options` menerima `scopes` (bentuk sama seperti `$check.scopes`), serta `autofocus` dan `ignoreWarn`, yang nilai lalainya datang daripada `configHxWithCheckContext`.

- `hasError` ialah `true` apabila sekurang-kurangnya satu peraturan memulangkan mesej. Tahap `warn` dikira.
- `errors` menyenaraikan hasil mengikut urutan peraturan dijalankan, setiap satu `{ error, context, el }`: `HxCheckResultWithLevel`, konteks komponen yang menaikkannya, dan elemen mesejnya.
- `el` hanya membantu menatal kepada atau memfokuskan mesej. Ia ialah elemen mesej sebaik elemen itu dirender, dan ia tiada apabila peraturan tidak menderender sebarang mesej.
- `scopes` memilih peraturan untuk dijalankan. Peraturan dengan `scopes` hanya berjalan untuk penghantaran yang menamakan salah satu daripadanya. Peraturan dengan `HxAnyCheckScope` dalam `scopes`nya, atau tanpa `scopes`, berjalan pada setiap penghantaran. Penghantaran tanpa `scopes`, atau dengan `HxAnyCheckScope` dalam tatasusunannya, menjalankan setiap peraturan.

Setiap peraturan mempunyai bajet panggilan `invokeTimeout` (lalai 100 ms, minimum 100). Peraturan yang melontar secara segerak, atau tidak melaporkan balik dalam bajet, menggagalkan penghantaran secara tertutup: callback menerima `{ hasError: true, errors: [] }`. `errors` sengaja kosong dan bukan senarai separa, jadi anggap `hasError: true` tanpa ralat sebagai "peraturan tidak dapat dinilai".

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

Peraturan menerima peristiwa perubahan yang `pathToParent`nya ialah `HxManualCheckField`, kerana tiada nilai berubah.

---

## HxCheckMessage

Mesej pengesahan berdiri sendiri — berguna apabila mesej perlu muncul secara berasingan daripada input, atau untuk pengesahan merentas medan yang tidak terikat kepada satu input.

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

| Prop | Jenis | Lalai | Penerangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$check` | `DynamicCheck` | — | Semakan pengesahan (satu peraturan) |
| `$checkProps` | `P` | — | Prop yang diteruskan kepada `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Memulangkan laluan medan untuk dipantau; digunakan sebagai `on` untuk semakan yang tidak menyatakan `on` sendiri |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Sentiasa render DOM mesej |

Semasa mesej ditunjukkan, elemen membawa `data-hx-checked="warn"` atau `data-hx-checked="error"`.

---

## Komponen Disahkan Siap Bina

Setiap satu dicipta melalui `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (varian textarea dan muat naik ialah pembalut tulisan tangan). Ia menerima semua prop komponen asas serta `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| Komponen | Asas |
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

## Mencipta Komponen Disahkan Tersuai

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

Apabila `$supplyOn` dibekalkan — sama ada sebagai pilihan semasa penciptaan pada `HxWithCheckWithSupplyOn` atau sebagai prop instans pada `HxWithCheck` — mana-mana `DynamicCheck` yang meninggalkan `on` akan menggunakannya sebagai laluan monitor. Jika kedua-duanya dibekalkan, pilihan semasa penciptaan menang. Beginilah `HxWithCheckInput` berfungsi — `on` disimpulkan daripada `$field`.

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
