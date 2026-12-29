# Bagaimana jika data ialah keadaan, halaman ialah DSL, dan keseluruhan tindanan berorientasikan AI?

*Tiada salinan useState. Tiada penyegerakan useEffect. Tiada saluran paip useRef. Hanya model reaktif, pengikatan automatik, DSL halaman — dan perbendaharaan kata yang boleh dibaca ejen AI.*

*Juga diterbitkan di [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Sudah ada banyak pustaka komponen React. Sesetengahnya direka dengan cantik, sesetengahnya mempunyai ratusan komponen, sesetengahnya membawa setiap primitif kebolehaksesan yang anda mahukan. Menambah satu lagi memerlukan sebab yang lebih baik daripada "yang sedia ada tidak sepadan dengan citarasa kami."

HX ialah jawapan kami kepada soalan itu: **data ialah keadaan, dan halaman ialah DSL.** Ia wujud atas satu sebab — **kebanyakan pustaka komponen React menyerahkan bahagian sukar kepada aplikasi.**

Mereka beri anda butang, input, jadual dan dialog. Kemudian aplikasi perlu memutuskan di mana data disimpan, bagaimana medan borang mencapainya, bagaimana mesej pengesahan mencapai medan, bagaimana butang yang dilumpuhkan tahu borang tidak sah, bagaimana jadual dan borang kekal selari, dan bagaimana mengelakkan keseluruhannya daripada menjadi longgokan cangkuk `useState`, `onChange` dan `useEffect`. Kod pelekat itulah tempat kebanyakan aplikasi React perusahaan menghabiskan masa mereka — dan tempat kebanyakan pepijat mereka tinggal.

HX mengambil pendirian tentang soalan itu dan bukannya membiarkannya terbuka. Ia bukan sekadar set widget; ia ialah tindanan kecil empat idea yang bersambung:

1. **Model Reaktif** — lapisan data bebas rangka kerja dengan peristiwa perubahan beralamat laluan.
2. **Pengikatan Automatik** — komponen membaca dan menulis model melalui `$model` dan `$field`.
3. **React Tanpa Keadaan** — keadaan perniagaan tinggal dalam model, bukan dalam komponen.
4. **DSLilize** — keseluruhan halaman boleh diterangkan sebagai pokok data yang mudah dibaca.

Empat idea itu ialah sebab pustaka ini wujud. Segala-galanya yang lain mengikut daripadanya — termasuk lapisan berorientasikan AI: kerana halaman ialah pokok data dengan perbendaharaan kata yang dihantar dan diuji, manusia atau ejen boleh menjana dan mengesahkannya terhadap kontrak yang sama. Ia juga mengubah cara pasukan perusahaan membahagikan kerja: pereka atau penganalisis perniagaan boleh menerangkan halaman dalam pokok yang sama yang kemudiannya diperdalam oleh pengaturcara di tempatnya, tanpa menulis semula.

## Masalah kod pelekat

Ini borang React biasa — corak yang setiap pembangun React telah tulis seratus kali:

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

Ia bermula kecil. Kemudian anda menambah pustaka borang untuk mengendalikan pengesahan, stor bersama untuk menyegerakkan dua panel, keadaan terbitan atau `useEffect` untuk melumpuhkan butang apabila medan kosong, salinan data baris untuk jadual, dan tindakan set semula yang perlu mengingati setiap medan. Setiap salinan keadaan ialah tempat lain di mana nilai boleh tersasar.

Semua ini bukan kritikan terhadap React. Model komponen terkawal React adalah mudah dan boleh diramal. Tetapi ia bermakna setiap pustaka komponen yang dibina di atasnya perlu menyerahkan masalah pendawaian yang sama kembali kepada aplikasi.

HX menyelesaikannya dalam lapisan data.

## 01 — Model Reaktif

`@hxbl/data` ialah model reaktif berasaskan proksi dengan **peristiwa perubahan beralamat laluan**. Anda mencipta objek biasa, membalutnya dengan `reactive()`, dan mengubahnya seperti JavaScript biasa:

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

Peristiwa itu membawa laluan (`customer.name` atau `items.[0].quantity`), nilai lama dan nilai baharu. Kad liar juga berfungsi: `customer.*` memantau keseluruhan subpokok, `*` memantau semuanya. Tatasusunan juga reaktif, jadi `push`, `splice`, `sort` dan seumpamanya memancarkan perubahan.

Tiada keadaan React terlibat pada peringkat ini. Model ialah stor bolehubah yang boleh dibaca secara segerak dari mana-mana — pengendali peristiwa, fungsi pengesahan, perkhidmatan, ujian — tanpa meminta nilai semasa daripada React.

## 02 — Pengikatan Automatik

Komponen mengikat terus kepada model itu:

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

Tiada pasangan `value` / `onChange` untuk ditulis. Menaip dalam input menulis melalui proksi, dan setiap komponen yang melanggan laluan itu dikemas kini — sama ada ia berada di sebelah input, dalam tab lain, dalam sel jadual, atau dalam bar alat yang bergantung kepadanya. Tiada konteks bersama, bas peristiwa atau render semula induk diperlukan; penyegerakan merentas komponen terbit daripada sistem peristiwa model.

`$model` juga **diwarisi ke bawah pokok**. Tetapkannya sekali pada bekas dan keturunan hanya memerlukan `$field`:

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

Keadaan reaktif adalah sebahagian daripada cerita pengikatan yang sama. `$visible`, `$disabled` dan `$readonly` menerima boolean, fungsi, atau pemantau `{on, handle}` yang menilai semula apabila laluan yang dipantau berubah. Butang boleh bergantung pada `customer.name` tidak kosong; medan boleh menjadi hanya-baca apabila `order.locked` bertukar. Pengesahan diisytiharkan dengan `$check` dan berjalan melalui model reaktif yang sama.

Hasilnya ialah satu model, satu gaya pengikatan, dan tiada lapisan pendawaian di antaranya.

## 03 — React Tanpa Keadaan

Inilah idea yang biasanya disalahertikan orang, jadi wajar bersikap tepat: **data ialah keadaan**.

"React tanpa keadaan" tidak bermaksud aplikasi React tiada keadaan sama sekali. Ia bermaksud **keadaan perniagaan tidak tinggal dalam keadaan komponen**. Model memilikinya. Komponen ialah perender kecil yang melanggan laluan yang dipaparkannya dan menulis ke laluan yang disuntingnya. `useState` React dikhaskan untuk kebimbangan UI sahaja seperti popup terbuka atau baris yang di-hover.

Itu mempunyai kesan praktikal:

- Borang tidak memegang salinan rekod yang sedang disunting.
- Jadual tidak memegang salinan baris yang direndernya.
- Bar alat tidak memerlukan prop digerudi melalui empat lapisan hanya untuk mengetahui sama ada borang sah.
- Set semula ialah mutasi model, bukan lawatan melalui keadaan tempatan setiap komponen.

Pustaka masih menggunakan React secara normal: ia ialah komponen React 18/19 biasa, dirender oleh React, dengan cangkuk dan konteks di mana pelaksanaan memerlukannya. Perbezaannya ialah di mana sumber kebenaran berada. Model render React tidak berubah; komponen melanggan laluan secara eksplisit dan mengemas kini hanya apabila laluan yang mereka pedulikan berubah.

Ini juga menjadikan model mudah diuji. Anda boleh mengubahnya, memanggil pengesah dan menegaskan hasilnya tanpa memasang pokok komponen.

## 04 — DSLilize

Jika data ialah keadaan, soalan seterusnya adalah semula jadi: mengapa halaman itu sendiri perlu JSX yang didawai tangan?

HX menghantar pakej kedua, `@hxbl/page`, yang menerangkan halaman sebagai **pokok data biasa yang mudah dibaca**. Halaman kelihatan seperti halaman:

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

Nama yang sama yang anda sudah kenali daripada pustaka komponen — `$model`, `$field`, `$visible`, `$disabled`, `$check`, `$change` — berfungsi pada peringkat pokok. Pembina mengembalikan objek biasa dan tidak pernah merender apa-apa sendiri. Masa jalan mengesahkan pokok itu dan merendernya melalui komponen `@hxbl/components` sebenar yang sama.

"DSLilize" ialah kata kerja yang kami gunakan untuk ini: menukar halaman menjadi penerangan yang mudah dibaca dan boleh bersiri. Ia masih TypeScript, masih disemak oleh pengkompil, masih React di bawahnya — tetapi lapisan komposisi ialah data.

Mengapa itu penting?

- **Halaman dibaca seperti hasilnya.** Susun atur, medan, jadual dan tindakan kelihatan dalam satu pokok berinden dan bukannya bertaburan merentas fail komponen.
- **Keseluruhan halaman berkongsi satu model.** Pengikatan, pengesahan, keadaan reaktif dan tindakan mewarisi daripada akar.
- **Ia boleh diperiksa sebagai data.** Kerana pokok itu ialah objek biasa, alat boleh menjelajahnya, mengesahkannya atau menjananya.
- **Ia direka untuk dibaca oleh alat.** Kerana pokok itu ialah data biasa, ia boleh diperiksa, disahkan, bersiri atau dijana — termasuk oleh ejen AI. Bahagian seterusnya menerangkan bagaimana itu berfungsi.

Kami tidak akan berhujah setiap aplikasi mesti menulis halaman sebagai pokok. `@hxbl/components` kekal sebagai pustaka komponen React biasa, dan DSL mempunyai pintu keluar (`hxc` / `rc`) untuk mana-mana komponen React atau tag asli. Tetapi untuk halaman perusahaan yang berat borang dan berat jadual, menerangkan halaman sebagai data membuang satu lagi lapisan pelekat.

## Daripada pereka atau BA ke produksi, tanpa tulis semula

Salah satu penyerahan tangan paling mahal dalam pasukan perisian perusahaan berlaku antara orang yang memahami halaman perniagaan dan orang yang melaksanakannya.

Penganalisis perniagaan atau pereka tahu apa yang patut terkandung dalam skrin pesanan: medan mana yang tergolong bersama, yang mana hanya-baca selepas penghantaran, bagaimana jadual berada di bawah borang, tindakan mana membuka dialog pengesahan, mesej pengesahan apa yang muncul apabila nama pelanggan terlalu pendek. Mereka menyatakannya dalam tiket, bingkai Figma, hamparan atau mesyuarat. Pembangun kemudian menterjemahkannya ke dalam React: pokok komponen, keadaan, pengendali, pengesahan, tindanan. Keperluan berubah, bingkai Figma berubah, tiket dikemas kini — dan pelaksanaan React diterjemah lagi. Setiap langkah terjemahan kehilangan butiran, dan orang yang mengambil peduli tentang peraturan perniagaan tidak boleh membaca kod di mana peraturan itu tinggal.

HX mengubah medium penyerahan tangan itu.

Kerana halaman ialah pokok biasa bagi nod yang didokumenkan, pereka atau BA boleh menerangkannya secara langsung — dengan tangan, dengan menyunting artifak JSON reka bentuk, atau dengan pembantu AI yang membaca perbendaharaan kata yang dihantar. Mereka bekerja dengan konsep yang sama yang digunakan oleh pelaksanaan: `flex.vertical`, `grid.c12`, `input` dengan `$label`, `table` dengan takrif lajur, `button` yang `$events`nya membuka dialog. Hasilnya bukan mockup yang perlu ditulis semula kemudian. Ia ialah penerangan halaman yang boleh dibaca yang sudah menyatakan struktur, label, susun atur dan niat interaksi.

Kemudian pengaturcara mengambil pokok yang sama dan memperdalamnya di tempatnya:

- ikat `$model` akar dan tambah laluan `$field`;
- tambah pengesahan `$check`, peraturan `$visible` / `$disabled` / `$readonly` dan pemantau `$change`;
- lampirkan pengendali peristiwa sebenar melalui `$events` dan API `context` (`overlay`, `checks`, `language`, `theme`);
- gantikan pilihan pemegang tempat dengan sumber dinamik, sambungkan penomboran, dawai tindanan dan toast;
- tambah pintu keluar `hxc` / `rc` di mana komponen React tersuai diperlukan.

Tiada apa-apa dibuang antara dua peringkat itu. Perbezaan antara "penerangan BA" dan "halaman produksi" ialah logik perniagaan itu sendiri — pengikatan, pengesahan, pengendali, data — dan bukan penulisan semula daripada artifak visual ke model pengaturcaraan yang berbeza. Pereka masih boleh membaca pokok itu selepas pengaturcara selesai. BA boleh menyemak sama ada peraturan yang mereka minta benar-benar berada di tempat yang mereka maksudkan. Apabila keperluan berubah, perubahan berlaku di satu tempat yang boleh dibaca, dan `validatePage(tree)` melaporkan kesilapan struktur dengan laluan nod yang tepat sebelum sesiapa membuka pelayar.

Pembahagian kerja ini bukan tentang menggantikan pereka atau pembangun. Pereka masih memiliki reka bentuk visual, nuansa interaksi dan sistem reka bentuk; pembangun masih memiliki seni bina, aliran data, prestasi dan kualiti produksi. Apa yang hilang ialah lapisan terjemahan yang lossy antara "apa maksud halaman" dan "apa halaman itu". Pokok halaman ialah kedua-duanya. Itulah bahagian yang banyak pasukan perusahaan telah terlepas pandang: penerangan skrin yang dikongsi dan boleh dilaksanakan yang bertahan melalui penyerahan tangan daripada bahasa perniagaan kepada kod produksi.


## Berorientasikan AI melalui reka bentuk

Banyak pustaka kini menambah "sokongan AI" sebagai pembalut nipis: prompt, halaman dokumen, mungkin pelayan MCP. HX memperlakukan ejen AI sebagai pengguna kelas pertama bagi seni bina yang sama, kerana empat idea di atas sudah menghasilkan sesuatu yang ejen luar biasa mahir mengendalikannya: **perbendaharaan kata terhingga dan pokok data yang boleh disahkan sebelum ia dirender.**

Lapisan yang menghadap AI dihantar dalam `@hxbl/page` sebagai satu aset JSON, dieksport di `@hxbl/page/ai/vocabulary.json`. Ia bukan prosa dokumentasi yang dijana selepas fakta; ia ialah kontrak yang diuji oleh ujian. Ia mengandungi:

- **`nodes`** — setiap nod halaman dan kilang tepat, medan, jenis, lalai, peraturan pengesahan dan peraturan kandungannya.
- **`guide`** — cara membaca pokok: bentuk nod, kumpulan DOM, penyebaran `$model`, templat tindanan dan rujukan.
- **`patterns`** — resipi berbentuk tugas ("apabila anda perlukan X, gabungkan nod seperti ini"), termasuk aliran kerja hujung ke hujung daripada permintaan pengguna kepada halaman yang disahkan: kalibrasi audiens, tanya soalan penjelas dengan lalai, tulis JSON reka bentuk berstruktur dahulu, terbitkan model ERO dan pokok halaman, liputi keadaan memuat/kosong/ralat dan kebolehaksesan, kemudian sahkan hasil yang dirender secara visual dalam pelayar.
- **`reference`** — bahan carian tepat: token, metrik jarak, peraturan grid, semantik medan, peraturan model data, i18n, temat, tingkah laku masa jalan dan API hos asli.
- **`page_examples`** — contoh lengkap yang memasangkan JSON reka bentuk berstruktur dengan DSL halaman yang disahkan untuk halaman senarai, butiran/sunting, borang cipta dan papan pemuka.
- **`skill_materialization`** — panduan untuk menukar corak dan entri rujukan menjadi kemahiran projek hos.

Di sampingnya, pakej menghantar senarai semak `AGENTS.md` yang memberitahu ejen supaya membaca perbendaharaan kata dahulu, menyenaraikan perangkap yang paling mudah disalahkan (`gridColumnSpan` hanya pada anak grid langsung, objek pemantau untuk `$visible`/`$disabled` yang dipacu model, peraturan `valueFormat` tarikh/masa, `hxc` vs `rc`, dan sebagainya), dan mendokumenkan cara mengesahkan halaman.

Mengapa ini berfungsi lebih baik daripada memberi ejen pustaka komponen besar dan berharap?

1. **Tatabahasa adalah tertutup dan eksplisit.** Ejen tidak perlu meneka sama ada prop ialah `paddingY` atau `paddingT`, sama ada nilai ialah token atau nombor piksel, atau atribut `data-hx-*` mana yang diuruskan pustaka. Perbendaharaan kata menyenaraikan medan yang diterima dan nilai sah untuk setiap nod.
2. **Halaman boleh bersiri.** Kerana halaman ialah pokok objek biasa, ejen boleh menghasilkan JSON reka bentuk berstruktur, kemudian menukarnya menjadi pokok halaman, mengesahkannya, dan menerangkan pilihannya. Bentuk di skrin kekal sebagai bentuk dalam data.
3. **Ralat adalah berstruktur, bukan pengecualian.** `validatePage(tree)` mengembalikan pengumpul yang `.result()`nya menghasilkan `{valid, errors}`; `renderPage` / `renderRoot` merender senarai `Path=..., Message=...` bernombor apabila pokok tidak sah dan bukannya membiarkan ejen dengan skrin kosong atau jejak tindanan. Pengesahan didayakan secara lalai di luar pengeluaran dan boleh ditogol secara eksplisit.
4. **Masa jalan menunjuk ejen kembali kepada sumber kebenaran.** Setiap pengesahan atau render mencatat mesej panduan khusus pembangunan yang menunjuk kepada perbendaharaan kata dan panduan ejen (boleh dikonfigurasi melalui `configHxPageAiGuidance`), jadi ejen boleh menemui kontrak daripada halaman yang gagal dan bukannya mencari di internet.
5. **Perbendaharaan kata diuji, bukan aspirasi.** `test/ai-spec.test.ts` menegaskan bahawa jadual medan, medan berkongsi dan kumpulan DOM kekal selari dengan nod masa jalan, dan setiap corak terbentuk dengan baik. Standard penerimaan adalah eksplisit: ejen mesti dapat menggunakan setiap nod dengan betul, menemui keupayaan asli, menyusun halaman tanpa cubaan dan ralat, dan mengikuti aliran kerja penghantaran daripada `vocabulary.json` sahaja.

Pengikatan berfungsi dalam arah yang sama. `$model` dan `$field` ialah rentetan yang membawa laluan ke dalam objek biasa (`order.customer`, `items.[0].quantity`), jadi ejen boleh membaca dan menulis model yang sama dengan operasi JSON biasa, dan setiap komponen yang terikat pada laluan mengemas kini dirinya. Perbendaharaan kata bersama merentas `@hxbl/components`, `@hxbl/data` dan `@hxbl/page` bermakna ejen mempelajari peraturan sekali dan menggunakannya pada input, jadual, pemilih, bekas susun atur dan tindanan sama.

Ini tidak bermakna halaman HX "dijana AI" atau ejen menggantikan pembangun. Ia bermakna pustaka mendedahkan kontrak boleh dibaca mesin, pengesahan deterministik dan set kecil primitif boleh disusun dan bukannya menyembunyikan tingkah laku di belakang konvensyen komponen implisit. Itu berguna untuk manusia yang membaca pangkalan kod tidak biasa juga — perbendaharaan kata yang sama yang membolehkan ejen membina halaman dengan betul ialah yang menjadikan pokok halaman boleh dibaca oleh rakan sepasukan baharu.


## Gaya tanpa bergaduh

Keadaan React bukan satu-satunya tempat pustaka komponen mencipta geseran. Gaya ialah satu lagi.

HX tidak menggunakan CSS-in-JS. Komponen merender DOM biasa dan mendedahkan permukaan gaya mereka melalui atribut `data-hx-*`:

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

Keadaan seperti hover, fokus, aktif, lumpuh dan bertanda juga ialah atribut, jadi CSS bertindak balas terhadap keadaan secara asli — peraturan yang sama meliputi fokus tetikus dan fokus papan kekunci.

Dua lagi keputusan menjadikan pengatasan membosankan:

- **Sifat tersuai slot.** Setiap nilai visual ialah sifat tersuai `--hx-*`. Menggaya semula biasanya bermakna mentakrifkan semula token atau slot (`--hx-button-font-family`, `--hx-bg-color-this-default`) dan bukannya bergelut dengan rantaian kekhususan.
- **Satu lapisan lata.** Setiap helaian gaya HX tinggal dalam `@layer hx`. CSS aplikasi tanpa lapisan sentiasa menang tanpa mengira kekhususan — tiada `!important`, tiada helah `:where()`, tiada perlumbaan senjata masa penjanaan kod.

Pustaka juga hanya menetapkan semula apa yang dimilikinya: `box-sizing` dan `position: relative` berskop kepada `[data-hx-root]` / `[data-hx-portal-root]`, dan tetapan semula `html` / `body` dipilih masuk. Meletakkan HX dalam aplikasi sedia ada tidak boleh mengubah model kotak halaman hos secara senyap.

Pilihan ini adalah sebahagian daripada API. Jika anda lebih suka prop `sx` dan objek gaya masa jalan, HX akan terasa berpendirian dan peringkat rendah. Jika anda lebih suka CSS boleh diramal yang boleh dibaca dalam devtools, ia akan terasa melegakan.

## Apa yang ada dalam kotak

Tindanan ini kini menghantar tiga pakej:

- **`@hxbl/data`** — model reaktif dengan peristiwa perubahan beralamat laluan dan tiada kebergantungan masa jalan.
- **`@hxbl/components`** — komponen React: input dan input berformat, kotak semak dan radio, pilih, pemilih tarikh masa berbilang kalendar, butang dan bar tindakan, primitif susun atur, panel, tab, jadual dan penomboran, tindanan (dialog, drawer, makluman, toast, popup), muat naik, tooltip, cangkuk dan utiliti. Sekitar 35 komponen, semuanya menggunakan perbendaharaan kata prop yang sama, atribut `data-hx-*` dan lapisan lata.
- **`@hxbl/page`** — DSL halaman, pengesahan masa jalan, pembina tindanan dan susun atur, campur perbendaharaan kata AI.

Beberapa ciri wajar disebut khas:

- **Pemilih tarikh masa berbilang kalendar.** Selain kalendar Gregorian, pemilih menyokong penyedia kalendar seperti era Jepun, Buddha, Cina, Ibrani, Etiopia, Islam dan Parsi, dengan pengepala, nama bulan dan pengendalian era bagi setiap kalendar. Setiap penyedia didayakan secara eksplisit, dan navigasi papan kekunci dan penuding berkongsi satu keadaan sorotan supaya tetikus tidak pernah mempunyai laluan interaksi yang tiada pada papan kekunci.
- **Jadual yang mengikat model.** Tatasusunan baris, takrif lajur dan sel mengikat melalui mekanisme `$field` yang sama seperti input. Menyunting medan dalam borang dan memaparkannya dalam panel atau jadual lain tidak memerlukan kod penyegerakan.
- **Token reka bentuk bertaip.** Prop menggunakan gabungan token (`paddingX="md"`, `color="primary"`, `borderRadius="md"`) yang memetakan 1:1 kepada sifat tersuai CSS. Nilai piksel ad-hoc melalui `style`, bukan melalui API token.
- **Saluran peristiwa berskop penyedia.** Popup, pilih, pemilih, muat naik dan actions berkomunikasi secara dalaman melalui pemancar peristiwa berskop dan bukannya mengangkat keadaan ke penyedia akar.

## Pertukaran

HX bukan pengganti terus bagi pustaka komponen terkawal, dan ia tidak cuba menjadi begitu. Mengamalkannya bermakna mengamalkan pendiriannya:

- **Model adalah berpendirian.** HX menghantar lapisan data dan gaya pengikatannya sendiri. Jika aplikasi anda sudah mempunyai bekas keadaan yang anda suka, HX tidak memasukkannya seperti pustaka borang.
- **Model hidup di luar kitaran render React.** Mengubah model tidak merender semula pokok dengan sendirinya; komponen melanggan laluan secara eksplisit. Inilah yang menjadikan kemas kini bersasar dan logik boleh diuji, tetapi ia ialah model mental yang berbeza daripada `useState`.
- **CSS adalah sebahagian daripada API.** Menggaya semula bermakna menulis CSS terhadap atribut dan sifat tersuai yang didokumenkan. Tiada prop gaya JavaScript untuk bergantung.
- **Ekosistem masih muda.** HX berada pada versi 0.1.x. Permukaan komponen adalah besar, tetapi komuniti dan integrasi pihak ketiga masih terbentuk.
- **Ia tindanan penuh, bukan pek widget.** Empat idea itu lebih berguna bersama daripada berasingan. Jika anda hanya perlukan butang, ekosistem yang lebih besar mungkin pilihan yang lebih baik.

Lesen juga wajar dibaca sebelum mengamalkan: penggunaan bukan komersial dilesenkan di bawah terma MIT, manakala penggunaan komersial memerlukan pendaftaran dan pensijilan percuma bagi setiap projek. Pendaftaran komersial adalah percuma; lihat `LICENSE` repositori untuk terma tepat.

## Untuk siapa ia?

HX dibina untuk pasukan yang menulis aplikasi dalaman berat data dalam React: pengurusan pesanan, borang pejabat belakang, jadual boleh konfigurasi, aliran kerja berbilang langkah, dan halaman yang menggabungkan model, pengesahan, tindakan dan tindanan. Ia juga merupakan eksperimen tentang rupa pustaka komponen apabila lapisan data, kontrak pengikatan dan penerangan halaman direka bersama dan bukannya dipasang dalam tiga pustaka berasingan.

Ia juga untuk pasukan di mana pereka, penganalisis perniagaan dan pembangun perlu bekerja pada halaman perusahaan yang sama: pokok halaman boleh dibaca oleh ketiga-tiganya, dan pembangun boleh memperdalam apa yang diterangkan oleh BA atau pereka dan bukannya bermula semula daripada tangkapan skrin.

Jika anda pernah menyalin rekod ke dalam keadaan React hanya supaya borang boleh menyuntingnya, menulis `useEffect` untuk melumpuhkan butang berdasarkan medan, atau bergelut dengan `!important` untuk menggaya semula komponen pihak ketiga, HX wajar dilihat.

## Pautan

- **Halaman pendaratan:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Dokumentasi:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (komponen):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL halaman):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [`@hxbl/data`](https://www.npmjs.com/package/@hxbl/data) · [`@hxbl/components`](https://www.npmjs.com/package/@hxbl/components) · [`@hxbl/page`](https://www.npmjs.com/package/@hxbl/page)

```bash
npm install @hxbl/components
```
