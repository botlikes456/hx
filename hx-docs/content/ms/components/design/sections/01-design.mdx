# Reka Bentuk Komponen

Halaman ini membincangkan bagaimana `@hxbl/components` **direka sebagai kod** — corak berulang di sebalik setiap komponen — dan kelebihan yang dibawa oleh corak tersebut. Ia bukan tentang reka bentuk visual (lihat [Konsep Umum](/components/common) untuk token penggayaan dan rujukan [Data-Attributes](/components/data-attributes)). Sebaik sahaja anda melihat sembilan idea di bawah, ~35 komponen terasa seperti satu sistem dan bukannya longgokan widget.

---

## 1. Jenis Prop Boleh Dikompos — satu API, di mana-mana

Komponen tidak menakrifkan semula konsep yang sama dua kali. Set kecil antara muka dikongsi dikompos dalam `src/types/`:

- `HxStdProps` = `$visible` + prop perubahan; `HxEditProps` menambah `$disabled`; `HxEditSingleFieldProps` menambah `$model`/`$field`.
- Komponen yang hanya *mungkin* membawa model menggunakan `HxComponentMightHaveDataProps` (`$model` pilihan) atau `HxComponentMightHaveDataSingleFieldProps` (`$model` + `$field` pilihan) dan bukannya mengisytiharkan prop secara inline; bekas susun atur (box/flex/grid/panel/tabs), label, butang, pemisah, tindakan, dan prop saluran-terus tooltip/toast semuanya mengkompos ini.
- `HxCommonProps<ExDAT, T>` menggabungkan prop lebar/tinggi, padding/margin, sempadan, flex-cell, dan grid-cell **tambah** tandatangan indeks saluran-terus `data-hx-*` bertaip. Setiap komponen mengisytiharkan atribut `data-hx-*` yang dimilikinya dalam kesatuan `Excluded…DataAttrNames` dan menghantarnya sebagai `ExDAT`, jadi atribut yang ditulis sendiri bukan sebahagian daripada prop awamnya.
- Saiz menggunakan kesatuan token ketat (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …) yang memetakan 1:1 kepada token reka bentuk. Panjang CSS mentah melalui `style`, bukan melalui prop ini.

