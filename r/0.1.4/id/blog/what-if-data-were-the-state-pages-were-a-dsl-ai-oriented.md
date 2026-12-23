# Bagaimana jika data adalah state, halaman adalah DSL, dan seluruh stack berorientasi AI?

*Tanpa salinan useState. Tanpa sinkronisasi useEffect. Tanpa plumbing useRef. Hanya model reaktif, pengikatan otomatis, DSL halaman — dan kosakata yang dapat dibaca agen AI.*

*Juga diterbitkan di [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Sudah banyak pustaka komponen React. Sebagian dirancang dengan indah, sebagian memiliki ratusan komponen, sebagian menyertakan setiap primitif aksesibilitas yang Anda inginkan. Menambahkan satu lagi membutuhkan alasan yang lebih baik daripada "yang sudah ada tidak sesuai selera kami."

HX adalah jawaban kami atas pertanyaan itu: **data adalah state, dan halaman adalah DSL.** HX ada karena satu alasan — **sebagian besar pustaka komponen React menyerahkan bagian yang sulit kepada aplikasi.**

Mereka memberi Anda tombol, input, tabel, dan dialog. Lalu aplikasi harus memutuskan di mana data disimpan, bagaimana field formulir menjangkaunya, bagaimana pesan validasi mencapai field, bagaimana tombol nonaktif mengetahui formulir tidak valid, bagaimana tabel dan formulir tetap sinkron, dan bagaimana menjaga semuanya agar tidak berubah menjadi tumpukan hook `useState`, `onChange`, dan `useEffect`. Kode perekat itulah tempat sebagian besar aplikasi React perusahaan menghabiskan waktu — dan tempat sebagian besar bug mereka bersembunyi.

HX mengambil sikap atas pertanyaan itu alih-alih membiarkannya terbuka. HX bukan sekadar kumpulan widget; HX adalah tumpukan kecil dari empat gagasan yang saling terhubung:

1. **Model Reaktif** — lapisan data yang agnostik terhadap framework dengan event perubahan berbasis alamat-path.
2. **Pengikatan Otomatis** — komponen membaca dan menulis model melalui `$model` dan `$field`.
3. **React Tanpa State** — state bisnis hidup di model, bukan di komponen.
4. **DSLilize** — seluruh halaman dapat dideskripsikan sebagai pohon data yang mudah dibaca.

Keempat gagasan itulah alasan pustaka ini ada. Segala hal lainnya mengikuti dari sana — termasuk lapisan berorientasi AI: karena halaman adalah pohon data dengan kosakata yang sudah dikirim dan diuji, manusia atau agen dapat membuat dan memvalidasinya terhadap kontrak yang sama. Gagasan-gagasan itu juga mengubah cara tim perusahaan membagi pekerjaan: desainer atau analis bisnis dapat mendeskripsikan halaman dalam pohon yang sama yang nantinya diperdalam oleh programmer di tempat, tanpa menulis ulang.

## Masalah kode perekat

Berikut adalah formulir React yang khas — pola yang telah ditulis setiap pengembang React ratusan kali:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Mulanya sederhana. Lalu Anda menambahkan pustaka formulir untuk menangani validasi, store bersama untuk menyinkronkan dua panel, derived state atau `useEffect` untuk menonaktifkan tombol saat field kosong, salinan data baris untuk tabel, dan aksi reset yang harus mengingat setiap field. Setiap salinan state adalah tempat lain di mana nilainya dapat melenceng.

Semua ini bukan kritik terhadap React. Model komponen terkontrol React sederhana dan dapat diprediksi. Namun itu berarti setiap pustaka komponen yang dibangun di atasnya harus mengembalikan masalah pengkabelan yang sama kepada aplikasi.

HX menyelesaikannya di lapisan data.

## 01 — Model Reaktif

`@hxbl/data` adalah model reaktif berbasis proxy dengan **event perubahan berbasis alamat-path**. Anda membuat objek biasa, membungkusnya dengan `reactive()`, dan memutasinya seperti JavaScript biasa:

```ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(`${event.pathToRoot}: ${event.oldValue} -> ${event.newValue}`);
});

order.customer.name = 'Grace Hopper';
```

Event tersebut membawa path (`customer.name` atau `items.[0].quantity`), nilai lama, dan nilai baru. Wildcard juga berfungsi: `customer.*` memantau seluruh subtree, `*` memantau semuanya. Array juga reaktif, sehingga `push`, `splice`, `sort`, dan sejenisnya memancarkan perubahan.

Tidak ada state React yang terlibat pada level ini. Model adalah store mutable yang dapat dibaca secara sinkron dari mana saja — handler event, fungsi validasi, service, pengujian — tanpa meminta nilai terkini kepada React.

## 02 — Pengikatan Otomatis

Komponen mengikat langsung ke model tersebut:

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

Tidak ada pasangan `value` / `onChange` yang perlu ditulis. Mengetik di input menulis melalui proxy, dan setiap komponen yang berlangganan ke path itu akan diperbarui — apakah berada di sebelah input, di tab lain, di sel tabel, atau di toolbar yang bergantung padanya. Tidak diperlukan context bersama, event bus, atau render ulang induk; sinkronisasi antar komponen muncul secara alami dari sistem event model.

`$model` juga **diwariskan ke bawah pohon**. Atur sekali pada sebuah kontainer dan turunannya hanya membutuhkan `$field`:

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

State reaktif adalah bagian dari cerita pengikatan yang sama. `$visible`, `$disabled`, dan `$readonly` menerima boolean, fungsi, atau monitor `{on, handle}` yang dievaluasi ulang saat path yang dipantau berubah. Sebuah tombol dapat bergantung pada `customer.name` yang tidak kosong; sebuah field dapat menjadi read-only saat `order.locked` berubah nilai. Validasi dideklarasikan dengan `$check` dan dijalankan melalui model reaktif yang sama.

Hasilnya adalah satu model, satu gaya pengikatan, dan tanpa lapisan pengkabelan di antara keduanya.

## 03 — React Tanpa State

Inilah gagasan yang biasanya disalahpahami, jadi penting untuk tepat: **data adalah state**.

"React tanpa state" tidak berarti aplikasi React tidak memiliki state sama sekali. Artinya, **state bisnis tidak hidup di dalam state komponen**. Model yang memilikinya. Komponen adalah perender kecil yang berlangganan ke path yang ditampilkannya dan menulis ke path yang dieditnya. `useState` React dicadangkan untuk hal-hal khusus UI seperti popup yang terbuka atau baris yang di-hover.

Itu memiliki konsekuensi praktis:

- Formulir tidak menyimpan salinan record yang sedang diedit.
- Tabel tidak menyimpan salinan baris yang direndernya.
- Toolbar tidak perlu menerima prop yang di-drill melalui empat lapisan hanya untuk mengetahui apakah formulir valid.
- Reset adalah mutasi model, bukan perjalanan melalui state lokal setiap komponen.

Pustaka ini tetap menggunakan React secara normal: pustaka ini adalah komponen React 18/19 biasa yang dirender oleh React, dengan hook dan context di mana implementasinya membutuhkannya. Perbedaannya adalah di mana sumber kebenaran berada. Model render React tidak berubah; komponen berlangganan ke path secara eksplisit dan hanya diperbarui saat path yang mereka pedulikan berubah.

Ini juga membuat model mudah diuji. Anda dapat memutasinya, memanggil validator, dan memeriksa hasilnya tanpa me-mount pohon komponen.

## 04 — DSLilize

Jika data adalah state, pertanyaan berikutnya menjadi wajar: mengapa halamannya sendiri harus berupa JSX yang dirangkai manual?

HX menyertakan paket kedua, `@hxbl/page`, yang mendeskripsikan halaman sebagai **pohon data biasa yang mudah dibaca**. Halaman terlihat seperti halaman itu sendiri:

```ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
```

Nama-nama yang sudah Anda kenal dari pustaka komponen — `$model`, `$field`, `$visible`, `$disabled`, `$check`, `$change` — bekerja pada level pohon. Konstruktor mengembalikan objek biasa dan tidak pernah merender apa pun sendiri. Runtime memvalidasi pohon dan merendernya melalui komponen `@hxbl/components` asli yang sama.

"DSLilize" adalah kata kerja yang kami gunakan untuk ini: mengubah halaman menjadi deskripsi yang mudah dibaca dan dapat diserialisasi. Ini tetap TypeScript, tetap diperiksa oleh compiler, tetap React di baliknya — tetapi lapisan komposisinya berupa data.

Mengapa itu penting?

- **Halaman terbaca seperti hasilnya.** Tata letak, field, tabel, dan aksi terlihat dalam satu pohon bertingkat alih-alih tersebar di berbagai file komponen.
- **Seluruh halaman berbagi satu model.** Pengikatan, validasi, state reaktif, dan aksi diwariskan dari root.
- **Dapat diperiksa sebagai data.** Karena pohonnya berupa objek biasa, tooling dapat menelusurinya, memvalidasinya, atau menghasilkannya.
- **Dirancang untuk dibaca oleh alat.** Karena pohonnya berupa data biasa, pohon itu dapat diperiksa, divalidasi, diserialisasi, atau dihasilkan — termasuk oleh agen AI. Bagian berikutnya menjelaskan cara kerjanya.

Kami tidak akan berargumen bahwa setiap aplikasi harus menulis halaman sebagai pohon. `@hxbl/components` tetap pustaka komponen React biasa, dan DSL memiliki escape hatch (`hxc` / `rc`) untuk komponen React atau tag native apa pun. Namun untuk halaman perusahaan yang padat formulir dan padat tabel, mendeskripsikan halaman sebagai data menghilangkan satu lapisan perekat lagi.

## Dari desainer atau BA ke produksi, tanpa menulis ulang

Salah satu serah terima termahal dalam tim perangkat lunak perusahaan terjadi antara orang-orang yang memahami halaman bisnis dan orang-orang yang mengimplementasikannya.

Analis bisnis atau desainer tahu apa yang harus berisi layar pesanan: field mana yang berpasangan, field mana yang read-only setelah dikirim, bagaimana tabel terletak di bawah formulir, aksi mana yang membuka dialog konfirmasi, pesan validasi apa yang muncul saat nama pelanggan terlalu pendek. Mereka mengungkapkannya dalam tiket, frame Figma, spreadsheet, atau rapat. Seorang pengembang lalu menerjemahkannya ke React: pohon komponen, state, handler, validasi, overlay. Persyaratan berubah, frame Figma berubah, tiket diperbarui — dan implementasi React diterjemahkan lagi. Setiap langkah penerjemahan kehilangan detail, dan orang-orang yang peduli pada aturan bisnis tidak dapat membaca kode tempat aturan tersebut berada.

HX mengubah medium serah terima itu.

Karena halaman adalah pohon biasa dari node yang terdokumentasi, desainer atau BA dapat mendeskripsikannya secara langsung — dengan tangan, dengan mengedit artefak design JSON, atau dengan asisten AI yang membaca kosakata yang sudah dikirim. Mereka bekerja dengan konsep yang sama yang digunakan implementasi: `flex.vertical`, `grid.c12`, `input` dengan `$label`, `table` dengan definisi kolom, `button` yang `$events`-nya membuka dialog. Hasilnya bukan mockup yang harus ditulis ulang nanti. Hasilnya adalah deskripsi halaman yang mudah dibaca yang sudah mengungkapkan struktur, label, tata letak, dan maksud interaksi.

Kemudian programmer mengambil pohon yang sama dan memperdalamnya di tempat:

- mengikat `$model` root dan menambahkan path `$field`;
- menambahkan validasi `$check`, aturan `$visible` / `$disabled` / `$readonly`, dan monitor `$change`;
- memasang handler event nyata melalui `$events` dan API `context` (`overlay`, `checks`, `language`, `theme`);
- mengganti opsi placeholder dengan sumber dinamis, menghubungkan paginasi, menyambungkan overlay dan toast;
- menambahkan escape hatch `hxc` / `rc` di mana komponen React kustom diperlukan.

Tidak ada yang dibuang di antara kedua tahap tersebut. Diff antara "deskripsi BA" dan "halaman produksi" adalah logika bisnis itu sendiri — pengikatan, validasi, handler, data — bukan penulisan ulang dari artefak visual ke model pemrograman yang berbeda. Desainer tetap dapat membaca pohon itu setelah programmer selesai. BA dapat meninjau apakah aturan yang dimintanya benar-benar berada di tempat yang dimaksud. Ketika persyaratan berubah, perubahan terjadi di satu tempat yang mudah dibaca, dan `validatePage(tree)` melaporkan kesalahan struktural dengan path node yang tepat sebelum siapa pun membuka browser.

Pembagian kerja ini bukan tentang menggantikan desainer atau pengembang. Desainer tetap memiliki desain visual, nuansa interaksi, dan sistem desain; pengembang tetap memiliki arsitektur, aliran data, kinerja, dan kualitas produksi. Yang hilang adalah lapisan penerjemahan yang lossy antara "apa arti halaman" dan "apa halaman itu". Pohon halaman adalah keduanya. Itulah bagian yang selama ini hilang dari banyak tim perusahaan: deskripsi layar yang dibagi bersama dan dapat dieksekusi yang bertahan melewati serah terima dari bahasa bisnis ke kode produksi.


## Berorientasi AI sejak awal

Banyak pustaka sekarang menambahkan "dukungan AI" sebagai pembungkus tipis: sebuah prompt, halaman dokumentasi, mungkin server MCP. HX memperlakukan agen AI sebagai konsumen utama dari arsitektur yang sama, karena empat gagasan di atas sudah menghasilkan sesuatu yang sangat cocok dikerjakan agen: **kosakata yang terbatas dan pohon data yang dapat divalidasi sebelum dirender.**

Lapisan yang menghadap AI dikirim di dalam `@hxbl/page` sebagai satu aset JSON, yang diekspor di `@hxbl/page/ai/vocabulary.json`. Ini bukan prosa dokumentasi yang dihasilkan setelah fakta; ini adalah kontrak yang dijadikan acuan pengujian. Isinya:

- **`nodes`** — setiap node halaman dan pabrik, field, tipe, default, aturan validasi, dan aturan konten yang tepat.
- **`guide`** — cara membaca pohon: bentuk node, grup DOM, propagasi `$model`, templat overlay, dan referensi.
- **`patterns`** — resep berbentuk tugas ("saat Anda membutuhkan X, gabungkan node seperti ini"), termasuk alur kerja end-to-end dari permintaan pengguna hingga halaman yang terverifikasi: kalibrasi audiens, ajukan pertanyaan klarifikasi dengan default, tulis design JSON terstruktur terlebih dahulu, turunkan model ERO dan pohon halaman, tangani state loading/kosong/error serta aksesibilitas, lalu verifikasi hasil render secara visual di browser.
- **`reference`** — materi rujukan yang tepat: token, metrik spasi, aturan grid, semantik field, aturan model data, i18n, theming, perilaku runtime, dan API host native.
- **`page_examples`** — contoh lengkap yang memasangkan design JSON terstruktur dengan DSL halaman yang sudah divalidasi untuk halaman daftar, detail/edit, formulir pembuatan, dan dasbor.
- **`skill_materialization`** — panduan untuk mengubah pola dan entri referensi menjadi skill proyek host.

Di sampingnya, paket ini menyertakan checklist `AGENTS.md` yang memberi tahu agen agar membaca kosakata terlebih dahulu, mencantumkan jebakan yang paling mudah salah (`gridColumnSpan` hanya pada anak grid langsung, objek monitor untuk `$visible`/`$disabled` yang digerakkan model, aturan `valueFormat` tanggal/waktu, `hxc` vs `rc`, dan sebagainya), dan mendokumentasikan cara memverifikasi halaman.

Mengapa ini bekerja lebih baik daripada memberi agen pustaka komponen besar lalu berharap?

1. **Gramatikanya tertutup dan eksplisit.** Agen tidak perlu menebak apakah sebuah prop bernama `paddingY` atau `paddingT`, apakah sebuah nilai berupa token atau angka piksel, atau atribut `data-hx-*` mana yang dikelola pustaka. Kosakata mencantumkan field yang diterima dan nilai yang valid untuk setiap node.
2. **Halaman dapat diserialisasi.** Karena halaman adalah pohon objek biasa, agen dapat menghasilkan design JSON terstruktur, lalu mengubahnya menjadi pohon halaman, memvalidasinya, dan menjelaskan pilihannya. Bentuk di layar tetap sama dengan bentuk di data.
3. **Error terstruktur, bukan exception.** `validatePage(tree)` mengembalikan collector yang `.result()`-nya menghasilkan `{valid, errors}`; `renderPage` / `renderRoot` merender daftar bernomor `Path=..., Message=...` saat pohon tidak valid alih-alih membiarkan agen dengan layar kosong atau stack trace. Validasi aktif secara default di luar produksi dan dapat diaktifkan/dimatikan secara eksplisit.
4. **Runtime mengarahkan agen kembali ke sumber kebenaran.** Setiap validasi atau render mencatat pesan panduan khusus pengembangan yang menunjuk ke kosakata dan panduan agen (dapat dikonfigurasi melalui `configHxPageAiGuidance`), sehingga agen dapat menemukan kontrak dari halaman yang gagal alih-alih mencari di internet.
5. **Kosakatanya teruji, bukan sekadar aspirasional.** `test/ai-spec.test.ts` memastikan bahwa tabel field, field bersama, dan grup DOM tetap sinkron dengan node runtime, serta setiap pola berbentuk baik. Standar penerimaannya eksplisit: agen harus dapat menggunakan setiap node dengan benar, menemukan kemampuan native, menata halaman tanpa trial and error, dan mengikuti alur kerja pengiriman hanya dari `vocabulary.json`.

Pengikatan bekerja ke arah yang sama. `$model` dan `$field` adalah string yang membawa path ke objek biasa (`order.customer`, `items.[0].quantity`), sehingga agen dapat membaca dan menulis model yang sama dengan operasi JSON biasa, dan setiap komponen yang terikat ke path memperbarui diri. Kosakata bersama di `@hxbl/components`, `@hxbl/data`, dan `@hxbl/page` berarti agen mempelajari aturannya sekali dan menerapkannya ke input, tabel, pemilih, kontainer tata letak, dan overlay dengan cara yang sama.

Ini tidak berarti halaman HX "dihasilkan AI" atau agen menggantikan pengembang. Ini berarti pustaka ini mengekspos kontrak yang dapat dibaca mesin, validasi deterministik, dan sekumpulan kecil primitif yang dapat dikomposisikan alih-alih menyembunyikan perilaku di balik konvensi komponen implisit. Itu juga berguna bagi manusia yang membaca basis kode yang tidak familiar — kosakata yang sama yang memungkinkan agen membangun halaman dengan benar adalah yang membuat pohon halaman mudah dibaca oleh rekan tim baru.


## Styling tanpa perkelahian

State React bukan satu-satunya tempat pustaka komponen menciptakan gesekan. Styling adalah yang lainnya.

HX tidak menggunakan CSS-in-JS. Komponen merender DOM biasa dan mengekspos permukaan styling-nya melalui atribut `data-hx-*`:

```html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
```

State seperti hover, focus, active, disabled, dan checked juga berupa atribut, sehingga CSS bereaksi terhadap state secara native — aturan yang sama mencakup fokus mouse dan fokus keyboard.

Dua keputusan lain membuat override menjadi membosankan:

- **Custom property per slot.** Setiap nilai visual adalah custom property `--hx-*`. Restyling biasanya berarti mendefinisikan ulang token atau slot (`--hx-button-font-family`, `--hx-bg-color-this-default`) alih-alih berkelahi dengan rantai spesifisitas.
- **Satu cascade layer.** Setiap stylesheet HX berada di `@layer hx`. CSS aplikasi tanpa layer selalu menang terlepas dari spesifisitas — tanpa `!important`, tanpa trik `:where()`, tanpa perlombaan senjata pada waktu pembuatan kode.

Pustaka ini juga hanya me-reset apa yang dimilikinya: `box-sizing` dan `position: relative` dibatasi ke `[data-hx-root]` / `[data-hx-portal-root]`, dan reset `html` / `body` bersifat opt-in. Menempatkan HX ke dalam aplikasi yang sudah ada tidak dapat diam-diam mengubah box model halaman host.

Pilihan-pilihan ini adalah bagian dari API. Jika Anda lebih suka prop `sx` dan objek gaya runtime, HX akan terasa beropini dan low-level. Jika Anda lebih suka CSS yang dapat diprediksi dan dapat dibaca di devtools, HX akan terasa melegakan.

## Apa yang disertakan

Stack ini saat ini mengirimkan tiga paket:

- **`@hxbl/data`** — model reaktif dengan event perubahan berbasis alamat-path dan tanpa dependensi runtime.
- **`@hxbl/components`** — komponen React: input dan input terformat, checkbox dan radio, select, pemilih tanggal-waktu multi-kalender, tombol dan action bar, primitif tata letak, panel, tab, tabel dan paginasi, overlay (dialog, drawer, alert, toast, popup), upload, tooltip, hook, dan utilitas. Sekitar 35 komponen, semuanya menggunakan kosakata prop yang sama, atribut `data-hx-*`, dan cascade layer.
- **`@hxbl/page`** — DSL halaman, validasi runtime, constructor overlay dan tata letak, plus kosakata AI.

Beberapa fitur layak disebut khusus:

- **Pemilih tanggal-waktu multi-kalender.** Selain kalender Gregorian, pemilih mendukung penyedia kalender seperti era Jepang, Buddha, Tionghoa, Ibrani, Etiopia, Islam, dan Persia, dengan header, nama bulan, dan penanganan era per kalender. Setiap penyedia diaktifkan secara eksplisit, dan navigasi keyboard serta pointer berbagi satu state highlight sehingga mouse tidak pernah memiliki jalur interaksi yang tidak dimiliki keyboard.
- **Tabel yang terikat ke model.** Array baris, definisi kolom, dan sel terikat melalui mekanisme `$field` yang sama dengan input. Mengedit field di formulir dan menampilkannya di panel atau tabel lain tidak memerlukan kode sinkronisasi.
- **Token desain bertipe.** Prop menggunakan union token (`paddingX="md"`, `color="primary"`, `borderRadius="md"`) yang memetakan 1:1 ke CSS custom property. Nilai piksel ad-hoc melalui `style`, bukan melalui API token.
- **Saluran event berlingkup penyedia.** Popup, select, pemilih, upload, dan aksi berkomunikasi secara internal melalui event emitter berlingkup alih-alih mengangkat state ke provider root.

## Trade-off

HX bukan pengganti langsung pustaka komponen terkontrol, dan memang tidak berusaha menjadi. Mengadopsinya berarti mengadopsi opininya:

- **Modelnya beropini.** HX mengirimkan lapisan data dan gaya pengikatannya sendiri. Jika aplikasi Anda sudah memiliki kontainer state yang Anda sukai, HX tidak terpasang ke dalamnya seperti pustaka formulir.
- **Model hidup di luar siklus render React.** Memutasi model tidak dengan sendirinya me-render ulang pohon; komponen berlangganan ke path secara eksplisit. Inilah yang membuat pembaruan tertarget dan logika dapat diuji, tetapi ini adalah model mental yang berbeda dari `useState`.
- **CSS adalah bagian dari API.** Restyling berarti menulis CSS terhadap atribut dan custom property yang terdokumentasi. Tidak ada prop styling JavaScript sebagai cadangan.
- **Ekosistemnya masih muda.** HX berada di versi 0.1.x. Permukaan komponennya substansial, tetapi komunitas dan integrasi pihak ketiga masih terbentuk.
- **Ini stack penuh, bukan paket widget.** Keempat gagasan lebih berguna jika digabungkan daripada terpisah. Jika Anda hanya membutuhkan tombol, ekosistem yang lebih besar mungkin menjadi pilihan yang lebih baik.

Lisensinya juga layak dibaca sebelum mengadopsi: penggunaan nonkomersial dilisensikan dengan ketentuan MIT, sedangkan penggunaan komersial memerlukan registrasi dan sertifikasi gratis per proyek. Registrasi komersial gratis; lihat `LICENSE` di repositori untuk ketentuan yang tepat.

## Untuk siapa?

HX dibangun untuk tim yang menulis aplikasi internal padat data di React: manajemen pesanan, formulir back-office, tabel yang dapat dikonfigurasi, alur kerja bertahap, dan halaman yang menggabungkan model, validasi, aksi, dan overlay. HX juga merupakan eksperimen tentang seperti apa pustaka komponen ketika lapisan data, kontrak pengikatan, dan deskripsi halaman dirancang bersama alih-alih ditempelkan di tiga pustaka terpisah.

HX juga untuk tim di mana desainer, analis bisnis, dan pengembang harus bekerja pada halaman perusahaan yang sama: pohon halaman dapat dibaca oleh ketiganya, dan pengembang dapat memperdalam apa yang dideskripsikan BA atau desainer alih-alih mulai kembali dari tangkapan layar.

Jika Anda pernah menyalin record ke state React hanya agar sebuah formulir dapat mengeditnya, menulis `useEffect` untuk menonaktifkan tombol berdasarkan sebuah field, atau berkelahi dengan `!important` untuk me-restyle komponen pihak ketiga, HX layak dilirik.

## Tautan

- **Landing page:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Dokumentasi:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (komponen):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL halaman):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [`@hxbl/data`](https://www.npmjs.com/package/@hxbl/data) · [`@hxbl/components`](https://www.npmjs.com/package/@hxbl/components) · [`@hxbl/page`](https://www.npmjs.com/package/@hxbl/page)

```bash
npm install @hxbl/components
```
