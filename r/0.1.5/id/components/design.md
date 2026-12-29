# Desain Komponen

Halaman ini membahas bagaimana `@hxbl/components` **direkayasa sebagai kode** — pola berulang di balik setiap komponen — dan keunggulan yang diberikan pola tersebut. Halaman ini bukan tentang desain visual (lihat [Konsep Umum](/components/common) untuk token styling dan referensi [Data-Attributes](/components/data-attributes)). Setelah Anda melihat sembilan gagasan di bawah ini, ~35 komponen akan terasa seperti satu sistem alih-alih tumpukan widget.

---

## 1. Tipe Prop yang Dapat Dikomposisikan — satu API, di mana saja

Komponen tidak pernah mendefinisikan ulang konsep yang sama dua kali. Sekumpulan kecil antarmuka bersama dikomposisikan di `src/types/`:

- `HxStdProps` = `$visible` + prop perubahan; `HxEditProps` menambahkan `$disabled`; `HxEditSingleFieldProps` menambahkan `$model`/`$field`.
- Komponen yang hanya *mungkin* membawa model menggunakan `HxComponentMightHaveDataProps` (`$model` opsional) atau `HxComponentMightHaveDataSingleFieldProps` (`$model` + `$field` opsional) alih-alih mendeklarasikan prop secara inline; kontainer tata letak (box/flex/grid/panel/tabs), label, button, separator, actions, dan prop pass-through tooltip/toast semuanya mengomposisikan ini.
- `HxCommonProps<ExDAT, T>` membundel prop lebar/tinggi, padding/margin, border, sel flex, dan sel grid **plus** index signature pass-through `data-hx-*` bertipe. Setiap komponen mendeklarasikan atribut `data-hx-*` mana yang dimilikinya dalam union `Excluded…DataAttrNames` dan memberikannya sebagai `ExDAT`, sehingga atribut yang ditulisnya sendiri bukan bagian dari prop publiknya.
- Sizing menggunakan union token ketat (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …) yang memetakan 1:1 ke token desain. Panjang CSS mentah melalui `style`, bukan melalui prop ini.

