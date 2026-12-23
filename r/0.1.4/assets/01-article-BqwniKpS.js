import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# Bagaimana jika data adalah state, halaman adalah DSL, dan seluruh stack berorientasi AI?

*Tanpa salinan useState. Tanpa sinkronisasi useEffect. Tanpa plumbing useRef. Hanya model reaktif, pengikatan otomatis, DSL halaman — dan kosakata yang dapat dibaca agen AI.*

*Juga diterbitkan di [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Sudah banyak pustaka komponen React. Sebagian dirancang dengan indah, sebagian memiliki ratusan komponen, sebagian menyertakan setiap primitif aksesibilitas yang Anda inginkan. Menambahkan satu lagi membutuhkan alasan yang lebih baik daripada "yang sudah ada tidak sesuai selera kami."

HX adalah jawaban kami atas pertanyaan itu: **data adalah state, dan halaman adalah DSL.** HX ada karena satu alasan — **sebagian besar pustaka komponen React menyerahkan bagian yang sulit kepada aplikasi.**

Mereka memberi Anda tombol, input, tabel, dan dialog. Lalu aplikasi harus memutuskan di mana data disimpan, bagaimana field formulir menjangkaunya, bagaimana pesan validasi mencapai field, bagaimana tombol nonaktif mengetahui formulir tidak valid, bagaimana tabel dan formulir tetap sinkron, dan bagaimana menjaga semuanya agar tidak berubah menjadi tumpukan hook \`useState\`, \`onChange\`, dan \`useEffect\`. Kode perekat itulah tempat sebagian besar aplikasi React perusahaan menghabiskan waktu — dan tempat sebagian besar bug mereka bersembunyi.

HX mengambil sikap atas pertanyaan itu alih-alih membiarkannya terbuka. HX bukan sekadar kumpulan widget; HX adalah tumpukan kecil dari empat gagasan yang saling terhubung:

1. **Model Reaktif** — lapisan data yang agnostik terhadap framework dengan event perubahan berbasis alamat-path.
2. **Pengikatan Otomatis** — komponen membaca dan menulis model melalui \`$model\` dan \`$field\`.
3. **React Tanpa State** — state bisnis hidup di model, bukan di komponen.
4. **DSLilize** — seluruh halaman dapat dideskripsikan sebagai pohon data yang mudah dibaca.

Keempat gagasan itulah alasan pustaka ini ada. Segala hal lainnya mengikuti dari sana — termasuk lapisan berorientasi AI: karena halaman adalah pohon data dengan kosakata yang sudah dikirim dan diuji, manusia atau agen dapat membuat dan memvalidasinya terhadap kontrak yang sama. Gagasan-gagasan itu juga mengubah cara tim perusahaan membagi pekerjaan: desainer atau analis bisnis dapat mendeskripsikan halaman dalam pohon yang sama yang nantinya diperdalam oleh programmer di tempat, tanpa menulis ulang.

## Masalah kode perekat

Berikut adalah formulir React yang khas — pola yang telah ditulis setiap pengembang React ratusan kali:

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

Mulanya sederhana. Lalu Anda menambahkan pustaka formulir untuk menangani validasi, store bersama untuk menyinkronkan dua panel, derived state atau \`useEffect\` untuk menonaktifkan tombol saat field kosong, salinan data baris untuk tabel, dan aksi reset yang harus mengingat setiap field. Setiap salinan state adalah tempat lain di mana nilainya dapat melenceng.

Semua ini bukan kritik terhadap React. Model komponen terkontrol React sederhana dan dapat diprediksi. Namun itu berarti setiap pustaka komponen yang dibangun di atasnya harus mengembalikan masalah pengkabelan yang sama kepada aplikasi.

HX menyelesaikannya di lapisan data.

## 01 — Model Reaktif

\`@hxbl/data\` adalah model reaktif berbasis proxy dengan **event perubahan berbasis alamat-path**. Anda membuat objek biasa, membungkusnya dengan \`reactive()\`, dan memutasinya seperti JavaScript biasa:

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

Event tersebut membawa path (\`customer.name\` atau \`items.[0].quantity\`), nilai lama, dan nilai baru. Wildcard juga berfungsi: \`customer.*\` memantau seluruh subtree, \`*\` memantau semuanya. Array juga reaktif, sehingga \`push\`, \`splice\`, \`sort\`, dan sejenisnya memancarkan perubahan.

Tidak ada state React yang terlibat pada level ini. Model adalah store mutable yang dapat dibaca secara sinkron dari mana saja — handler event, fungsi validasi, service, pengujian — tanpa meminta nilai terkini kepada React.

## 02 — Pengikatan Otomatis

Komponen mengikat langsung ke model tersebut:

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

Tidak ada pasangan \`value\` / \`onChange\` yang perlu ditulis. Mengetik di input menulis melalui proxy, dan setiap komponen yang berlangganan ke path itu akan diperbarui — apakah berada di sebelah input, di tab lain, di sel tabel, atau di toolbar yang bergantung padanya. Tidak diperlukan context bersama, event bus, atau render ulang induk; sinkronisasi antar komponen muncul secara alami dari sistem event model.

\`$model\` juga **diwariskan ke bawah pohon**. Atur sekali pada sebuah kontainer dan turunannya hanya membutuhkan \`$field\`:

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

State reaktif adalah bagian dari cerita pengikatan yang sama. \`$visible\`, \`$disabled\`, dan \`$readonly\` menerima boolean, fungsi, atau monitor \`{on, handle}\` yang dievaluasi ulang saat path yang dipantau berubah. Sebuah tombol dapat bergantung pada \`customer.name\` yang tidak kosong; sebuah field dapat menjadi read-only saat \`order.locked\` berubah nilai. Validasi dideklarasikan dengan \`$check\` dan dijalankan melalui model reaktif yang sama.

Hasilnya adalah satu model, satu gaya pengikatan, dan tanpa lapisan pengkabelan di antara keduanya.

## 03 — React Tanpa State

Inilah gagasan yang biasanya disalahpahami, jadi penting untuk tepat: **data adalah state**.

"React tanpa state" tidak berarti aplikasi React tidak memiliki state sama sekali. Artinya, **state bisnis tidak hidup di dalam state komponen**. Model yang memilikinya. Komponen adalah perender kecil yang berlangganan ke path yang ditampilkannya dan menulis ke path yang dieditnya. \`useState\` React dicadangkan untuk hal-hal khusus UI seperti popup yang terbuka atau baris yang di-hover.

Itu memiliki konsekuensi praktis:

- Formulir tidak menyimpan salinan record yang sedang diedit.
- Tabel tidak menyimpan salinan baris yang direndernya.
- Toolbar tidak perlu menerima prop yang di-drill melalui empat lapisan hanya untuk mengetahui apakah formulir valid.
- Reset adalah mutasi model, bukan perjalanan melalui state lokal setiap komponen.

Pustaka ini tetap menggunakan React secara normal: pustaka ini adalah komponen React 18/19 biasa yang dirender oleh React, dengan hook dan context di mana implementasinya membutuhkannya. Perbedaannya adalah di mana sumber kebenaran berada. Model render React tidak berubah; komponen berlangganan ke path secara eksplisit dan hanya diperbarui saat path yang mereka pedulikan berubah.

Ini juga membuat model mudah diuji. Anda dapat memutasinya, memanggil validator, dan memeriksa hasilnya tanpa me-mount pohon komponen.

## 04 — DSLilize

Jika data adalah state, pertanyaan berikutnya menjadi wajar: mengapa halamannya sendiri harus berupa JSX yang dirangkai manual?

HX menyertakan paket kedua, \`@hxbl/page\`, yang mendeskripsikan halaman sebagai **pohon data biasa yang mudah dibaca**. Halaman terlihat seperti halaman itu sendiri:

\`\`\`ts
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
\`\`\`

Nama-nama yang sudah Anda kenal dari pustaka komponen — \`$model\`, \`$field\`, \`$visible\`, \`$disabled\`, \`$check\`, \`$change\` — bekerja pada level pohon. Konstruktor mengembalikan objek biasa dan tidak pernah merender apa pun sendiri. Runtime memvalidasi pohon dan merendernya melalui komponen \`@hxbl/components\` asli yang sama.

"DSLilize" adalah kata kerja yang kami gunakan untuk ini: mengubah halaman menjadi deskripsi yang mudah dibaca dan dapat diserialisasi. Ini tetap TypeScript, tetap diperiksa oleh compiler, tetap React di baliknya — tetapi lapisan komposisinya berupa data.

Mengapa itu penting?

- **Halaman terbaca seperti hasilnya.** Tata letak, field, tabel, dan aksi terlihat dalam satu pohon bertingkat alih-alih tersebar di berbagai file komponen.
- **Seluruh halaman berbagi satu model.** Pengikatan, validasi, state reaktif, dan aksi diwariskan dari root.
- **Dapat diperiksa sebagai data.** Karena pohonnya berupa objek biasa, tooling dapat menelusurinya, memvalidasinya, atau menghasilkannya.
- **Dirancang untuk dibaca oleh alat.** Karena pohonnya berupa data biasa, pohon itu dapat diperiksa, divalidasi, diserialisasi, atau dihasilkan — termasuk oleh agen AI. Bagian berikutnya menjelaskan cara kerjanya.

Kami tidak akan berargumen bahwa setiap aplikasi harus menulis halaman sebagai pohon. \`@hxbl/components\` tetap pustaka komponen React biasa, dan DSL memiliki escape hatch (\`hxc\` / \`rc\`) untuk komponen React atau tag native apa pun. Namun untuk halaman perusahaan yang padat formulir dan padat tabel, mendeskripsikan halaman sebagai data menghilangkan satu lapisan perekat lagi.

## Dari desainer atau BA ke produksi, tanpa menulis ulang

Salah satu serah terima termahal dalam tim perangkat lunak perusahaan terjadi antara orang-orang yang memahami halaman bisnis dan orang-orang yang mengimplementasikannya.

Analis bisnis atau desainer tahu apa yang harus berisi layar pesanan: field mana yang berpasangan, field mana yang read-only setelah dikirim, bagaimana tabel terletak di bawah formulir, aksi mana yang membuka dialog konfirmasi, pesan validasi apa yang muncul saat nama pelanggan terlalu pendek. Mereka mengungkapkannya dalam tiket, frame Figma, spreadsheet, atau rapat. Seorang pengembang lalu menerjemahkannya ke React: pohon komponen, state, handler, validasi, overlay. Persyaratan berubah, frame Figma berubah, tiket diperbarui — dan implementasi React diterjemahkan lagi. Setiap langkah penerjemahan kehilangan detail, dan orang-orang yang peduli pada aturan bisnis tidak dapat membaca kode tempat aturan tersebut berada.

HX mengubah medium serah terima itu.

Karena halaman adalah pohon biasa dari node yang terdokumentasi, desainer atau BA dapat mendeskripsikannya secara langsung — dengan tangan, dengan mengedit artefak design JSON, atau dengan asisten AI yang membaca kosakata yang sudah dikirim. Mereka bekerja dengan konsep yang sama yang digunakan implementasi: \`flex.vertical\`, \`grid.c12\`, \`input\` dengan \`$label\`, \`table\` dengan definisi kolom, \`button\` yang \`$events\`-nya membuka dialog. Hasilnya bukan mockup yang harus ditulis ulang nanti. Hasilnya adalah deskripsi halaman yang mudah dibaca yang sudah mengungkapkan struktur, label, tata letak, dan maksud interaksi.

Kemudian programmer mengambil pohon yang sama dan memperdalamnya di tempat:

- mengikat \`$model\` root dan menambahkan path \`$field\`;
- menambahkan validasi \`$check\`, aturan \`$visible\` / \`$disabled\` / \`$readonly\`, dan monitor \`$change\`;
- memasang handler event nyata melalui \`$events\` dan API \`context\` (\`overlay\`, \`checks\`, \`language\`, \`theme\`);
- mengganti opsi placeholder dengan sumber dinamis, menghubungkan paginasi, menyambungkan overlay dan toast;
- menambahkan escape hatch \`hxc\` / \`rc\` di mana komponen React kustom diperlukan.

Tidak ada yang dibuang di antara kedua tahap tersebut. Diff antara "deskripsi BA" dan "halaman produksi" adalah logika bisnis itu sendiri — pengikatan, validasi, handler, data — bukan penulisan ulang dari artefak visual ke model pemrograman yang berbeda. Desainer tetap dapat membaca pohon itu setelah programmer selesai. BA dapat meninjau apakah aturan yang dimintanya benar-benar berada di tempat yang dimaksud. Ketika persyaratan berubah, perubahan terjadi di satu tempat yang mudah dibaca, dan \`validatePage(tree)\` melaporkan kesalahan struktural dengan path node yang tepat sebelum siapa pun membuka browser.

Pembagian kerja ini bukan tentang menggantikan desainer atau pengembang. Desainer tetap memiliki desain visual, nuansa interaksi, dan sistem desain; pengembang tetap memiliki arsitektur, aliran data, kinerja, dan kualitas produksi. Yang hilang adalah lapisan penerjemahan yang lossy antara "apa arti halaman" dan "apa halaman itu". Pohon halaman adalah keduanya. Itulah bagian yang selama ini hilang dari banyak tim perusahaan: deskripsi layar yang dibagi bersama dan dapat dieksekusi yang bertahan melewati serah terima dari bahasa bisnis ke kode produksi.


## Berorientasi AI sejak awal

Banyak pustaka sekarang menambahkan "dukungan AI" sebagai pembungkus tipis: sebuah prompt, halaman dokumentasi, mungkin server MCP. HX memperlakukan agen AI sebagai konsumen utama dari arsitektur yang sama, karena empat gagasan di atas sudah menghasilkan sesuatu yang sangat cocok dikerjakan agen: **kosakata yang terbatas dan pohon data yang dapat divalidasi sebelum dirender.**

Lapisan yang menghadap AI dikirim di dalam \`@hxbl/page\` sebagai satu aset JSON, yang diekspor di \`@hxbl/page/ai/vocabulary.json\`. Ini bukan prosa dokumentasi yang dihasilkan setelah fakta; ini adalah kontrak yang dijadikan acuan pengujian. Isinya:

- **\`nodes\`** — setiap node halaman dan pabrik, field, tipe, default, aturan validasi, dan aturan konten yang tepat.
- **\`guide\`** — cara membaca pohon: bentuk node, grup DOM, propagasi \`$model\`, templat overlay, dan referensi.
- **\`patterns\`** — resep berbentuk tugas ("saat Anda membutuhkan X, gabungkan node seperti ini"), termasuk alur kerja end-to-end dari permintaan pengguna hingga halaman yang terverifikasi: kalibrasi audiens, ajukan pertanyaan klarifikasi dengan default, tulis design JSON terstruktur terlebih dahulu, turunkan model ERO dan pohon halaman, tangani state loading/kosong/error serta aksesibilitas, lalu verifikasi hasil render secara visual di browser.
- **\`reference\`** — materi rujukan yang tepat: token, metrik spasi, aturan grid, semantik field, aturan model data, i18n, theming, perilaku runtime, dan API host native.
- **\`page_examples\`** — contoh lengkap yang memasangkan design JSON terstruktur dengan DSL halaman yang sudah divalidasi untuk halaman daftar, detail/edit, formulir pembuatan, dan dasbor.
- **\`skill_materialization\`** — panduan untuk mengubah pola dan entri referensi menjadi skill proyek host.

Di sampingnya, paket ini menyertakan checklist \`AGENTS.md\` yang memberi tahu agen agar membaca kosakata terlebih dahulu, mencantumkan jebakan yang paling mudah salah (\`gridColumnSpan\` hanya pada anak grid langsung, objek monitor untuk \`$visible\`/\`$disabled\` yang digerakkan model, aturan \`valueFormat\` tanggal/waktu, \`hxc\` vs \`rc\`, dan sebagainya), dan mendokumentasikan cara memverifikasi halaman.

Mengapa ini bekerja lebih baik daripada memberi agen pustaka komponen besar lalu berharap?

1. **Gramatikanya tertutup dan eksplisit.** Agen tidak perlu menebak apakah sebuah prop bernama \`paddingY\` atau \`paddingT\`, apakah sebuah nilai berupa token atau angka piksel, atau atribut \`data-hx-*\` mana yang dikelola pustaka. Kosakata mencantumkan field yang diterima dan nilai yang valid untuk setiap node.
2. **Halaman dapat diserialisasi.** Karena halaman adalah pohon objek biasa, agen dapat menghasilkan design JSON terstruktur, lalu mengubahnya menjadi pohon halaman, memvalidasinya, dan menjelaskan pilihannya. Bentuk di layar tetap sama dengan bentuk di data.
3. **Error terstruktur, bukan exception.** \`validatePage(tree)\` mengembalikan collector yang \`.result()\`-nya menghasilkan \`{valid, errors}\`; \`renderPage\` / \`renderRoot\` merender daftar bernomor \`Path=..., Message=...\` saat pohon tidak valid alih-alih membiarkan agen dengan layar kosong atau stack trace. Validasi aktif secara default di luar produksi dan dapat diaktifkan/dimatikan secara eksplisit.
4. **Runtime mengarahkan agen kembali ke sumber kebenaran.** Setiap validasi atau render mencatat pesan panduan khusus pengembangan yang menunjuk ke kosakata dan panduan agen (dapat dikonfigurasi melalui \`configHxPageAiGuidance\`), sehingga agen dapat menemukan kontrak dari halaman yang gagal alih-alih mencari di internet.
5. **Kosakatanya teruji, bukan sekadar aspirasional.** \`test/ai-spec.test.ts\` memastikan bahwa tabel field, field bersama, dan grup DOM tetap sinkron dengan node runtime, serta setiap pola berbentuk baik. Standar penerimaannya eksplisit: agen harus dapat menggunakan setiap node dengan benar, menemukan kemampuan native, menata halaman tanpa trial and error, dan mengikuti alur kerja pengiriman hanya dari \`vocabulary.json\`.

Pengikatan bekerja ke arah yang sama. \`$model\` dan \`$field\` adalah string yang membawa path ke objek biasa (\`order.customer\`, \`items.[0].quantity\`), sehingga agen dapat membaca dan menulis model yang sama dengan operasi JSON biasa, dan setiap komponen yang terikat ke path memperbarui diri. Kosakata bersama di \`@hxbl/components\`, \`@hxbl/data\`, dan \`@hxbl/page\` berarti agen mempelajari aturannya sekali dan menerapkannya ke input, tabel, pemilih, kontainer tata letak, dan overlay dengan cara yang sama.

Ini tidak berarti halaman HX "dihasilkan AI" atau agen menggantikan pengembang. Ini berarti pustaka ini mengekspos kontrak yang dapat dibaca mesin, validasi deterministik, dan sekumpulan kecil primitif yang dapat dikomposisikan alih-alih menyembunyikan perilaku di balik konvensi komponen implisit. Itu juga berguna bagi manusia yang membaca basis kode yang tidak familiar — kosakata yang sama yang memungkinkan agen membangun halaman dengan benar adalah yang membuat pohon halaman mudah dibaca oleh rekan tim baru.


## Styling tanpa perkelahian

State React bukan satu-satunya tempat pustaka komponen menciptakan gesekan. Styling adalah yang lainnya.

HX tidak menggunakan CSS-in-JS. Komponen merender DOM biasa dan mengekspos permukaan styling-nya melalui atribut \`data-hx-*\`:

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

State seperti hover, focus, active, disabled, dan checked juga berupa atribut, sehingga CSS bereaksi terhadap state secara native — aturan yang sama mencakup fokus mouse dan fokus keyboard.

Dua keputusan lain membuat override menjadi membosankan:

- **Custom property per slot.** Setiap nilai visual adalah custom property \`--hx-*\`. Restyling biasanya berarti mendefinisikan ulang token atau slot (\`--hx-button-font-family\`, \`--hx-bg-color-this-default\`) alih-alih berkelahi dengan rantai spesifisitas.
- **Satu cascade layer.** Setiap stylesheet HX berada di \`@layer hx\`. CSS aplikasi tanpa layer selalu menang terlepas dari spesifisitas — tanpa \`!important\`, tanpa trik \`:where()\`, tanpa perlombaan senjata pada waktu pembuatan kode.

Pustaka ini juga hanya me-reset apa yang dimilikinya: \`box-sizing\` dan \`position: relative\` dibatasi ke \`[data-hx-root]\` / \`[data-hx-portal-root]\`, dan reset \`html\` / \`body\` bersifat opt-in. Menempatkan HX ke dalam aplikasi yang sudah ada tidak dapat diam-diam mengubah box model halaman host.

Pilihan-pilihan ini adalah bagian dari API. Jika Anda lebih suka prop \`sx\` dan objek gaya runtime, HX akan terasa beropini dan low-level. Jika Anda lebih suka CSS yang dapat diprediksi dan dapat dibaca di devtools, HX akan terasa melegakan.

## Apa yang disertakan

Stack ini saat ini mengirimkan tiga paket:

- **\`@hxbl/data\`** — model reaktif dengan event perubahan berbasis alamat-path dan tanpa dependensi runtime.
- **\`@hxbl/components\`** — komponen React: input dan input terformat, checkbox dan radio, select, pemilih tanggal-waktu multi-kalender, tombol dan action bar, primitif tata letak, panel, tab, tabel dan paginasi, overlay (dialog, drawer, alert, toast, popup), upload, tooltip, hook, dan utilitas. Sekitar 35 komponen, semuanya menggunakan kosakata prop yang sama, atribut \`data-hx-*\`, dan cascade layer.
- **\`@hxbl/page\`** — DSL halaman, validasi runtime, constructor overlay dan tata letak, plus kosakata AI.

Beberapa fitur layak disebut khusus:

- **Pemilih tanggal-waktu multi-kalender.** Selain kalender Gregorian, pemilih mendukung penyedia kalender seperti era Jepang, Buddha, Tionghoa, Ibrani, Etiopia, Islam, dan Persia, dengan header, nama bulan, dan penanganan era per kalender. Setiap penyedia diaktifkan secara eksplisit, dan navigasi keyboard serta pointer berbagi satu state highlight sehingga mouse tidak pernah memiliki jalur interaksi yang tidak dimiliki keyboard.
- **Tabel yang terikat ke model.** Array baris, definisi kolom, dan sel terikat melalui mekanisme \`$field\` yang sama dengan input. Mengedit field di formulir dan menampilkannya di panel atau tabel lain tidak memerlukan kode sinkronisasi.
- **Token desain bertipe.** Prop menggunakan union token (\`paddingX="md"\`, \`color="primary"\`, \`borderRadius="md"\`) yang memetakan 1:1 ke CSS custom property. Nilai piksel ad-hoc melalui \`style\`, bukan melalui API token.
- **Saluran event berlingkup penyedia.** Popup, select, pemilih, upload, dan aksi berkomunikasi secara internal melalui event emitter berlingkup alih-alih mengangkat state ke provider root.

## Trade-off

HX bukan pengganti langsung pustaka komponen terkontrol, dan memang tidak berusaha menjadi. Mengadopsinya berarti mengadopsi opininya:

- **Modelnya beropini.** HX mengirimkan lapisan data dan gaya pengikatannya sendiri. Jika aplikasi Anda sudah memiliki kontainer state yang Anda sukai, HX tidak terpasang ke dalamnya seperti pustaka formulir.
- **Model hidup di luar siklus render React.** Memutasi model tidak dengan sendirinya me-render ulang pohon; komponen berlangganan ke path secara eksplisit. Inilah yang membuat pembaruan tertarget dan logika dapat diuji, tetapi ini adalah model mental yang berbeda dari \`useState\`.
- **CSS adalah bagian dari API.** Restyling berarti menulis CSS terhadap atribut dan custom property yang terdokumentasi. Tidak ada prop styling JavaScript sebagai cadangan.
- **Ekosistemnya masih muda.** HX berada di versi 0.1.x. Permukaan komponennya substansial, tetapi komunitas dan integrasi pihak ketiga masih terbentuk.
- **Ini stack penuh, bukan paket widget.** Keempat gagasan lebih berguna jika digabungkan daripada terpisah. Jika Anda hanya membutuhkan tombol, ekosistem yang lebih besar mungkin menjadi pilihan yang lebih baik.

Lisensinya juga layak dibaca sebelum mengadopsi: penggunaan nonkomersial dilisensikan dengan ketentuan MIT, sedangkan penggunaan komersial memerlukan registrasi dan sertifikasi gratis per proyek. Registrasi komersial gratis; lihat \`LICENSE\` di repositori untuk ketentuan yang tepat.

## Untuk siapa?

HX dibangun untuk tim yang menulis aplikasi internal padat data di React: manajemen pesanan, formulir back-office, tabel yang dapat dikonfigurasi, alur kerja bertahap, dan halaman yang menggabungkan model, validasi, aksi, dan overlay. HX juga merupakan eksperimen tentang seperti apa pustaka komponen ketika lapisan data, kontrak pengikatan, dan deskripsi halaman dirancang bersama alih-alih ditempelkan di tiga pustaka terpisah.

HX juga untuk tim di mana desainer, analis bisnis, dan pengembang harus bekerja pada halaman perusahaan yang sama: pohon halaman dapat dibaca oleh ketiganya, dan pengembang dapat memperdalam apa yang dideskripsikan BA atau desainer alih-alih mulai kembali dari tangkapan layar.

Jika Anda pernah menyalin record ke state React hanya agar sebuah formulir dapat mengeditnya, menulis \`useEffect\` untuk menonaktifkan tombol berdasarkan sebuah field, atau berkelahi dengan \`!important\` untuk me-restyle komponen pihak ketiga, HX layak dilirik.

## Tautan

- **Landing page:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Dokumentasi:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (komponen):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL halaman):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`bagaimana-jika-data-adalah-state-halaman-adalah-dsl-dan-seluruh-stack-berorientasi-ai`,children:`Bagaimana jika data adalah state, halaman adalah DSL, dan seluruh stack berorientasi AI?`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`Tanpa salinan useState. Tanpa sinkronisasi useEffect. Tanpa plumbing useRef. Hanya model reaktif, pengikatan otomatis, DSL halaman — dan kosakata yang dapat dibaca agen AI.`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[`Juga diterbitkan di `,(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),`.`]})}),`
`,(0,t.jsx)(n.p,{children:`Sudah banyak pustaka komponen React. Sebagian dirancang dengan indah, sebagian memiliki ratusan komponen, sebagian menyertakan setiap primitif aksesibilitas yang Anda inginkan. Menambahkan satu lagi membutuhkan alasan yang lebih baik daripada "yang sudah ada tidak sesuai selera kami."`}),`
`,(0,t.jsxs)(n.p,{children:[`HX adalah jawaban kami atas pertanyaan itu: `,(0,t.jsx)(n.strong,{children:`data adalah state, dan halaman adalah DSL.`}),` HX ada karena satu alasan — `,(0,t.jsx)(n.strong,{children:`sebagian besar pustaka komponen React menyerahkan bagian yang sulit kepada aplikasi.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Mereka memberi Anda tombol, input, tabel, dan dialog. Lalu aplikasi harus memutuskan di mana data disimpan, bagaimana field formulir menjangkaunya, bagaimana pesan validasi mencapai field, bagaimana tombol nonaktif mengetahui formulir tidak valid, bagaimana tabel dan formulir tetap sinkron, dan bagaimana menjaga semuanya agar tidak berubah menjadi tumpukan hook `,(0,t.jsx)(n.code,{children:`useState`}),`, `,(0,t.jsx)(n.code,{children:`onChange`}),`, dan `,(0,t.jsx)(n.code,{children:`useEffect`}),`. Kode perekat itulah tempat sebagian besar aplikasi React perusahaan menghabiskan waktu — dan tempat sebagian besar bug mereka bersembunyi.`]}),`
`,(0,t.jsx)(n.p,{children:`HX mengambil sikap atas pertanyaan itu alih-alih membiarkannya terbuka. HX bukan sekadar kumpulan widget; HX adalah tumpukan kecil dari empat gagasan yang saling terhubung:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Model Reaktif`}),` — lapisan data yang agnostik terhadap framework dengan event perubahan berbasis alamat-path.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Pengikatan Otomatis`}),` — komponen membaca dan menulis model melalui `,(0,t.jsx)(n.code,{children:`$model`}),` dan `,(0,t.jsx)(n.code,{children:`$field`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`React Tanpa State`}),` — state bisnis hidup di model, bukan di komponen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — seluruh halaman dapat dideskripsikan sebagai pohon data yang mudah dibaca.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Keempat gagasan itulah alasan pustaka ini ada. Segala hal lainnya mengikuti dari sana — termasuk lapisan berorientasi AI: karena halaman adalah pohon data dengan kosakata yang sudah dikirim dan diuji, manusia atau agen dapat membuat dan memvalidasinya terhadap kontrak yang sama. Gagasan-gagasan itu juga mengubah cara tim perusahaan membagi pekerjaan: desainer atau analis bisnis dapat mendeskripsikan halaman dalam pohon yang sama yang nantinya diperdalam oleh programmer di tempat, tanpa menulis ulang.`}),`
`,(0,t.jsx)(n.h2,{id:`masalah-kode-perekat`,children:`Masalah kode perekat`}),`
`,(0,t.jsx)(n.p,{children:`Berikut adalah formulir React yang khas — pola yang telah ditulis setiap pengembang React ratusan kali:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Mulanya sederhana. Lalu Anda menambahkan pustaka formulir untuk menangani validasi, store bersama untuk menyinkronkan dua panel, derived state atau `,(0,t.jsx)(n.code,{children:`useEffect`}),` untuk menonaktifkan tombol saat field kosong, salinan data baris untuk tabel, dan aksi reset yang harus mengingat setiap field. Setiap salinan state adalah tempat lain di mana nilainya dapat melenceng.`]}),`
`,(0,t.jsx)(n.p,{children:`Semua ini bukan kritik terhadap React. Model komponen terkontrol React sederhana dan dapat diprediksi. Namun itu berarti setiap pustaka komponen yang dibangun di atasnya harus mengembalikan masalah pengkabelan yang sama kepada aplikasi.`}),`
`,(0,t.jsx)(n.p,{children:`HX menyelesaikannya di lapisan data.`}),`
`,(0,t.jsx)(n.h2,{id:`01--model-reaktif`,children:`01 — Model Reaktif`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` adalah model reaktif berbasis proxy dengan `,(0,t.jsx)(n.strong,{children:`event perubahan berbasis alamat-path`}),`. Anda membuat objek biasa, membungkusnya dengan `,(0,t.jsx)(n.code,{children:`reactive()`}),`, dan memutasinya seperti JavaScript biasa:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Event tersebut membawa path (`,(0,t.jsx)(n.code,{children:`customer.name`}),` atau `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), nilai lama, dan nilai baru. Wildcard juga berfungsi: `,(0,t.jsx)(n.code,{children:`customer.*`}),` memantau seluruh subtree, `,(0,t.jsx)(n.code,{children:`*`}),` memantau semuanya. Array juga reaktif, sehingga `,(0,t.jsx)(n.code,{children:`push`}),`, `,(0,t.jsx)(n.code,{children:`splice`}),`, `,(0,t.jsx)(n.code,{children:`sort`}),`, dan sejenisnya memancarkan perubahan.`]}),`
`,(0,t.jsx)(n.p,{children:`Tidak ada state React yang terlibat pada level ini. Model adalah store mutable yang dapat dibaca secara sinkron dari mana saja — handler event, fungsi validasi, service, pengujian — tanpa meminta nilai terkini kepada React.`}),`
`,(0,t.jsx)(n.h2,{id:`02--pengikatan-otomatis`,children:`02 — Pengikatan Otomatis`}),`
`,(0,t.jsx)(n.p,{children:`Komponen mengikat langsung ke model tersebut:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Tidak ada pasangan `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` yang perlu ditulis. Mengetik di input menulis melalui proxy, dan setiap komponen yang berlangganan ke path itu akan diperbarui — apakah berada di sebelah input, di tab lain, di sel tabel, atau di toolbar yang bergantung padanya. Tidak diperlukan context bersama, event bus, atau render ulang induk; sinkronisasi antar komponen muncul secara alami dari sistem event model.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),` juga `,(0,t.jsx)(n.strong,{children:`diwariskan ke bawah pohon`}),`. Atur sekali pada sebuah kontainer dan turunannya hanya membutuhkan `,(0,t.jsx)(n.code,{children:`$field`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`State reaktif adalah bagian dari cerita pengikatan yang sama. `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, dan `,(0,t.jsx)(n.code,{children:`$readonly`}),` menerima boolean, fungsi, atau monitor `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` yang dievaluasi ulang saat path yang dipantau berubah. Sebuah tombol dapat bergantung pada `,(0,t.jsx)(n.code,{children:`customer.name`}),` yang tidak kosong; sebuah field dapat menjadi read-only saat `,(0,t.jsx)(n.code,{children:`order.locked`}),` berubah nilai. Validasi dideklarasikan dengan `,(0,t.jsx)(n.code,{children:`$check`}),` dan dijalankan melalui model reaktif yang sama.`]}),`
`,(0,t.jsx)(n.p,{children:`Hasilnya adalah satu model, satu gaya pengikatan, dan tanpa lapisan pengkabelan di antara keduanya.`}),`
`,(0,t.jsx)(n.h2,{id:`03--react-tanpa-state`,children:`03 — React Tanpa State`}),`
`,(0,t.jsxs)(n.p,{children:[`Inilah gagasan yang biasanya disalahpahami, jadi penting untuk tepat: `,(0,t.jsx)(n.strong,{children:`data adalah state`}),`.`]}),`
`,(0,t.jsxs)(n.p,{children:[`"React tanpa state" tidak berarti aplikasi React tidak memiliki state sama sekali. Artinya, `,(0,t.jsx)(n.strong,{children:`state bisnis tidak hidup di dalam state komponen`}),`. Model yang memilikinya. Komponen adalah perender kecil yang berlangganan ke path yang ditampilkannya dan menulis ke path yang dieditnya. `,(0,t.jsx)(n.code,{children:`useState`}),` React dicadangkan untuk hal-hal khusus UI seperti popup yang terbuka atau baris yang di-hover.`]}),`
`,(0,t.jsx)(n.p,{children:`Itu memiliki konsekuensi praktis:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`Formulir tidak menyimpan salinan record yang sedang diedit.`}),`
`,(0,t.jsx)(n.li,{children:`Tabel tidak menyimpan salinan baris yang direndernya.`}),`
`,(0,t.jsx)(n.li,{children:`Toolbar tidak perlu menerima prop yang di-drill melalui empat lapisan hanya untuk mengetahui apakah formulir valid.`}),`
`,(0,t.jsx)(n.li,{children:`Reset adalah mutasi model, bukan perjalanan melalui state lokal setiap komponen.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Pustaka ini tetap menggunakan React secara normal: pustaka ini adalah komponen React 18/19 biasa yang dirender oleh React, dengan hook dan context di mana implementasinya membutuhkannya. Perbedaannya adalah di mana sumber kebenaran berada. Model render React tidak berubah; komponen berlangganan ke path secara eksplisit dan hanya diperbarui saat path yang mereka pedulikan berubah.`}),`
`,(0,t.jsx)(n.p,{children:`Ini juga membuat model mudah diuji. Anda dapat memutasinya, memanggil validator, dan memeriksa hasilnya tanpa me-mount pohon komponen.`}),`
`,(0,t.jsx)(n.h2,{id:`04--dslilize`,children:`04 — DSLilize`}),`
`,(0,t.jsx)(n.p,{children:`Jika data adalah state, pertanyaan berikutnya menjadi wajar: mengapa halamannya sendiri harus berupa JSX yang dirangkai manual?`}),`
`,(0,t.jsxs)(n.p,{children:[`HX menyertakan paket kedua, `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`, yang mendeskripsikan halaman sebagai `,(0,t.jsx)(n.strong,{children:`pohon data biasa yang mudah dibaca`}),`. Halaman terlihat seperti halaman itu sendiri:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Nama-nama yang sudah Anda kenal dari pustaka komponen — `,(0,t.jsx)(n.code,{children:`$model`}),`, `,(0,t.jsx)(n.code,{children:`$field`}),`, `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$check`}),`, `,(0,t.jsx)(n.code,{children:`$change`}),` — bekerja pada level pohon. Konstruktor mengembalikan objek biasa dan tidak pernah merender apa pun sendiri. Runtime memvalidasi pohon dan merendernya melalui komponen `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` asli yang sama.`]}),`
`,(0,t.jsx)(n.p,{children:`"DSLilize" adalah kata kerja yang kami gunakan untuk ini: mengubah halaman menjadi deskripsi yang mudah dibaca dan dapat diserialisasi. Ini tetap TypeScript, tetap diperiksa oleh compiler, tetap React di baliknya — tetapi lapisan komposisinya berupa data.`}),`
`,(0,t.jsx)(n.p,{children:`Mengapa itu penting?`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Halaman terbaca seperti hasilnya.`}),` Tata letak, field, tabel, dan aksi terlihat dalam satu pohon bertingkat alih-alih tersebar di berbagai file komponen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Seluruh halaman berbagi satu model.`}),` Pengikatan, validasi, state reaktif, dan aksi diwariskan dari root.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Dapat diperiksa sebagai data.`}),` Karena pohonnya berupa objek biasa, tooling dapat menelusurinya, memvalidasinya, atau menghasilkannya.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Dirancang untuk dibaca oleh alat.`}),` Karena pohonnya berupa data biasa, pohon itu dapat diperiksa, divalidasi, diserialisasi, atau dihasilkan — termasuk oleh agen AI. Bagian berikutnya menjelaskan cara kerjanya.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Kami tidak akan berargumen bahwa setiap aplikasi harus menulis halaman sebagai pohon. `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` tetap pustaka komponen React biasa, dan DSL memiliki escape hatch (`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`) untuk komponen React atau tag native apa pun. Namun untuk halaman perusahaan yang padat formulir dan padat tabel, mendeskripsikan halaman sebagai data menghilangkan satu lapisan perekat lagi.`]}),`
`,(0,t.jsx)(n.h2,{id:`dari-desainer-atau-ba-ke-produksi-tanpa-menulis-ulang`,children:`Dari desainer atau BA ke produksi, tanpa menulis ulang`}),`
`,(0,t.jsx)(n.p,{children:`Salah satu serah terima termahal dalam tim perangkat lunak perusahaan terjadi antara orang-orang yang memahami halaman bisnis dan orang-orang yang mengimplementasikannya.`}),`
`,(0,t.jsx)(n.p,{children:`Analis bisnis atau desainer tahu apa yang harus berisi layar pesanan: field mana yang berpasangan, field mana yang read-only setelah dikirim, bagaimana tabel terletak di bawah formulir, aksi mana yang membuka dialog konfirmasi, pesan validasi apa yang muncul saat nama pelanggan terlalu pendek. Mereka mengungkapkannya dalam tiket, frame Figma, spreadsheet, atau rapat. Seorang pengembang lalu menerjemahkannya ke React: pohon komponen, state, handler, validasi, overlay. Persyaratan berubah, frame Figma berubah, tiket diperbarui — dan implementasi React diterjemahkan lagi. Setiap langkah penerjemahan kehilangan detail, dan orang-orang yang peduli pada aturan bisnis tidak dapat membaca kode tempat aturan tersebut berada.`}),`
`,(0,t.jsx)(n.p,{children:`HX mengubah medium serah terima itu.`}),`
`,(0,t.jsxs)(n.p,{children:[`Karena halaman adalah pohon biasa dari node yang terdokumentasi, desainer atau BA dapat mendeskripsikannya secara langsung — dengan tangan, dengan mengedit artefak design JSON, atau dengan asisten AI yang membaca kosakata yang sudah dikirim. Mereka bekerja dengan konsep yang sama yang digunakan implementasi: `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`, `,(0,t.jsx)(n.code,{children:`grid.c12`}),`, `,(0,t.jsx)(n.code,{children:`input`}),` dengan `,(0,t.jsx)(n.code,{children:`$label`}),`, `,(0,t.jsx)(n.code,{children:`table`}),` dengan definisi kolom, `,(0,t.jsx)(n.code,{children:`button`}),` yang `,(0,t.jsx)(n.code,{children:`$events`}),`-nya membuka dialog. Hasilnya bukan mockup yang harus ditulis ulang nanti. Hasilnya adalah deskripsi halaman yang mudah dibaca yang sudah mengungkapkan struktur, label, tata letak, dan maksud interaksi.`]}),`
`,(0,t.jsx)(n.p,{children:`Kemudian programmer mengambil pohon yang sama dan memperdalamnya di tempat:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`mengikat `,(0,t.jsx)(n.code,{children:`$model`}),` root dan menambahkan path `,(0,t.jsx)(n.code,{children:`$field`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`menambahkan validasi `,(0,t.jsx)(n.code,{children:`$check`}),`, aturan `,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),`, dan monitor `,(0,t.jsx)(n.code,{children:`$change`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`memasang handler event nyata melalui `,(0,t.jsx)(n.code,{children:`$events`}),` dan API `,(0,t.jsx)(n.code,{children:`context`}),` (`,(0,t.jsx)(n.code,{children:`overlay`}),`, `,(0,t.jsx)(n.code,{children:`checks`}),`, `,(0,t.jsx)(n.code,{children:`language`}),`, `,(0,t.jsx)(n.code,{children:`theme`}),`);`]}),`
`,(0,t.jsx)(n.li,{children:`mengganti opsi placeholder dengan sumber dinamis, menghubungkan paginasi, menyambungkan overlay dan toast;`}),`
`,(0,t.jsxs)(n.li,{children:[`menambahkan escape hatch `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` di mana komponen React kustom diperlukan.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Tidak ada yang dibuang di antara kedua tahap tersebut. Diff antara "deskripsi BA" dan "halaman produksi" adalah logika bisnis itu sendiri — pengikatan, validasi, handler, data — bukan penulisan ulang dari artefak visual ke model pemrograman yang berbeda. Desainer tetap dapat membaca pohon itu setelah programmer selesai. BA dapat meninjau apakah aturan yang dimintanya benar-benar berada di tempat yang dimaksud. Ketika persyaratan berubah, perubahan terjadi di satu tempat yang mudah dibaca, dan `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` melaporkan kesalahan struktural dengan path node yang tepat sebelum siapa pun membuka browser.`]}),`
`,(0,t.jsx)(n.p,{children:`Pembagian kerja ini bukan tentang menggantikan desainer atau pengembang. Desainer tetap memiliki desain visual, nuansa interaksi, dan sistem desain; pengembang tetap memiliki arsitektur, aliran data, kinerja, dan kualitas produksi. Yang hilang adalah lapisan penerjemahan yang lossy antara "apa arti halaman" dan "apa halaman itu". Pohon halaman adalah keduanya. Itulah bagian yang selama ini hilang dari banyak tim perusahaan: deskripsi layar yang dibagi bersama dan dapat dieksekusi yang bertahan melewati serah terima dari bahasa bisnis ke kode produksi.`}),`
`,(0,t.jsx)(n.h2,{id:`berorientasi-ai-sejak-awal`,children:`Berorientasi AI sejak awal`}),`
`,(0,t.jsxs)(n.p,{children:[`Banyak pustaka sekarang menambahkan "dukungan AI" sebagai pembungkus tipis: sebuah prompt, halaman dokumentasi, mungkin server MCP. HX memperlakukan agen AI sebagai konsumen utama dari arsitektur yang sama, karena empat gagasan di atas sudah menghasilkan sesuatu yang sangat cocok dikerjakan agen: `,(0,t.jsx)(n.strong,{children:`kosakata yang terbatas dan pohon data yang dapat divalidasi sebelum dirender.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Lapisan yang menghadap AI dikirim di dalam `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` sebagai satu aset JSON, yang diekspor di `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),`. Ini bukan prosa dokumentasi yang dihasilkan setelah fakta; ini adalah kontrak yang dijadikan acuan pengujian. Isinya:`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — setiap node halaman dan pabrik, field, tipe, default, aturan validasi, dan aturan konten yang tepat.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — cara membaca pohon: bentuk node, grup DOM, propagasi `,(0,t.jsx)(n.code,{children:`$model`}),`, templat overlay, dan referensi.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — resep berbentuk tugas ("saat Anda membutuhkan X, gabungkan node seperti ini"), termasuk alur kerja end-to-end dari permintaan pengguna hingga halaman yang terverifikasi: kalibrasi audiens, ajukan pertanyaan klarifikasi dengan default, tulis design JSON terstruktur terlebih dahulu, turunkan model ERO dan pohon halaman, tangani state loading/kosong/error serta aksesibilitas, lalu verifikasi hasil render secara visual di browser.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — materi rujukan yang tepat: token, metrik spasi, aturan grid, semantik field, aturan model data, i18n, theming, perilaku runtime, dan API host native.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — contoh lengkap yang memasangkan design JSON terstruktur dengan DSL halaman yang sudah divalidasi untuk halaman daftar, detail/edit, formulir pembuatan, dan dasbor.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — panduan untuk mengubah pola dan entri referensi menjadi skill proyek host.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Di sampingnya, paket ini menyertakan checklist `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` yang memberi tahu agen agar membaca kosakata terlebih dahulu, mencantumkan jebakan yang paling mudah salah (`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` hanya pada anak grid langsung, objek monitor untuk `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),` yang digerakkan model, aturan `,(0,t.jsx)(n.code,{children:`valueFormat`}),` tanggal/waktu, `,(0,t.jsx)(n.code,{children:`hxc`}),` vs `,(0,t.jsx)(n.code,{children:`rc`}),`, dan sebagainya), dan mendokumentasikan cara memverifikasi halaman.`]}),`
`,(0,t.jsx)(n.p,{children:`Mengapa ini bekerja lebih baik daripada memberi agen pustaka komponen besar lalu berharap?`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Gramatikanya tertutup dan eksplisit.`}),` Agen tidak perlu menebak apakah sebuah prop bernama `,(0,t.jsx)(n.code,{children:`paddingY`}),` atau `,(0,t.jsx)(n.code,{children:`paddingT`}),`, apakah sebuah nilai berupa token atau angka piksel, atau atribut `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` mana yang dikelola pustaka. Kosakata mencantumkan field yang diterima dan nilai yang valid untuk setiap node.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Halaman dapat diserialisasi.`}),` Karena halaman adalah pohon objek biasa, agen dapat menghasilkan design JSON terstruktur, lalu mengubahnya menjadi pohon halaman, memvalidasinya, dan menjelaskan pilihannya. Bentuk di layar tetap sama dengan bentuk di data.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Error terstruktur, bukan exception.`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` mengembalikan collector yang `,(0,t.jsx)(n.code,{children:`.result()`}),`-nya menghasilkan `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),`; `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` merender daftar bernomor `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` saat pohon tidak valid alih-alih membiarkan agen dengan layar kosong atau stack trace. Validasi aktif secara default di luar produksi dan dapat diaktifkan/dimatikan secara eksplisit.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Runtime mengarahkan agen kembali ke sumber kebenaran.`}),` Setiap validasi atau render mencatat pesan panduan khusus pengembangan yang menunjuk ke kosakata dan panduan agen (dapat dikonfigurasi melalui `,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`), sehingga agen dapat menemukan kontrak dari halaman yang gagal alih-alih mencari di internet.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Kosakatanya teruji, bukan sekadar aspirasional.`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` memastikan bahwa tabel field, field bersama, dan grup DOM tetap sinkron dengan node runtime, serta setiap pola berbentuk baik. Standar penerimaannya eksplisit: agen harus dapat menggunakan setiap node dengan benar, menemukan kemampuan native, menata halaman tanpa trial and error, dan mengikuti alur kerja pengiriman hanya dari `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),`.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Pengikatan bekerja ke arah yang sama. `,(0,t.jsx)(n.code,{children:`$model`}),` dan `,(0,t.jsx)(n.code,{children:`$field`}),` adalah string yang membawa path ke objek biasa (`,(0,t.jsx)(n.code,{children:`order.customer`}),`, `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), sehingga agen dapat membaca dan menulis model yang sama dengan operasi JSON biasa, dan setiap komponen yang terikat ke path memperbarui diri. Kosakata bersama di `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),`, dan `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` berarti agen mempelajari aturannya sekali dan menerapkannya ke input, tabel, pemilih, kontainer tata letak, dan overlay dengan cara yang sama.`]}),`
`,(0,t.jsx)(n.p,{children:`Ini tidak berarti halaman HX "dihasilkan AI" atau agen menggantikan pengembang. Ini berarti pustaka ini mengekspos kontrak yang dapat dibaca mesin, validasi deterministik, dan sekumpulan kecil primitif yang dapat dikomposisikan alih-alih menyembunyikan perilaku di balik konvensi komponen implisit. Itu juga berguna bagi manusia yang membaca basis kode yang tidak familiar — kosakata yang sama yang memungkinkan agen membangun halaman dengan benar adalah yang membuat pohon halaman mudah dibaca oleh rekan tim baru.`}),`
`,(0,t.jsx)(n.h2,{id:`styling-tanpa-perkelahian`,children:`Styling tanpa perkelahian`}),`
`,(0,t.jsx)(n.p,{children:`State React bukan satu-satunya tempat pustaka komponen menciptakan gesekan. Styling adalah yang lainnya.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX tidak menggunakan CSS-in-JS. Komponen merender DOM biasa dan mengekspos permukaan styling-nya melalui atribut `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`State seperti hover, focus, active, disabled, dan checked juga berupa atribut, sehingga CSS bereaksi terhadap state secara native — aturan yang sama mencakup fokus mouse dan fokus keyboard.`}),`
`,(0,t.jsx)(n.p,{children:`Dua keputusan lain membuat override menjadi membosankan:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Custom property per slot.`}),` Setiap nilai visual adalah custom property `,(0,t.jsx)(n.code,{children:`--hx-*`}),`. Restyling biasanya berarti mendefinisikan ulang token atau slot (`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`, `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`) alih-alih berkelahi dengan rantai spesifisitas.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Satu cascade layer.`}),` Setiap stylesheet HX berada di `,(0,t.jsx)(n.code,{children:`@layer hx`}),`. CSS aplikasi tanpa layer selalu menang terlepas dari spesifisitas — tanpa `,(0,t.jsx)(n.code,{children:`!important`}),`, tanpa trik `,(0,t.jsx)(n.code,{children:`:where()`}),`, tanpa perlombaan senjata pada waktu pembuatan kode.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Pustaka ini juga hanya me-reset apa yang dimilikinya: `,(0,t.jsx)(n.code,{children:`box-sizing`}),` dan `,(0,t.jsx)(n.code,{children:`position: relative`}),` dibatasi ke `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),`, dan reset `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` bersifat opt-in. Menempatkan HX ke dalam aplikasi yang sudah ada tidak dapat diam-diam mengubah box model halaman host.`]}),`
`,(0,t.jsxs)(n.p,{children:[`Pilihan-pilihan ini adalah bagian dari API. Jika Anda lebih suka prop `,(0,t.jsx)(n.code,{children:`sx`}),` dan objek gaya runtime, HX akan terasa beropini dan low-level. Jika Anda lebih suka CSS yang dapat diprediksi dan dapat dibaca di devtools, HX akan terasa melegakan.`]}),`
`,(0,t.jsx)(n.h2,{id:`apa-yang-disertakan`,children:`Apa yang disertakan`}),`
`,(0,t.jsx)(n.p,{children:`Stack ini saat ini mengirimkan tiga paket:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — model reaktif dengan event perubahan berbasis alamat-path dan tanpa dependensi runtime.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — komponen React: input dan input terformat, checkbox dan radio, select, pemilih tanggal-waktu multi-kalender, tombol dan action bar, primitif tata letak, panel, tab, tabel dan paginasi, overlay (dialog, drawer, alert, toast, popup), upload, tooltip, hook, dan utilitas. Sekitar 35 komponen, semuanya menggunakan kosakata prop yang sama, atribut `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`, dan cascade layer.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — DSL halaman, validasi runtime, constructor overlay dan tata letak, plus kosakata AI.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Beberapa fitur layak disebut khusus:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Pemilih tanggal-waktu multi-kalender.`}),` Selain kalender Gregorian, pemilih mendukung penyedia kalender seperti era Jepang, Buddha, Tionghoa, Ibrani, Etiopia, Islam, dan Persia, dengan header, nama bulan, dan penanganan era per kalender. Setiap penyedia diaktifkan secara eksplisit, dan navigasi keyboard serta pointer berbagi satu state highlight sehingga mouse tidak pernah memiliki jalur interaksi yang tidak dimiliki keyboard.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tabel yang terikat ke model.`}),` Array baris, definisi kolom, dan sel terikat melalui mekanisme `,(0,t.jsx)(n.code,{children:`$field`}),` yang sama dengan input. Mengedit field di formulir dan menampilkannya di panel atau tabel lain tidak memerlukan kode sinkronisasi.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Token desain bertipe.`}),` Prop menggunakan union token (`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`, `,(0,t.jsx)(n.code,{children:`color="primary"`}),`, `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`) yang memetakan 1:1 ke CSS custom property. Nilai piksel ad-hoc melalui `,(0,t.jsx)(n.code,{children:`style`}),`, bukan melalui API token.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Saluran event berlingkup penyedia.`}),` Popup, select, pemilih, upload, dan aksi berkomunikasi secara internal melalui event emitter berlingkup alih-alih mengangkat state ke provider root.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`trade-off`,children:`Trade-off`}),`
`,(0,t.jsx)(n.p,{children:`HX bukan pengganti langsung pustaka komponen terkontrol, dan memang tidak berusaha menjadi. Mengadopsinya berarti mengadopsi opininya:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Modelnya beropini.`}),` HX mengirimkan lapisan data dan gaya pengikatannya sendiri. Jika aplikasi Anda sudah memiliki kontainer state yang Anda sukai, HX tidak terpasang ke dalamnya seperti pustaka formulir.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Model hidup di luar siklus render React.`}),` Memutasi model tidak dengan sendirinya me-render ulang pohon; komponen berlangganan ke path secara eksplisit. Inilah yang membuat pembaruan tertarget dan logika dapat diuji, tetapi ini adalah model mental yang berbeda dari `,(0,t.jsx)(n.code,{children:`useState`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS adalah bagian dari API.`}),` Restyling berarti menulis CSS terhadap atribut dan custom property yang terdokumentasi. Tidak ada prop styling JavaScript sebagai cadangan.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ekosistemnya masih muda.`}),` HX berada di versi 0.1.x. Permukaan komponennya substansial, tetapi komunitas dan integrasi pihak ketiga masih terbentuk.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ini stack penuh, bukan paket widget.`}),` Keempat gagasan lebih berguna jika digabungkan daripada terpisah. Jika Anda hanya membutuhkan tombol, ekosistem yang lebih besar mungkin menjadi pilihan yang lebih baik.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Lisensinya juga layak dibaca sebelum mengadopsi: penggunaan nonkomersial dilisensikan dengan ketentuan MIT, sedangkan penggunaan komersial memerlukan registrasi dan sertifikasi gratis per proyek. Registrasi komersial gratis; lihat `,(0,t.jsx)(n.code,{children:`LICENSE`}),` di repositori untuk ketentuan yang tepat.`]}),`
`,(0,t.jsx)(n.h2,{id:`untuk-siapa`,children:`Untuk siapa?`}),`
`,(0,t.jsx)(n.p,{children:`HX dibangun untuk tim yang menulis aplikasi internal padat data di React: manajemen pesanan, formulir back-office, tabel yang dapat dikonfigurasi, alur kerja bertahap, dan halaman yang menggabungkan model, validasi, aksi, dan overlay. HX juga merupakan eksperimen tentang seperti apa pustaka komponen ketika lapisan data, kontrak pengikatan, dan deskripsi halaman dirancang bersama alih-alih ditempelkan di tiga pustaka terpisah.`}),`
`,(0,t.jsx)(n.p,{children:`HX juga untuk tim di mana desainer, analis bisnis, dan pengembang harus bekerja pada halaman perusahaan yang sama: pohon halaman dapat dibaca oleh ketiganya, dan pengembang dapat memperdalam apa yang dideskripsikan BA atau desainer alih-alih mulai kembali dari tangkapan layar.`}),`
`,(0,t.jsxs)(n.p,{children:[`Jika Anda pernah menyalin record ke state React hanya agar sebuah formulir dapat mengeditnya, menulis `,(0,t.jsx)(n.code,{children:`useEffect`}),` untuk menonaktifkan tombol berdasarkan sebuah field, atau berkelahi dengan `,(0,t.jsx)(n.code,{children:`!important`}),` untuk me-restyle komponen pihak ketiga, HX layak dilirik.`]}),`
`,(0,t.jsx)(n.h2,{id:`tautan`,children:`Tautan`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Landing page:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Dokumentasi:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (komponen):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (DSL halaman):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};