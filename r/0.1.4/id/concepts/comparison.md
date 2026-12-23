# Perbandingan

HX bukan pengganti langsung untuk pustaka komponen terkontrol. Perbedaannya paling mudah dilihat dalam tiga lapisan: relatif terhadap pustaka komponen secara umum, relatif terhadap pustaka React secara khusus, dan relatif terhadap pustaka Vue/Angular yang framework-nya sudah menyertakan reaktivitas.

## Perbedaan dari Pustaka Komponen Umum

Sebagian besar pustaka komponen adalah kumpulan widget: setiap komponen menerima prop dan memancarkan event, dan aplikasi memutuskan di mana state disimpan serta bagaimana state berpindah antar komponen. HX mengambil sikap atas pertanyaan itu — HX juga menyertakan lapisan data dan menjadikan pengikatan sebagai bagian dari API komponen.

| Aspek | Pustaka komponen umum | HX |
|---------|-------------------------------|----|
| Kepemilikan state | Urusan aplikasi; komponen sebagian besar stateless | `@hxbl/data` adalah bagian dari keluarga paket yang sama dengan komponen |
| Pengikatan data | Prop dan event; two-way binding diserahkan ke aplikasi atau pustaka formulir | `$model` + `$field` pada komponen itu sendiri |
| Sinkronisasi antar komponen | Aplikasi menurunkan data atau menambahkan store bersama | Model memancarkan event perubahan di level path; setiap komponen yang berlangganan ke path itu memperbarui diri |
| Styling | Bervariasi: CSS/SCSS, nama kelas, CSS-in-JS | Atribut `data-hx-*` dan CSS custom property dalam cascade layer |
| Runtime tambahan | Sering kali runtime styling dan/atau pustaka formulir | Tanpa runtime CSS-in-JS, tanpa pustaka formulir |
| Tingkat opini | Biasanya membiarkan Anda memilih manajemen state | Menetapkan model dan gaya pengikatan |

Sinkronisasi antar komponen bukan fitur terpisah yang ditambahkan di atas pengikatan; hal itu muncul secara alami dari sistem event model. Penulisan melalui proxy memancarkan event perubahan yang membawa path, nilai lama, dan nilai baru. Setiap komponen yang berlangganan ke path tersebut — atau ke path wildcard yang cocok — menerima event dan memperbarui diri, di mana pun posisinya di pohon React:

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

Tidak ada context bersama, event bus, atau render ulang induk yang terlibat. Itulah bagian yang ditinggalkan pustaka komponen umum kepada aplikasi: pustaka tersebut menentukan di mana nilai disimpan, tetapi tidak bagaimana bagian UI lain mengetahui perubahan itu.

Konsekuensinya adalah pustaka yang lebih sempit dan lebih beropini. Kontrol, label, tabel, dan pemilih tetap konsisten secara gratis, tetapi aplikasi mengadopsi sistem model alih-alih memasang HX ke dalam wadah state arbitrer.

## Perbedaan dari Pustaka Komponen React

Pustaka komponen React biasanya mengikuti konvensi komponen terkontrol: komponen menerima `value` dan memanggil `onChange`, dan aplikasi menyimpan nilai di state React atau store. HX mengganti kontrak itu dengan model proxy yang dapat diubah.

| Aspek | Pustaka komponen React pada umumnya | HX |
|---------|-----------------------------------|----|
| Nilai field | `value` + `onChange` per field | `$model` + `$field`; komponen membaca dan menulis model |
| Kepemilikan state | Diangkat ke state React, sering diduplikasi di pustaka formulir dan cache server | Satu objek reaktif; setiap komponen yang terikat berbagi objek itu |
| Pembaruan | Penulisan state me-render ulang subtree komponen pemilik | Langganan level path; hanya komponen yang terikat ke path yang berubah yang diperbarui |
| Field terkait | Handler membaca dan memperbarui irisan state lain | Komponen mana pun dapat membaca path mana pun kapan saja |
| Formulir | Formik, React Hook Form, atau handler tulisan tangan biasanya ditambahkan | `HxWithCheck` dan API form-context sudah bawaan |
| Styling | CSS-in-JS atau nama kelas yang dihasilkan umumnya digunakan | Atribut `data-hx-*` dan CSS custom property |
| Keterikatan | Paket UI independen dari pustaka state mana pun | Komponen dirancang di sekitar `@hxbl/data` |

Model render React tidak berubah: model bukan state React, dan React tidak melacaknya secara otomatis. Komponen berlangganan ke path yang mereka gunakan dengan `ERO.on` dan memperbarui diri saat path tersebut berubah. Model mental React yang paling dekat adalah store mutable milik pustaka formulir — tetapi model yang sama juga menjadi tulang punggung tabel, pemilih, panel, dan label biasa, bukan hanya pengiriman formulir.

## Perbedaan dari Pustaka Vue dan Angular

Vue dan Angular sudah menyediakan reaktivitas di level framework, dan pustaka komponen mereka dibangun di atasnya. HX membawa gagasan yang serupa ke React, tetapi sebagai model eksplisit yang bergaya alamat-path alih-alih bagian implisit dari sistem render.

| Aspek | Pustaka komponen Vue / Angular | HX |
|---------|-----------------------------------|----|
| Sumber reaktivitas | Vue: `reactive()` / `ref()`; Angular: observable RxJS, kontrol formulir, dan signal | Model proxy dari `@hxbl/data` dengan event perubahan berbasis path |
| Sintaks pengikatan | Vue: `v-model`; Angular: `[(ngModel)]` atau `formControlName` | `$model` + `$field` dengan path string |
| Pelacakan pembaruan | Vue melacak dependensi saat render; Angular menggunakan change detection, observable, atau signal | Komponen berlangganan ke path secara eksplisit dengan `ERO.on`; state React tidak terlibat |
| Validasi | Modul formulir framework atau validator pihak ketiga | `HxWithCheck` dan API form-context, terpisah dari model |
| Keterikatan framework | Terikat pada runtime framework (compiler templat, DI, change detection) | Lapisan data tidak bergantung pada framework; komponen khusus React |

Pengembang Vue akan mengenali model berbasis proxy, tetapi HX tidak melacak dependensi secara otomatis saat render: komponen harus berlangganan ke path yang ditampilkannya. Pengembang Angular yang berasal dari Reactive Forms akan mengenali path eksplisit dan pemisahan model dari validasi, tetapi di sini tidak ada objek `FormGroup`, pipeline observable, atau dependency injection yang perlu dipelajari.

Benang merahnya: Vue dan Angular menjadikan reaktivitas sebagai primitif framework; HX mengemasnya sebagai lapisan data eksplisit yang dipilih secara sukarela oleh komponen React, satu path dalam satu waktu.