**Keunggulan — belajar sekali, pakai di mana saja.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` memiliki makna yang sama pada setiap komponen. Tim berhenti membaca ulang tabel prop dan mulai memprediksi API. Override dan tambahan mendarat di index signature `data-hx-*` bertipe, sehingga komponen tetap terbuka untuk perluasan tanpa memperlebar permukaan prop-nya sendiri.

## 2. Styling Melalui Data Attribute — tanpa CSS-in-JS

Komponen merender DOM biasa dan menulis atribut `data-hx-*` sebagai permukaan styling/state-nya:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- **Penanda tipe** komponen (`data-hx-button`, `data-hx-label`, …) selalu ada pada elemen root — selector stabil yang menjadi kunci setiap aturan CSS.
- State (hover, active, focus, disabled, checked, …) juga berupa atribut, sehingga **CSS bereaksi terhadap state secara native** — tanpa bolak-balik kelas JavaScript atau diffing inline-style.
- Pemetaan dari prop ke atribut dipusatkan di `HxDataPropToAttrValueComputer` per komponen (lihat [Utilitas](/components/utilities)); `DOMUtils.exposePropsToDOM()` menjalankan computer tersebut, **memangkas prop yang dikonsumsinya** (`trimOffKeys`) agar tidak pernah bocor ke DOM, lalu menyebarkan sisanya. Nilai atribut dapat berupa fungsi dari `($model, context)`, dan dinormalisasi (`true` → `''`, `false`/`null` → atribut tidak ada).

**Keunggulan — styling tanpa JS.** Tidak ada runtime CSS-in-JS di bundle, tidak ada diffing style-tag pada setiap perubahan state, dan tidak ada penebakan spesifisitas di kode aplikasi: konsumen menargetkan `[data-hx-button][data-hx-color="danger"]` secara langsung. Karena state hidup di atribut, aturan CSS yang sama mencakup fokus mouse dan keyboard.

## 3. Variabel Slot + Cascade Layer — override tanpa perkelahian

Setiap elemen di pohon hx menurunkan styling-nya dari **custom property slot** (`--hx-*-this` / `--hx-*-this-default`):

- Aturan bersama di `src/styles/common/` mengonsumsi slot; modul per komponen di `src/styles/components/<name>/` menyediakan default slot.
- Untuk menimpa satu aspek komponen, Anda menetapkan **satu slot** (`--hx-button-font-family`, `--hx-bg-color-this-default`, …) alih-alih me-restyle internal.

Semua stylesheet hx diimpor ke cascade layer `hx` (`@layer hx`). CSS aplikasi tanpa layer karena itu **selalu mengalahkan aturan hx terlepas dari spesifisitas** — tanpa `!important`, tanpa senam `:where()` (lihat [Common](/components/common#cascade-layer)).

**Keunggulan — konsumen menang secara default.** Aturan tanpa layer satu baris membalik tampilan seluruh komponen. Ini juga menjaga pustaka tidak melawan host: markup Anda, tema Anda, kata akhir Anda.

## 4. Token Desain sebagai Satu-satunya Skala

Semua spasi, ukuran, warna, dan tipografi berasal dari modul token per kategori di `src/styles/variables/` (lihat [Common](/components/common#styling-convention)). Karena union prop memetakan langsung ke token, `paddingX="md"` dan `--hx-padding-x-…` adalah bahasa yang sama.

**Keunggulan — ritme yang konsisten dan sakelar untuk tema.** Mengganti kulit adalah pergantian token, bukan perang salib per komponen, dan komponen tidak pernah melenceng ke nilai piksel ad-hoc.

## 5. Pengikatan Reaktif — `$model` / `$field`

Komponen yang mendukung formulir mengikat baca/tulis melalui sistem reaktif `ERO`, dan `$model` **otomatis dipropagasikan ke anak** (`DOMUtils.interposeToChildren()`), sehingga Anda menetapkannya sekali di kontainer tingkat atas. `$visible` / `$disabled` / `$readonly` menerima boolean, fungsi yang dievaluasi saat mount / render ulang induk, atau monitor `{on, handle}` yang berjalan ulang saat path yang dipantau berubah; handler event yang diteruskan menerima `(event, model, context)`.

Jika `$field` sebuah kontainer resolves menjadi `null`/`undefined`, `resolveChildModel` menulis `{}` ke slot itu saat render agar anak menerima model yang dapat ditulis. Penulisannya senyap (`mute-all`) karena terjadi saat render.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

Render pertama mengubah `form.profile` menjadi `{}`; mengetik menulis `form.profile.name`. Tidak ada event perubahan yang dipancarkan untuk materialisasi ini. Membersihkan slot (`ERO.setValue(form, 'profile', null)`) akan mematerialisasikannya kembali pada render berikutnya.

Hanya objek yang dimaterialisasi — kunci numerik adalah string saat runtime, sehingga `[]` tidak dapat disimpulkan. `resolveChildModel` karena itu hanya untuk objek: komponen Hx saat ini hanya mempropagasikan `$model` berupa objek, sedangkan komponen daun seperti `HxMCheckbox` mengikat **nilai** array secara langsung. Kontainer dan komponen pihak ketiga tidak boleh menggunakannya untuk slot array; ia akan membuat `{}`. `HxObject` juga menolak array sebagai `$model` di level tipe.

**Keunggulan — tanpa prop drilling, tanpa plumbing derived-state.** Formulir besar mendeklarasikan `$model`-nya sekali; sub-field melakukan `$field`-nya sendiri. Visibilitas/penonaktifan yang bergantung pada data diekspresikan sebagai monitor `{on, handle}`, bukan sinkronisasi state `useEffect` ad-hoc.

## 6. Konfigurasi Global Dibaca Saat Render

Setiap grup komponen mengekspos fungsi `configHx*()`. Default hidup di level modul dan **dibaca saat render** (tidak ditangkap dalam closure), sehingga konfigurasi berlaku global dan segera; prop eksplisit selalu menang.

**Keunggulan — default tingkat pustaka, override tingkat aplikasi, tanpa rasa sakit migrasi.** Anda dapat mengirim default komponen yang sama ke setiap konsumen, dan konsumen tetap dapat menyetel satu instance tanpa menyentuh konfigurasi.

## 7. Event Bus Berlingkup Provider

Popup, select, datetime-picker, actions, dan upload berkomunikasi lintas pohon internalnya melalui instance `EventEmitter` yang berlingkup ke provider (nama kanal `EvtHx*`), alih-alih mengangkat state ke root bersama atau memaksa callback prop melalui setiap lapisan.

**Keunggulan — internal yang terdekopel, render ulang selektif.** Popup yang terbuka dapat mendorong event fokus/hover/seleksi ke anaknya tanpa me-render ulang seluruh pohon halaman; induknya tetap tenang karena tidak ada yang berubah secara global.

## 8. Reset yang Aman untuk Disematkan

Pustaka ini hanya me-reset apa yang dimilikinya: `box-sizing` dan `position: relative` hanya berlaku di dalam subtree `[data-hx-root]` / `[data-hx-portal-root]`, dan reset `html`/`body` bersifat opt-in melalui `data-hx-reset-styles` (lihat [Common](/components/common#global-reset)).

**Keunggulan — drop-in tanpa merusak halaman host.** Menyematkan komponen hx ke aplikasi yang ada tidak dapat merusak box model host, dan cascade layer menjaga gaya hx tidak mengungguli gaya aplikasi itu sendiri.

## 9. Keyboard dan Pointer Berbagi Satu State

Popup yang dapat difokuskan menggerakkan grid dengan satu sorotan: fokus nyata hidup di kontainer, sel adalah tanda visual, dan hover mouse memberi umpan ke sorotan yang sama (hover-follow). Lihat [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Keunggulan — paritas aksesibilitas hampir gratis.** Jalur keyboard dan jalur mouse tidak dapat menyimpang, karena keduanya adalah state yang sama.

---

## Trade-off

- **CSS adalah bagian dari API.** Theming dan override memerlukan penulisan CSS terhadap selector atribut; tidak ada prop `sx` yang ramah JS sebagai cadangan.
- **Atribut di DOM.** Permukaan `data-hx-*` terlihat di devtools dan menambah beberapa byte per elemen — biaya menjaga styling di CSS murni.
- **Disiplin untuk menjaga selector tetap berlingkup.** Ini hanya bekerja karena komponen menyepakati untuk menulis penanda tipe di root dan mendaftarkan atribut miliknya di daftar pengecualian; komponen yang melanggar kontrak itu akan diam-diam membocorkan keanehan styling.

Secara keseluruhan, inilah properti yang berbunga majemuk sepanjang hidup pustaka: **konsistensi sejak kontruksi, tema melalui token, override melalui CSS biasa, pengikatan melalui satu model, dan internal yang hanya me-render ulang apa yang berubah.**