**Kelebihan — belajar sekali, guna di mana-mana.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` bermaksud perkara yang sama pada setiap komponen. Pasukan berhenti membaca semula jadual prop dan mula meramal API. Gantian dan tambahan masuk ke tandatangan indeks `data-hx-*` bertaip, jadi komponen kekal terbuka kepada lanjutan tanpa meluaskan permukaan prop sendiri.

## 2. Penggayaan Melalui Atribut Data — tiada CSS-in-JS

Komponen memaparkan DOM biasa dan menulis atribut `data-hx-*` sebagai permukaan penggayaan/state:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- **Penanda jenis** komponen (`data-hx-button`, `data-hx-label`, …) sentiasa berada pada elemen akar — pemilih stabil yang menjadi kunci setiap peraturan CSS.
- State (hover, aktif, fokus, dilumpuhkan, ditanda, …) juga ialah atribut, jadi **CSS bertindak balas kepada state secara natif** — tiada pengurusan kelas JavaScript atau perbezaan gaya inline.
- Pemetaan daripada prop kepada atribut dipusatkan dalam `HxDataPropToAttrValueComputer` per-komponen (lihat [Utiliti](/components/utilities)); `DOMUtils.exposePropsToDOM()` menjalankan pengkomputer, **memangkas prop yang telah digunakan** (`trimOffKeys`) supaya ia tidak bocor ke DOM, kemudian menyebarkan yang lain. Nilai atribut boleh menjadi fungsi `($model, context)`, dan dinormalkan (`true` → `''`, `false`/`null` → atribut tiada).

**Kelebihan — penggayaan tanpa JS.** Tiada runtime CSS-in-JS dalam bundle, tiada perbezaan teg gaya pada setiap perubahan state, dan tiada tekaan kekhususan dalam kod aplikasi: pengguna menyasarkan `[data-hx-button][data-hx-color="danger"]` secara langsung. Kerana state hidup dalam atribut, peraturan CSS yang sama meliputi kedua-dua fokus tetikus dan papan kekunci.

## 3. Pemboleh Ubah Slot + Lapisan Cascade — ganti tanpa bergaduh

Setiap elemen dalam pokok hx memperoleh penggayaan daripada **sifat tersuai slot** (`--hx-*-this` / `--hx-*-this-default`):

- Peraturan dikongsi dalam `src/styles/common/` menggunakan slot; modul per-komponen dalam `src/styles/components/<name>/` menyediakan lalai slot.
- Untuk menggantikan satu aspek komponen anda menetapkan **satu slot** (`--hx-button-font-family`, `--hx-bg-color-this-default`, …) dan bukannya menggayakan semula dalaman.

Semua lembaran gaya hx diimport ke dalam lapisan cascade `hx` (`@layer hx`). Oleh itu CSS aplikasi tanpa lapisan **sentiasa mengalahkan peraturan hx tanpa mengira kekhususan** — tiada `!important`, tiada gimnastik `:where()` (lihat [Common](/components/common#cascade-layer)).

**Kelebihan — pengguna menang secara lalai.** Satu peraturan tanpa lapisan satu baris menukar keseluruhan rupa komponen. Ia juga menghalang pustaka daripada bergaduh dengan hos: markup anda, tema anda, kata putus akhir anda.

## 4. Token Reka Bentuk sebagai Satu-satunya Skala

Semua jarak, saiz, warna dan tipografi berasal daripada modul token per-kategori dalam `src/styles/variables/` (lihat [Common](/components/common#styling-convention)). Kerana kesatuan prop memetakan terus kepada token, `paddingX="md"` dan `--hx-padding-x-…` ialah bahasa yang sama.

**Kelebihan — rentak yang konsisten dan pertukaran tema.** Menukar kulit ialah pertukaran token, bukan kempen komponen demi komponen, dan komponen tidak boleh hanyut ke nilai piksel ad-hoc.

## 5. Pengikatan Reaktif — `$model` / `$field`

Komponen yang mampu borang mengikat baca/tulis melalui sistem reaktif `ERO`, dan `$model` **merebak secara automatik kepada anak** (`DOMUtils.interposeToChildren()`), jadi anda menetapkannya sekali pada bekas peringkat atas. `$visible` / `$disabled` / `$readonly` menerima boolean, fungsi yang dinilai semasa mount / render semula induk, atau monitor `{on, handle}` yang dijalankan semula apabila laluan yang dipantau berubah; pengendali peristiwa yang diteruskan menerima `(event, model, context)`.

Jika `$field` bekas diselesaikan kepada `null`/`undefined`, `resolveChildModel` menulis `{}` ke dalam slot tersebut semasa render supaya anak menerima model yang boleh ditulis. Penulisan adalah senyap (`mute-all`) kerana ia berlaku semasa render.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

Render pertama menukar `form.profile` kepada `{}`; menaip menulis `form.profile.name`. Tiada peristiwa perubahan dicetuskan untuk pembendaan ini. Mengosongkan slot (`ERO.setValue(form, 'profile', null)`) membendakan semula pada render seterusnya.

Hanya objek dibendakan — kunci numerik ialah string semasa runtime, jadi `[]` tidak dapat disimpulkan. Oleh itu `resolveChildModel` hanya untuk objek: komponen Hx semasa hanya menyebarkan `$model` objek, manakala komponen daun seperti `HxMCheckbox` mengikat **nilai** array secara langsung. Bekas dan komponen pihak ketiga tidak boleh menggunakannya untuk slot array; ia akan mencipta `{}`. `HxObject` juga menolak array sebagai `$model` pada peringkat jenis.

**Kelebihan — tiada penggerudian prop, tiada saluran state terbitan.** Borang besar mengisytiharkan `$model` sekali; sub-medan menguruskan `$field` sendiri. Keterlihatan/pelumpuhan yang bergantung kepada data dinyatakan sebagai monitor `{on, handle}`, bukan sebagai penyegerakan state `useEffect` ad-hoc.

## 6. Konfigurasi Global Dibaca pada Masa Render

Setiap kumpulan komponen mendedahkan fungsi `configHx*()`. Lalai hidup pada peringkat modul dan **dibaca pada masa render** (bukan ditangkap dalam closure), jadi konfigurasi terpakai secara global dan serta-merta; prop eksplisit sentiasa menang.

**Kelebihan — lalai peringkat pustaka, gantian peringkat aplikasi, tiada kesakitan migrasi.** Anda boleh menghantar lalai komponen yang sama kepada setiap pengguna, dan pengguna masih boleh menala satu instans tanpa menyentuh konfigurasi.

## 7. Bas Peristiwa Berlingkup Provider

Popup, select, datetime-picker, actions dan upload berkomunikasi merentasi pokok dalaman melalui instans `EventEmitter` yang berlingkup kepada penyedia (nama saluran `EvtHx*`), dan bukannya mengangkat state ke akar dikongsi atau memaksa callback prop melalui setiap lapisan.

**Kelebihan — dalaman terurai, render semula terpilih.** Popup terbuka boleh menolak peristiwa fokus/hover/pilihan kepada anaknya tanpa memaparkan semula keseluruhan pokok halaman; induk kekal tenang kerana tiada perkara global berubah.

## 8. Tetapan Semula Selamat Dibenamkan

Pustaka hanya menetapkan semula apa yang dimilikinya: `box-sizing` dan `position: relative` hanya terpakai dalam subtree `[data-hx-root]` / `[data-hx-portal-root]`, dan tetapan semula `html`/`body` adalah pilihan melalui `data-hx-reset-styles` (lihat [Common](/components/common#global-reset)).

**Kelebihan — pasang terus tanpa merosakkan halaman hos.** Membenamkan komponen hx ke dalam aplikasi sedia ada tidak boleh memusnahkan model kotak hos, dan lapisan cascade menghalang gaya hx daripada mengalahkan gaya aplikasi sendiri.

## 9. Papan Kekunci dan Penunjuk Berkongsi Satu State

Popup boleh fokus memacu grid dengan satu sorotan: fokus sebenar hidup pada bekas, sel ialah tanda visual, dan hover tetikus menyuap sorotan yang sama (hover-follow). Lihat [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Kelebihan — kesetaraan kebolehcapaian hampir percuma.** Laluan papan kekunci dan laluan tetikus tidak boleh menyimpang, kerana ia ialah state yang sama.

---

## Pertukaran

- **CSS adalah sebahagian daripada API.** Tema dan gantian memerlukan penulisan CSS terhadap pemilih atribut; tiada prop `sx` mesra JS untuk bergantung padanya.
- **Atribut dalam DOM.** Permukaan `data-hx-*` kelihatan dalam devtools dan menambah beberapa bait setiap elemen — kos menyimpan penggayaan dalam CSS tulen.
- **Disiplin untuk mengekalkan pemilih berlingkup.** Ia hanya berfungsi kerana komponen bersetuju menulis penanda jenis pada akar dan mendaftarkan atribut yang dimiliki dalam senarai pengecualian; komponen yang melanggar kontrak itu secara senyap membocorkan keanehan penggayaan.

Diambil bersama, ini ialah sifat yang terkumpul sepanjang hayat pustaka: **konsistensi melalui pembinaan, tema melalui token, gantian melalui CSS biasa, pengikatan melalui satu model, dan dalaman yang hanya memaparkan semula apa yang berubah.**
