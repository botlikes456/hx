import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# Bagaimana jika data ialah keadaan, halaman ialah DSL, dan keseluruhan tindanan berorientasikan AI?

*Tiada salinan useState. Tiada penyegerakan useEffect. Tiada saluran paip useRef. Hanya model reaktif, pengikatan automatik, DSL halaman — dan perbendaharaan kata yang boleh dibaca ejen AI.*

*Juga diterbitkan di [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Sudah ada banyak pustaka komponen React. Sesetengahnya direka dengan cantik, sesetengahnya mempunyai ratusan komponen, sesetengahnya membawa setiap primitif kebolehaksesan yang anda mahukan. Menambah satu lagi memerlukan sebab yang lebih baik daripada "yang sedia ada tidak sepadan dengan citarasa kami."

HX ialah jawapan kami kepada soalan itu: **data ialah keadaan, dan halaman ialah DSL.** Ia wujud atas satu sebab — **kebanyakan pustaka komponen React menyerahkan bahagian sukar kepada aplikasi.**

Mereka beri anda butang, input, jadual dan dialog. Kemudian aplikasi perlu memutuskan di mana data disimpan, bagaimana medan borang mencapainya, bagaimana mesej pengesahan mencapai medan, bagaimana butang yang dilumpuhkan tahu borang tidak sah, bagaimana jadual dan borang kekal selari, dan bagaimana mengelakkan keseluruhannya daripada menjadi longgokan cangkuk \`useState\`, \`onChange\` dan \`useEffect\`. Kod pelekat itulah tempat kebanyakan aplikasi React perusahaan menghabiskan masa mereka — dan tempat kebanyakan pepijat mereka tinggal.

HX mengambil pendirian tentang soalan itu dan bukannya membiarkannya terbuka. Ia bukan sekadar set widget; ia ialah tindanan kecil empat idea yang bersambung:

1. **Model Reaktif** — lapisan data bebas rangka kerja dengan peristiwa perubahan beralamat laluan.
2. **Pengikatan Automatik** — komponen membaca dan menulis model melalui \`$model\` dan \`$field\`.
3. **React Tanpa Keadaan** — keadaan perniagaan tinggal dalam model, bukan dalam komponen.
4. **DSLilize** — keseluruhan halaman boleh diterangkan sebagai pokok data yang mudah dibaca.

Empat idea itu ialah sebab pustaka ini wujud. Segala-galanya yang lain mengikut daripadanya — termasuk lapisan berorientasikan AI: kerana halaman ialah pokok data dengan perbendaharaan kata yang dihantar dan diuji, manusia atau ejen boleh menjana dan mengesahkannya terhadap kontrak yang sama. Ia juga mengubah cara pasukan perusahaan membahagikan kerja: pereka atau penganalisis perniagaan boleh menerangkan halaman dalam pokok yang sama yang kemudiannya diperdalam oleh pengaturcara di tempatnya, tanpa menulis semula.

## Masalah kod pelekat

Ini borang React biasa — corak yang setiap pembangun React telah tulis seratus kali:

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

Ia bermula kecil. Kemudian anda menambah pustaka borang untuk mengendalikan pengesahan, stor bersama untuk menyegerakkan dua panel, keadaan terbitan atau \`useEffect\` untuk melumpuhkan butang apabila medan kosong, salinan data baris untuk jadual, dan tindakan set semula yang perlu mengingati setiap medan. Setiap salinan keadaan ialah tempat lain di mana nilai boleh tersasar.

Semua ini bukan kritikan terhadap React. Model komponen terkawal React adalah mudah dan boleh diramal. Tetapi ia bermakna setiap pustaka komponen yang dibina di atasnya perlu menyerahkan masalah pendawaian yang sama kembali kepada aplikasi.

HX menyelesaikannya dalam lapisan data.

## 01 — Model Reaktif

\`@hxbl/data\` ialah model reaktif berasaskan proksi dengan **peristiwa perubahan beralamat laluan**. Anda mencipta objek biasa, membalutnya dengan \`reactive()\`, dan mengubahnya seperti JavaScript biasa:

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

Peristiwa itu membawa laluan (\`customer.name\` atau \`items.[0].quantity\`), nilai lama dan nilai baharu. Kad liar juga berfungsi: \`customer.*\` memantau keseluruhan subpokok, \`*\` memantau semuanya. Tatasusunan juga reaktif, jadi \`push\`, \`splice\`, \`sort\` dan seumpamanya memancarkan perubahan.

Tiada keadaan React terlibat pada peringkat ini. Model ialah stor bolehubah yang boleh dibaca secara segerak dari mana-mana — pengendali peristiwa, fungsi pengesahan, perkhidmatan, ujian — tanpa meminta nilai semasa daripada React.

## 02 — Pengikatan Automatik

Komponen mengikat terus kepada model itu:

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

Tiada pasangan \`value\` / \`onChange\` untuk ditulis. Menaip dalam input menulis melalui proksi, dan setiap komponen yang melanggan laluan itu dikemas kini — sama ada ia berada di sebelah input, dalam tab lain, dalam sel jadual, atau dalam bar alat yang bergantung kepadanya. Tiada konteks bersama, bas peristiwa atau render semula induk diperlukan; penyegerakan merentas komponen terbit daripada sistem peristiwa model.

\`$model\` juga **diwarisi ke bawah pokok**. Tetapkannya sekali pada bekas dan keturunan hanya memerlukan \`$field\`:

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

Keadaan reaktif adalah sebahagian daripada cerita pengikatan yang sama. \`$visible\`, \`$disabled\` dan \`$readonly\` menerima boolean, fungsi, atau pemantau \`{on, handle}\` yang menilai semula apabila laluan yang dipantau berubah. Butang boleh bergantung pada \`customer.name\` tidak kosong; medan boleh menjadi hanya-baca apabila \`order.locked\` bertukar. Pengesahan diisytiharkan dengan \`$check\` dan berjalan melalui model reaktif yang sama.

Hasilnya ialah satu model, satu gaya pengikatan, dan tiada lapisan pendawaian di antaranya.

## 03 — React Tanpa Keadaan

Inilah idea yang biasanya disalahertikan orang, jadi wajar bersikap tepat: **data ialah keadaan**.

"React tanpa keadaan" tidak bermaksud aplikasi React tiada keadaan sama sekali. Ia bermaksud **keadaan perniagaan tidak tinggal dalam keadaan komponen**. Model memilikinya. Komponen ialah perender kecil yang melanggan laluan yang dipaparkannya dan menulis ke laluan yang disuntingnya. \`useState\` React dikhaskan untuk kebimbangan UI sahaja seperti popup terbuka atau baris yang di-hover.

Itu mempunyai kesan praktikal:

- Borang tidak memegang salinan rekod yang sedang disunting.
- Jadual tidak memegang salinan baris yang direndernya.
- Bar alat tidak memerlukan prop digerudi melalui empat lapisan hanya untuk mengetahui sama ada borang sah.
- Set semula ialah mutasi model, bukan lawatan melalui keadaan tempatan setiap komponen.

Pustaka masih menggunakan React secara normal: ia ialah komponen React 18/19 biasa, dirender oleh React, dengan cangkuk dan konteks di mana pelaksanaan memerlukannya. Perbezaannya ialah di mana sumber kebenaran berada. Model render React tidak berubah; komponen melanggan laluan secara eksplisit dan mengemas kini hanya apabila laluan yang mereka pedulikan berubah.

Ini juga menjadikan model mudah diuji. Anda boleh mengubahnya, memanggil pengesah dan menegaskan hasilnya tanpa memasang pokok komponen.

## 04 — DSLilize

Jika data ialah keadaan, soalan seterusnya adalah semula jadi: mengapa halaman itu sendiri perlu JSX yang didawai tangan?

HX menghantar pakej kedua, \`@hxbl/page\`, yang menerangkan halaman sebagai **pokok data biasa yang mudah dibaca**. Halaman kelihatan seperti halaman:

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

Nama yang sama yang anda sudah kenali daripada pustaka komponen — \`$model\`, \`$field\`, \`$visible\`, \`$disabled\`, \`$check\`, \`$change\` — berfungsi pada peringkat pokok. Pembina mengembalikan objek biasa dan tidak pernah merender apa-apa sendiri. Masa jalan mengesahkan pokok itu dan merendernya melalui komponen \`@hxbl/components\` sebenar yang sama.

"DSLilize" ialah kata kerja yang kami gunakan untuk ini: menukar halaman menjadi penerangan yang mudah dibaca dan boleh bersiri. Ia masih TypeScript, masih disemak oleh pengkompil, masih React di bawahnya — tetapi lapisan komposisi ialah data.

Mengapa itu penting?

- **Halaman dibaca seperti hasilnya.** Susun atur, medan, jadual dan tindakan kelihatan dalam satu pokok berinden dan bukannya bertaburan merentas fail komponen.
- **Keseluruhan halaman berkongsi satu model.** Pengikatan, pengesahan, keadaan reaktif dan tindakan mewarisi daripada akar.
- **Ia boleh diperiksa sebagai data.** Kerana pokok itu ialah objek biasa, alat boleh menjelajahnya, mengesahkannya atau menjananya.
- **Ia direka untuk dibaca oleh alat.** Kerana pokok itu ialah data biasa, ia boleh diperiksa, disahkan, bersiri atau dijana — termasuk oleh ejen AI. Bahagian seterusnya menerangkan bagaimana itu berfungsi.

Kami tidak akan berhujah setiap aplikasi mesti menulis halaman sebagai pokok. \`@hxbl/components\` kekal sebagai pustaka komponen React biasa, dan DSL mempunyai pintu keluar (\`hxc\` / \`rc\`) untuk mana-mana komponen React atau tag asli. Tetapi untuk halaman perusahaan yang berat borang dan berat jadual, menerangkan halaman sebagai data membuang satu lagi lapisan pelekat.

## Daripada pereka atau BA ke produksi, tanpa tulis semula

Salah satu penyerahan tangan paling mahal dalam pasukan perisian perusahaan berlaku antara orang yang memahami halaman perniagaan dan orang yang melaksanakannya.

Penganalisis perniagaan atau pereka tahu apa yang patut terkandung dalam skrin pesanan: medan mana yang tergolong bersama, yang mana hanya-baca selepas penghantaran, bagaimana jadual berada di bawah borang, tindakan mana membuka dialog pengesahan, mesej pengesahan apa yang muncul apabila nama pelanggan terlalu pendek. Mereka menyatakannya dalam tiket, bingkai Figma, hamparan atau mesyuarat. Pembangun kemudian menterjemahkannya ke dalam React: pokok komponen, keadaan, pengendali, pengesahan, tindanan. Keperluan berubah, bingkai Figma berubah, tiket dikemas kini — dan pelaksanaan React diterjemah lagi. Setiap langkah terjemahan kehilangan butiran, dan orang yang mengambil peduli tentang peraturan perniagaan tidak boleh membaca kod di mana peraturan itu tinggal.

HX mengubah medium penyerahan tangan itu.

Kerana halaman ialah pokok biasa bagi nod yang didokumenkan, pereka atau BA boleh menerangkannya secara langsung — dengan tangan, dengan menyunting artifak JSON reka bentuk, atau dengan pembantu AI yang membaca perbendaharaan kata yang dihantar. Mereka bekerja dengan konsep yang sama yang digunakan oleh pelaksanaan: \`flex.vertical\`, \`grid.c12\`, \`input\` dengan \`$label\`, \`table\` dengan takrif lajur, \`button\` yang \`$events\`nya membuka dialog. Hasilnya bukan mockup yang perlu ditulis semula kemudian. Ia ialah penerangan halaman yang boleh dibaca yang sudah menyatakan struktur, label, susun atur dan niat interaksi.

Kemudian pengaturcara mengambil pokok yang sama dan memperdalamnya di tempatnya:

- ikat \`$model\` akar dan tambah laluan \`$field\`;
- tambah pengesahan \`$check\`, peraturan \`$visible\` / \`$disabled\` / \`$readonly\` dan pemantau \`$change\`;
- lampirkan pengendali peristiwa sebenar melalui \`$events\` dan API \`context\` (\`overlay\`, \`checks\`, \`language\`, \`theme\`);
- gantikan pilihan pemegang tempat dengan sumber dinamik, sambungkan penomboran, dawai tindanan dan toast;
- tambah pintu keluar \`hxc\` / \`rc\` di mana komponen React tersuai diperlukan.

Tiada apa-apa dibuang antara dua peringkat itu. Perbezaan antara "penerangan BA" dan "halaman produksi" ialah logik perniagaan itu sendiri — pengikatan, pengesahan, pengendali, data — dan bukan penulisan semula daripada artifak visual ke model pengaturcaraan yang berbeza. Pereka masih boleh membaca pokok itu selepas pengaturcara selesai. BA boleh menyemak sama ada peraturan yang mereka minta benar-benar berada di tempat yang mereka maksudkan. Apabila keperluan berubah, perubahan berlaku di satu tempat yang boleh dibaca, dan \`validatePage(tree)\` melaporkan kesilapan struktur dengan laluan nod yang tepat sebelum sesiapa membuka pelayar.

Pembahagian kerja ini bukan tentang menggantikan pereka atau pembangun. Pereka masih memiliki reka bentuk visual, nuansa interaksi dan sistem reka bentuk; pembangun masih memiliki seni bina, aliran data, prestasi dan kualiti produksi. Apa yang hilang ialah lapisan terjemahan yang lossy antara "apa maksud halaman" dan "apa halaman itu". Pokok halaman ialah kedua-duanya. Itulah bahagian yang banyak pasukan perusahaan telah terlepas pandang: penerangan skrin yang dikongsi dan boleh dilaksanakan yang bertahan melalui penyerahan tangan daripada bahasa perniagaan kepada kod produksi.


## Berorientasikan AI melalui reka bentuk

Banyak pustaka kini menambah "sokongan AI" sebagai pembalut nipis: prompt, halaman dokumen, mungkin pelayan MCP. HX memperlakukan ejen AI sebagai pengguna kelas pertama bagi seni bina yang sama, kerana empat idea di atas sudah menghasilkan sesuatu yang ejen luar biasa mahir mengendalikannya: **perbendaharaan kata terhingga dan pokok data yang boleh disahkan sebelum ia dirender.**

Lapisan yang menghadap AI dihantar dalam \`@hxbl/page\` sebagai satu aset JSON, dieksport di \`@hxbl/page/ai/vocabulary.json\`. Ia bukan prosa dokumentasi yang dijana selepas fakta; ia ialah kontrak yang diuji oleh ujian. Ia mengandungi:

- **\`nodes\`** — setiap nod halaman dan kilang tepat, medan, jenis, lalai, peraturan pengesahan dan peraturan kandungannya.
- **\`guide\`** — cara membaca pokok: bentuk nod, kumpulan DOM, penyebaran \`$model\`, templat tindanan dan rujukan.
- **\`patterns\`** — resipi berbentuk tugas ("apabila anda perlukan X, gabungkan nod seperti ini"), termasuk aliran kerja hujung ke hujung daripada permintaan pengguna kepada halaman yang disahkan: kalibrasi audiens, tanya soalan penjelas dengan lalai, tulis JSON reka bentuk berstruktur dahulu, terbitkan model ERO dan pokok halaman, liputi keadaan memuat/kosong/ralat dan kebolehaksesan, kemudian sahkan hasil yang dirender secara visual dalam pelayar.
- **\`reference\`** — bahan carian tepat: token, metrik jarak, peraturan grid, semantik medan, peraturan model data, i18n, temat, tingkah laku masa jalan dan API hos asli.
- **\`page_examples\`** — contoh lengkap yang memasangkan JSON reka bentuk berstruktur dengan DSL halaman yang disahkan untuk halaman senarai, butiran/sunting, borang cipta dan papan pemuka.
- **\`skill_materialization\`** — panduan untuk menukar corak dan entri rujukan menjadi kemahiran projek hos.

Di sampingnya, pakej menghantar senarai semak \`AGENTS.md\` yang memberitahu ejen supaya membaca perbendaharaan kata dahulu, menyenaraikan perangkap yang paling mudah disalahkan (\`gridColumnSpan\` hanya pada anak grid langsung, objek pemantau untuk \`$visible\`/\`$disabled\` yang dipacu model, peraturan \`valueFormat\` tarikh/masa, \`hxc\` vs \`rc\`, dan sebagainya), dan mendokumenkan cara mengesahkan halaman.

Mengapa ini berfungsi lebih baik daripada memberi ejen pustaka komponen besar dan berharap?

1. **Tatabahasa adalah tertutup dan eksplisit.** Ejen tidak perlu meneka sama ada prop ialah \`paddingY\` atau \`paddingT\`, sama ada nilai ialah token atau nombor piksel, atau atribut \`data-hx-*\` mana yang diuruskan pustaka. Perbendaharaan kata menyenaraikan medan yang diterima dan nilai sah untuk setiap nod.
2. **Halaman boleh bersiri.** Kerana halaman ialah pokok objek biasa, ejen boleh menghasilkan JSON reka bentuk berstruktur, kemudian menukarnya menjadi pokok halaman, mengesahkannya, dan menerangkan pilihannya. Bentuk di skrin kekal sebagai bentuk dalam data.
3. **Ralat adalah berstruktur, bukan pengecualian.** \`validatePage(tree)\` mengembalikan pengumpul yang \`.result()\`nya menghasilkan \`{valid, errors}\`; \`renderPage\` / \`renderRoot\` merender senarai \`Path=..., Message=...\` bernombor apabila pokok tidak sah dan bukannya membiarkan ejen dengan skrin kosong atau jejak tindanan. Pengesahan didayakan secara lalai di luar pengeluaran dan boleh ditogol secara eksplisit.
4. **Masa jalan menunjuk ejen kembali kepada sumber kebenaran.** Setiap pengesahan atau render mencatat mesej panduan khusus pembangunan yang menunjuk kepada perbendaharaan kata dan panduan ejen (boleh dikonfigurasi melalui \`configHxPageAiGuidance\`), jadi ejen boleh menemui kontrak daripada halaman yang gagal dan bukannya mencari di internet.
5. **Perbendaharaan kata diuji, bukan aspirasi.** \`test/ai-spec.test.ts\` menegaskan bahawa jadual medan, medan berkongsi dan kumpulan DOM kekal selari dengan nod masa jalan, dan setiap corak terbentuk dengan baik. Standard penerimaan adalah eksplisit: ejen mesti dapat menggunakan setiap nod dengan betul, menemui keupayaan asli, menyusun halaman tanpa cubaan dan ralat, dan mengikuti aliran kerja penghantaran daripada \`vocabulary.json\` sahaja.

Pengikatan berfungsi dalam arah yang sama. \`$model\` dan \`$field\` ialah rentetan yang membawa laluan ke dalam objek biasa (\`order.customer\`, \`items.[0].quantity\`), jadi ejen boleh membaca dan menulis model yang sama dengan operasi JSON biasa, dan setiap komponen yang terikat pada laluan mengemas kini dirinya. Perbendaharaan kata bersama merentas \`@hxbl/components\`, \`@hxbl/data\` dan \`@hxbl/page\` bermakna ejen mempelajari peraturan sekali dan menggunakannya pada input, jadual, pemilih, bekas susun atur dan tindanan sama.

Ini tidak bermakna halaman HX "dijana AI" atau ejen menggantikan pembangun. Ia bermakna pustaka mendedahkan kontrak boleh dibaca mesin, pengesahan deterministik dan set kecil primitif boleh disusun dan bukannya menyembunyikan tingkah laku di belakang konvensyen komponen implisit. Itu berguna untuk manusia yang membaca pangkalan kod tidak biasa juga — perbendaharaan kata yang sama yang membolehkan ejen membina halaman dengan betul ialah yang menjadikan pokok halaman boleh dibaca oleh rakan sepasukan baharu.


## Gaya tanpa bergaduh

Keadaan React bukan satu-satunya tempat pustaka komponen mencipta geseran. Gaya ialah satu lagi.

HX tidak menggunakan CSS-in-JS. Komponen merender DOM biasa dan mendedahkan permukaan gaya mereka melalui atribut \`data-hx-*\`:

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

Keadaan seperti hover, fokus, aktif, lumpuh dan bertanda juga ialah atribut, jadi CSS bertindak balas terhadap keadaan secara asli — peraturan yang sama meliputi fokus tetikus dan fokus papan kekunci.

Dua lagi keputusan menjadikan pengatasan membosankan:

- **Sifat tersuai slot.** Setiap nilai visual ialah sifat tersuai \`--hx-*\`. Menggaya semula biasanya bermakna mentakrifkan semula token atau slot (\`--hx-button-font-family\`, \`--hx-bg-color-this-default\`) dan bukannya bergelut dengan rantaian kekhususan.
- **Satu lapisan lata.** Setiap helaian gaya HX tinggal dalam \`@layer hx\`. CSS aplikasi tanpa lapisan sentiasa menang tanpa mengira kekhususan — tiada \`!important\`, tiada helah \`:where()\`, tiada perlumbaan senjata masa penjanaan kod.

Pustaka juga hanya menetapkan semula apa yang dimilikinya: \`box-sizing\` dan \`position: relative\` berskop kepada \`[data-hx-root]\` / \`[data-hx-portal-root]\`, dan tetapan semula \`html\` / \`body\` dipilih masuk. Meletakkan HX dalam aplikasi sedia ada tidak boleh mengubah model kotak halaman hos secara senyap.

Pilihan ini adalah sebahagian daripada API. Jika anda lebih suka prop \`sx\` dan objek gaya masa jalan, HX akan terasa berpendirian dan peringkat rendah. Jika anda lebih suka CSS boleh diramal yang boleh dibaca dalam devtools, ia akan terasa melegakan.

## Apa yang ada dalam kotak

Tindanan ini kini menghantar tiga pakej:

- **\`@hxbl/data\`** — model reaktif dengan peristiwa perubahan beralamat laluan dan tiada kebergantungan masa jalan.
- **\`@hxbl/components\`** — komponen React: input dan input berformat, kotak semak dan radio, pilih, pemilih tarikh masa berbilang kalendar, butang dan bar tindakan, primitif susun atur, panel, tab, jadual dan penomboran, tindanan (dialog, drawer, makluman, toast, popup), muat naik, tooltip, cangkuk dan utiliti. Sekitar 35 komponen, semuanya menggunakan perbendaharaan kata prop yang sama, atribut \`data-hx-*\` dan lapisan lata.
- **\`@hxbl/page\`** — DSL halaman, pengesahan masa jalan, pembina tindanan dan susun atur, campur perbendaharaan kata AI.

Beberapa ciri wajar disebut khas:

- **Pemilih tarikh masa berbilang kalendar.** Selain kalendar Gregorian, pemilih menyokong penyedia kalendar seperti era Jepun, Buddha, Cina, Ibrani, Etiopia, Islam dan Parsi, dengan pengepala, nama bulan dan pengendalian era bagi setiap kalendar. Setiap penyedia didayakan secara eksplisit, dan navigasi papan kekunci dan penuding berkongsi satu keadaan sorotan supaya tetikus tidak pernah mempunyai laluan interaksi yang tiada pada papan kekunci.
- **Jadual yang mengikat model.** Tatasusunan baris, takrif lajur dan sel mengikat melalui mekanisme \`$field\` yang sama seperti input. Menyunting medan dalam borang dan memaparkannya dalam panel atau jadual lain tidak memerlukan kod penyegerakan.
- **Token reka bentuk bertaip.** Prop menggunakan gabungan token (\`paddingX="md"\`, \`color="primary"\`, \`borderRadius="md"\`) yang memetakan 1:1 kepada sifat tersuai CSS. Nilai piksel ad-hoc melalui \`style\`, bukan melalui API token.
- **Saluran peristiwa berskop penyedia.** Popup, pilih, pemilih, muat naik dan actions berkomunikasi secara dalaman melalui pemancar peristiwa berskop dan bukannya mengangkat keadaan ke penyedia akar.

## Pertukaran

HX bukan pengganti terus bagi pustaka komponen terkawal, dan ia tidak cuba menjadi begitu. Mengamalkannya bermakna mengamalkan pendiriannya:

- **Model adalah berpendirian.** HX menghantar lapisan data dan gaya pengikatannya sendiri. Jika aplikasi anda sudah mempunyai bekas keadaan yang anda suka, HX tidak memasukkannya seperti pustaka borang.
- **Model hidup di luar kitaran render React.** Mengubah model tidak merender semula pokok dengan sendirinya; komponen melanggan laluan secara eksplisit. Inilah yang menjadikan kemas kini bersasar dan logik boleh diuji, tetapi ia ialah model mental yang berbeza daripada \`useState\`.
- **CSS adalah sebahagian daripada API.** Menggaya semula bermakna menulis CSS terhadap atribut dan sifat tersuai yang didokumenkan. Tiada prop gaya JavaScript untuk bergantung.
- **Ekosistem masih muda.** HX berada pada versi 0.1.x. Permukaan komponen adalah besar, tetapi komuniti dan integrasi pihak ketiga masih terbentuk.
- **Ia tindanan penuh, bukan pek widget.** Empat idea itu lebih berguna bersama daripada berasingan. Jika anda hanya perlukan butang, ekosistem yang lebih besar mungkin pilihan yang lebih baik.

Lesen juga wajar dibaca sebelum mengamalkan: penggunaan bukan komersial dilesenkan di bawah terma MIT, manakala penggunaan komersial memerlukan pendaftaran dan pensijilan percuma bagi setiap projek. Pendaftaran komersial adalah percuma; lihat \`LICENSE\` repositori untuk terma tepat.

## Untuk siapa ia?

HX dibina untuk pasukan yang menulis aplikasi dalaman berat data dalam React: pengurusan pesanan, borang pejabat belakang, jadual boleh konfigurasi, aliran kerja berbilang langkah, dan halaman yang menggabungkan model, pengesahan, tindakan dan tindanan. Ia juga merupakan eksperimen tentang rupa pustaka komponen apabila lapisan data, kontrak pengikatan dan penerangan halaman direka bersama dan bukannya dipasang dalam tiga pustaka berasingan.

Ia juga untuk pasukan di mana pereka, penganalisis perniagaan dan pembangun perlu bekerja pada halaman perusahaan yang sama: pokok halaman boleh dibaca oleh ketiga-tiganya, dan pembangun boleh memperdalam apa yang diterangkan oleh BA atau pereka dan bukannya bermula semula daripada tangkapan skrin.

Jika anda pernah menyalin rekod ke dalam keadaan React hanya supaya borang boleh menyuntingnya, menulis \`useEffect\` untuk melumpuhkan butang berdasarkan medan, atau bergelut dengan \`!important\` untuk menggaya semula komponen pihak ketiga, HX wajar dilihat.

## Pautan

- **Halaman pendaratan:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Dokumentasi:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (komponen):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL halaman):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`bagaimana-jika-data-ialah-keadaan-halaman-ialah-dsl-dan-keseluruhan-tindanan-berorientasikan-ai`,children:`Bagaimana jika data ialah keadaan, halaman ialah DSL, dan keseluruhan tindanan berorientasikan AI?`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`Tiada salinan useState. Tiada penyegerakan useEffect. Tiada saluran paip useRef. Hanya model reaktif, pengikatan automatik, DSL halaman — dan perbendaharaan kata yang boleh dibaca ejen AI.`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[`Juga diterbitkan di `,(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),`.`]})}),`
`,(0,t.jsx)(n.p,{children:`Sudah ada banyak pustaka komponen React. Sesetengahnya direka dengan cantik, sesetengahnya mempunyai ratusan komponen, sesetengahnya membawa setiap primitif kebolehaksesan yang anda mahukan. Menambah satu lagi memerlukan sebab yang lebih baik daripada "yang sedia ada tidak sepadan dengan citarasa kami."`}),`
`,(0,t.jsxs)(n.p,{children:[`HX ialah jawapan kami kepada soalan itu: `,(0,t.jsx)(n.strong,{children:`data ialah keadaan, dan halaman ialah DSL.`}),` Ia wujud atas satu sebab — `,(0,t.jsx)(n.strong,{children:`kebanyakan pustaka komponen React menyerahkan bahagian sukar kepada aplikasi.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Mereka beri anda butang, input, jadual dan dialog. Kemudian aplikasi perlu memutuskan di mana data disimpan, bagaimana medan borang mencapainya, bagaimana mesej pengesahan mencapai medan, bagaimana butang yang dilumpuhkan tahu borang tidak sah, bagaimana jadual dan borang kekal selari, dan bagaimana mengelakkan keseluruhannya daripada menjadi longgokan cangkuk `,(0,t.jsx)(n.code,{children:`useState`}),`, `,(0,t.jsx)(n.code,{children:`onChange`}),` dan `,(0,t.jsx)(n.code,{children:`useEffect`}),`. Kod pelekat itulah tempat kebanyakan aplikasi React perusahaan menghabiskan masa mereka — dan tempat kebanyakan pepijat mereka tinggal.`]}),`
`,(0,t.jsx)(n.p,{children:`HX mengambil pendirian tentang soalan itu dan bukannya membiarkannya terbuka. Ia bukan sekadar set widget; ia ialah tindanan kecil empat idea yang bersambung:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Model Reaktif`}),` — lapisan data bebas rangka kerja dengan peristiwa perubahan beralamat laluan.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Pengikatan Automatik`}),` — komponen membaca dan menulis model melalui `,(0,t.jsx)(n.code,{children:`$model`}),` dan `,(0,t.jsx)(n.code,{children:`$field`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`React Tanpa Keadaan`}),` — keadaan perniagaan tinggal dalam model, bukan dalam komponen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — keseluruhan halaman boleh diterangkan sebagai pokok data yang mudah dibaca.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Empat idea itu ialah sebab pustaka ini wujud. Segala-galanya yang lain mengikut daripadanya — termasuk lapisan berorientasikan AI: kerana halaman ialah pokok data dengan perbendaharaan kata yang dihantar dan diuji, manusia atau ejen boleh menjana dan mengesahkannya terhadap kontrak yang sama. Ia juga mengubah cara pasukan perusahaan membahagikan kerja: pereka atau penganalisis perniagaan boleh menerangkan halaman dalam pokok yang sama yang kemudiannya diperdalam oleh pengaturcara di tempatnya, tanpa menulis semula.`}),`
`,(0,t.jsx)(n.h2,{id:`masalah-kod-pelekat`,children:`Masalah kod pelekat`}),`
`,(0,t.jsx)(n.p,{children:`Ini borang React biasa — corak yang setiap pembangun React telah tulis seratus kali:`}),`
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
`,(0,t.jsxs)(n.p,{children:[`Ia bermula kecil. Kemudian anda menambah pustaka borang untuk mengendalikan pengesahan, stor bersama untuk menyegerakkan dua panel, keadaan terbitan atau `,(0,t.jsx)(n.code,{children:`useEffect`}),` untuk melumpuhkan butang apabila medan kosong, salinan data baris untuk jadual, dan tindakan set semula yang perlu mengingati setiap medan. Setiap salinan keadaan ialah tempat lain di mana nilai boleh tersasar.`]}),`
`,(0,t.jsx)(n.p,{children:`Semua ini bukan kritikan terhadap React. Model komponen terkawal React adalah mudah dan boleh diramal. Tetapi ia bermakna setiap pustaka komponen yang dibina di atasnya perlu menyerahkan masalah pendawaian yang sama kembali kepada aplikasi.`}),`
`,(0,t.jsx)(n.p,{children:`HX menyelesaikannya dalam lapisan data.`}),`
`,(0,t.jsx)(n.h2,{id:`01--model-reaktif`,children:`01 — Model Reaktif`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` ialah model reaktif berasaskan proksi dengan `,(0,t.jsx)(n.strong,{children:`peristiwa perubahan beralamat laluan`}),`. Anda mencipta objek biasa, membalutnya dengan `,(0,t.jsx)(n.code,{children:`reactive()`}),`, dan mengubahnya seperti JavaScript biasa:`]}),`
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
`,(0,t.jsxs)(n.p,{children:[`Peristiwa itu membawa laluan (`,(0,t.jsx)(n.code,{children:`customer.name`}),` atau `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), nilai lama dan nilai baharu. Kad liar juga berfungsi: `,(0,t.jsx)(n.code,{children:`customer.*`}),` memantau keseluruhan subpokok, `,(0,t.jsx)(n.code,{children:`*`}),` memantau semuanya. Tatasusunan juga reaktif, jadi `,(0,t.jsx)(n.code,{children:`push`}),`, `,(0,t.jsx)(n.code,{children:`splice`}),`, `,(0,t.jsx)(n.code,{children:`sort`}),` dan seumpamanya memancarkan perubahan.`]}),`
`,(0,t.jsx)(n.p,{children:`Tiada keadaan React terlibat pada peringkat ini. Model ialah stor bolehubah yang boleh dibaca secara segerak dari mana-mana — pengendali peristiwa, fungsi pengesahan, perkhidmatan, ujian — tanpa meminta nilai semasa daripada React.`}),`
`,(0,t.jsx)(n.h2,{id:`02--pengikatan-automatik`,children:`02 — Pengikatan Automatik`}),`
`,(0,t.jsx)(n.p,{children:`Komponen mengikat terus kepada model itu:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Tiada pasangan `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` untuk ditulis. Menaip dalam input menulis melalui proksi, dan setiap komponen yang melanggan laluan itu dikemas kini — sama ada ia berada di sebelah input, dalam tab lain, dalam sel jadual, atau dalam bar alat yang bergantung kepadanya. Tiada konteks bersama, bas peristiwa atau render semula induk diperlukan; penyegerakan merentas komponen terbit daripada sistem peristiwa model.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),` juga `,(0,t.jsx)(n.strong,{children:`diwarisi ke bawah pokok`}),`. Tetapkannya sekali pada bekas dan keturunan hanya memerlukan `,(0,t.jsx)(n.code,{children:`$field`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Keadaan reaktif adalah sebahagian daripada cerita pengikatan yang sama. `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),` dan `,(0,t.jsx)(n.code,{children:`$readonly`}),` menerima boolean, fungsi, atau pemantau `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` yang menilai semula apabila laluan yang dipantau berubah. Butang boleh bergantung pada `,(0,t.jsx)(n.code,{children:`customer.name`}),` tidak kosong; medan boleh menjadi hanya-baca apabila `,(0,t.jsx)(n.code,{children:`order.locked`}),` bertukar. Pengesahan diisytiharkan dengan `,(0,t.jsx)(n.code,{children:`$check`}),` dan berjalan melalui model reaktif yang sama.`]}),`
`,(0,t.jsx)(n.p,{children:`Hasilnya ialah satu model, satu gaya pengikatan, dan tiada lapisan pendawaian di antaranya.`}),`
`,(0,t.jsx)(n.h2,{id:`03--react-tanpa-keadaan`,children:`03 — React Tanpa Keadaan`}),`
`,(0,t.jsxs)(n.p,{children:[`Inilah idea yang biasanya disalahertikan orang, jadi wajar bersikap tepat: `,(0,t.jsx)(n.strong,{children:`data ialah keadaan`}),`.`]}),`
`,(0,t.jsxs)(n.p,{children:[`"React tanpa keadaan" tidak bermaksud aplikasi React tiada keadaan sama sekali. Ia bermaksud `,(0,t.jsx)(n.strong,{children:`keadaan perniagaan tidak tinggal dalam keadaan komponen`}),`. Model memilikinya. Komponen ialah perender kecil yang melanggan laluan yang dipaparkannya dan menulis ke laluan yang disuntingnya. `,(0,t.jsx)(n.code,{children:`useState`}),` React dikhaskan untuk kebimbangan UI sahaja seperti popup terbuka atau baris yang di-hover.`]}),`
`,(0,t.jsx)(n.p,{children:`Itu mempunyai kesan praktikal:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`Borang tidak memegang salinan rekod yang sedang disunting.`}),`
`,(0,t.jsx)(n.li,{children:`Jadual tidak memegang salinan baris yang direndernya.`}),`
`,(0,t.jsx)(n.li,{children:`Bar alat tidak memerlukan prop digerudi melalui empat lapisan hanya untuk mengetahui sama ada borang sah.`}),`
`,(0,t.jsx)(n.li,{children:`Set semula ialah mutasi model, bukan lawatan melalui keadaan tempatan setiap komponen.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Pustaka masih menggunakan React secara normal: ia ialah komponen React 18/19 biasa, dirender oleh React, dengan cangkuk dan konteks di mana pelaksanaan memerlukannya. Perbezaannya ialah di mana sumber kebenaran berada. Model render React tidak berubah; komponen melanggan laluan secara eksplisit dan mengemas kini hanya apabila laluan yang mereka pedulikan berubah.`}),`
`,(0,t.jsx)(n.p,{children:`Ini juga menjadikan model mudah diuji. Anda boleh mengubahnya, memanggil pengesah dan menegaskan hasilnya tanpa memasang pokok komponen.`}),`
`,(0,t.jsx)(n.h2,{id:`04--dslilize`,children:`04 — DSLilize`}),`
`,(0,t.jsx)(n.p,{children:`Jika data ialah keadaan, soalan seterusnya adalah semula jadi: mengapa halaman itu sendiri perlu JSX yang didawai tangan?`}),`
`,(0,t.jsxs)(n.p,{children:[`HX menghantar pakej kedua, `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`, yang menerangkan halaman sebagai `,(0,t.jsx)(n.strong,{children:`pokok data biasa yang mudah dibaca`}),`. Halaman kelihatan seperti halaman:`]}),`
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
`,(0,t.jsxs)(n.p,{children:[`Nama yang sama yang anda sudah kenali daripada pustaka komponen — `,(0,t.jsx)(n.code,{children:`$model`}),`, `,(0,t.jsx)(n.code,{children:`$field`}),`, `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$check`}),`, `,(0,t.jsx)(n.code,{children:`$change`}),` — berfungsi pada peringkat pokok. Pembina mengembalikan objek biasa dan tidak pernah merender apa-apa sendiri. Masa jalan mengesahkan pokok itu dan merendernya melalui komponen `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` sebenar yang sama.`]}),`
`,(0,t.jsx)(n.p,{children:`"DSLilize" ialah kata kerja yang kami gunakan untuk ini: menukar halaman menjadi penerangan yang mudah dibaca dan boleh bersiri. Ia masih TypeScript, masih disemak oleh pengkompil, masih React di bawahnya — tetapi lapisan komposisi ialah data.`}),`
`,(0,t.jsx)(n.p,{children:`Mengapa itu penting?`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Halaman dibaca seperti hasilnya.`}),` Susun atur, medan, jadual dan tindakan kelihatan dalam satu pokok berinden dan bukannya bertaburan merentas fail komponen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Keseluruhan halaman berkongsi satu model.`}),` Pengikatan, pengesahan, keadaan reaktif dan tindakan mewarisi daripada akar.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ia boleh diperiksa sebagai data.`}),` Kerana pokok itu ialah objek biasa, alat boleh menjelajahnya, mengesahkannya atau menjananya.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ia direka untuk dibaca oleh alat.`}),` Kerana pokok itu ialah data biasa, ia boleh diperiksa, disahkan, bersiri atau dijana — termasuk oleh ejen AI. Bahagian seterusnya menerangkan bagaimana itu berfungsi.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Kami tidak akan berhujah setiap aplikasi mesti menulis halaman sebagai pokok. `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` kekal sebagai pustaka komponen React biasa, dan DSL mempunyai pintu keluar (`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`) untuk mana-mana komponen React atau tag asli. Tetapi untuk halaman perusahaan yang berat borang dan berat jadual, menerangkan halaman sebagai data membuang satu lagi lapisan pelekat.`]}),`
`,(0,t.jsx)(n.h2,{id:`daripada-pereka-atau-ba-ke-produksi-tanpa-tulis-semula`,children:`Daripada pereka atau BA ke produksi, tanpa tulis semula`}),`
`,(0,t.jsx)(n.p,{children:`Salah satu penyerahan tangan paling mahal dalam pasukan perisian perusahaan berlaku antara orang yang memahami halaman perniagaan dan orang yang melaksanakannya.`}),`
`,(0,t.jsx)(n.p,{children:`Penganalisis perniagaan atau pereka tahu apa yang patut terkandung dalam skrin pesanan: medan mana yang tergolong bersama, yang mana hanya-baca selepas penghantaran, bagaimana jadual berada di bawah borang, tindakan mana membuka dialog pengesahan, mesej pengesahan apa yang muncul apabila nama pelanggan terlalu pendek. Mereka menyatakannya dalam tiket, bingkai Figma, hamparan atau mesyuarat. Pembangun kemudian menterjemahkannya ke dalam React: pokok komponen, keadaan, pengendali, pengesahan, tindanan. Keperluan berubah, bingkai Figma berubah, tiket dikemas kini — dan pelaksanaan React diterjemah lagi. Setiap langkah terjemahan kehilangan butiran, dan orang yang mengambil peduli tentang peraturan perniagaan tidak boleh membaca kod di mana peraturan itu tinggal.`}),`
`,(0,t.jsx)(n.p,{children:`HX mengubah medium penyerahan tangan itu.`}),`
`,(0,t.jsxs)(n.p,{children:[`Kerana halaman ialah pokok biasa bagi nod yang didokumenkan, pereka atau BA boleh menerangkannya secara langsung — dengan tangan, dengan menyunting artifak JSON reka bentuk, atau dengan pembantu AI yang membaca perbendaharaan kata yang dihantar. Mereka bekerja dengan konsep yang sama yang digunakan oleh pelaksanaan: `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`, `,(0,t.jsx)(n.code,{children:`grid.c12`}),`, `,(0,t.jsx)(n.code,{children:`input`}),` dengan `,(0,t.jsx)(n.code,{children:`$label`}),`, `,(0,t.jsx)(n.code,{children:`table`}),` dengan takrif lajur, `,(0,t.jsx)(n.code,{children:`button`}),` yang `,(0,t.jsx)(n.code,{children:`$events`}),`nya membuka dialog. Hasilnya bukan mockup yang perlu ditulis semula kemudian. Ia ialah penerangan halaman yang boleh dibaca yang sudah menyatakan struktur, label, susun atur dan niat interaksi.`]}),`
`,(0,t.jsx)(n.p,{children:`Kemudian pengaturcara mengambil pokok yang sama dan memperdalamnya di tempatnya:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`ikat `,(0,t.jsx)(n.code,{children:`$model`}),` akar dan tambah laluan `,(0,t.jsx)(n.code,{children:`$field`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`tambah pengesahan `,(0,t.jsx)(n.code,{children:`$check`}),`, peraturan `,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),` dan pemantau `,(0,t.jsx)(n.code,{children:`$change`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`lampirkan pengendali peristiwa sebenar melalui `,(0,t.jsx)(n.code,{children:`$events`}),` dan API `,(0,t.jsx)(n.code,{children:`context`}),` (`,(0,t.jsx)(n.code,{children:`overlay`}),`, `,(0,t.jsx)(n.code,{children:`checks`}),`, `,(0,t.jsx)(n.code,{children:`language`}),`, `,(0,t.jsx)(n.code,{children:`theme`}),`);`]}),`
`,(0,t.jsx)(n.li,{children:`gantikan pilihan pemegang tempat dengan sumber dinamik, sambungkan penomboran, dawai tindanan dan toast;`}),`
`,(0,t.jsxs)(n.li,{children:[`tambah pintu keluar `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` di mana komponen React tersuai diperlukan.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Tiada apa-apa dibuang antara dua peringkat itu. Perbezaan antara "penerangan BA" dan "halaman produksi" ialah logik perniagaan itu sendiri — pengikatan, pengesahan, pengendali, data — dan bukan penulisan semula daripada artifak visual ke model pengaturcaraan yang berbeza. Pereka masih boleh membaca pokok itu selepas pengaturcara selesai. BA boleh menyemak sama ada peraturan yang mereka minta benar-benar berada di tempat yang mereka maksudkan. Apabila keperluan berubah, perubahan berlaku di satu tempat yang boleh dibaca, dan `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` melaporkan kesilapan struktur dengan laluan nod yang tepat sebelum sesiapa membuka pelayar.`]}),`
`,(0,t.jsx)(n.p,{children:`Pembahagian kerja ini bukan tentang menggantikan pereka atau pembangun. Pereka masih memiliki reka bentuk visual, nuansa interaksi dan sistem reka bentuk; pembangun masih memiliki seni bina, aliran data, prestasi dan kualiti produksi. Apa yang hilang ialah lapisan terjemahan yang lossy antara "apa maksud halaman" dan "apa halaman itu". Pokok halaman ialah kedua-duanya. Itulah bahagian yang banyak pasukan perusahaan telah terlepas pandang: penerangan skrin yang dikongsi dan boleh dilaksanakan yang bertahan melalui penyerahan tangan daripada bahasa perniagaan kepada kod produksi.`}),`
`,(0,t.jsx)(n.h2,{id:`berorientasikan-ai-melalui-reka-bentuk`,children:`Berorientasikan AI melalui reka bentuk`}),`
`,(0,t.jsxs)(n.p,{children:[`Banyak pustaka kini menambah "sokongan AI" sebagai pembalut nipis: prompt, halaman dokumen, mungkin pelayan MCP. HX memperlakukan ejen AI sebagai pengguna kelas pertama bagi seni bina yang sama, kerana empat idea di atas sudah menghasilkan sesuatu yang ejen luar biasa mahir mengendalikannya: `,(0,t.jsx)(n.strong,{children:`perbendaharaan kata terhingga dan pokok data yang boleh disahkan sebelum ia dirender.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Lapisan yang menghadap AI dihantar dalam `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` sebagai satu aset JSON, dieksport di `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),`. Ia bukan prosa dokumentasi yang dijana selepas fakta; ia ialah kontrak yang diuji oleh ujian. Ia mengandungi:`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — setiap nod halaman dan kilang tepat, medan, jenis, lalai, peraturan pengesahan dan peraturan kandungannya.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — cara membaca pokok: bentuk nod, kumpulan DOM, penyebaran `,(0,t.jsx)(n.code,{children:`$model`}),`, templat tindanan dan rujukan.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — resipi berbentuk tugas ("apabila anda perlukan X, gabungkan nod seperti ini"), termasuk aliran kerja hujung ke hujung daripada permintaan pengguna kepada halaman yang disahkan: kalibrasi audiens, tanya soalan penjelas dengan lalai, tulis JSON reka bentuk berstruktur dahulu, terbitkan model ERO dan pokok halaman, liputi keadaan memuat/kosong/ralat dan kebolehaksesan, kemudian sahkan hasil yang dirender secara visual dalam pelayar.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — bahan carian tepat: token, metrik jarak, peraturan grid, semantik medan, peraturan model data, i18n, temat, tingkah laku masa jalan dan API hos asli.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — contoh lengkap yang memasangkan JSON reka bentuk berstruktur dengan DSL halaman yang disahkan untuk halaman senarai, butiran/sunting, borang cipta dan papan pemuka.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — panduan untuk menukar corak dan entri rujukan menjadi kemahiran projek hos.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Di sampingnya, pakej menghantar senarai semak `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` yang memberitahu ejen supaya membaca perbendaharaan kata dahulu, menyenaraikan perangkap yang paling mudah disalahkan (`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` hanya pada anak grid langsung, objek pemantau untuk `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),` yang dipacu model, peraturan `,(0,t.jsx)(n.code,{children:`valueFormat`}),` tarikh/masa, `,(0,t.jsx)(n.code,{children:`hxc`}),` vs `,(0,t.jsx)(n.code,{children:`rc`}),`, dan sebagainya), dan mendokumenkan cara mengesahkan halaman.`]}),`
`,(0,t.jsx)(n.p,{children:`Mengapa ini berfungsi lebih baik daripada memberi ejen pustaka komponen besar dan berharap?`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tatabahasa adalah tertutup dan eksplisit.`}),` Ejen tidak perlu meneka sama ada prop ialah `,(0,t.jsx)(n.code,{children:`paddingY`}),` atau `,(0,t.jsx)(n.code,{children:`paddingT`}),`, sama ada nilai ialah token atau nombor piksel, atau atribut `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` mana yang diuruskan pustaka. Perbendaharaan kata menyenaraikan medan yang diterima dan nilai sah untuk setiap nod.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Halaman boleh bersiri.`}),` Kerana halaman ialah pokok objek biasa, ejen boleh menghasilkan JSON reka bentuk berstruktur, kemudian menukarnya menjadi pokok halaman, mengesahkannya, dan menerangkan pilihannya. Bentuk di skrin kekal sebagai bentuk dalam data.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ralat adalah berstruktur, bukan pengecualian.`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` mengembalikan pengumpul yang `,(0,t.jsx)(n.code,{children:`.result()`}),`nya menghasilkan `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),`; `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` merender senarai `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` bernombor apabila pokok tidak sah dan bukannya membiarkan ejen dengan skrin kosong atau jejak tindanan. Pengesahan didayakan secara lalai di luar pengeluaran dan boleh ditogol secara eksplisit.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Masa jalan menunjuk ejen kembali kepada sumber kebenaran.`}),` Setiap pengesahan atau render mencatat mesej panduan khusus pembangunan yang menunjuk kepada perbendaharaan kata dan panduan ejen (boleh dikonfigurasi melalui `,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`), jadi ejen boleh menemui kontrak daripada halaman yang gagal dan bukannya mencari di internet.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Perbendaharaan kata diuji, bukan aspirasi.`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` menegaskan bahawa jadual medan, medan berkongsi dan kumpulan DOM kekal selari dengan nod masa jalan, dan setiap corak terbentuk dengan baik. Standard penerimaan adalah eksplisit: ejen mesti dapat menggunakan setiap nod dengan betul, menemui keupayaan asli, menyusun halaman tanpa cubaan dan ralat, dan mengikuti aliran kerja penghantaran daripada `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),` sahaja.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Pengikatan berfungsi dalam arah yang sama. `,(0,t.jsx)(n.code,{children:`$model`}),` dan `,(0,t.jsx)(n.code,{children:`$field`}),` ialah rentetan yang membawa laluan ke dalam objek biasa (`,(0,t.jsx)(n.code,{children:`order.customer`}),`, `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), jadi ejen boleh membaca dan menulis model yang sama dengan operasi JSON biasa, dan setiap komponen yang terikat pada laluan mengemas kini dirinya. Perbendaharaan kata bersama merentas `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` dan `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` bermakna ejen mempelajari peraturan sekali dan menggunakannya pada input, jadual, pemilih, bekas susun atur dan tindanan sama.`]}),`
`,(0,t.jsx)(n.p,{children:`Ini tidak bermakna halaman HX "dijana AI" atau ejen menggantikan pembangun. Ia bermakna pustaka mendedahkan kontrak boleh dibaca mesin, pengesahan deterministik dan set kecil primitif boleh disusun dan bukannya menyembunyikan tingkah laku di belakang konvensyen komponen implisit. Itu berguna untuk manusia yang membaca pangkalan kod tidak biasa juga — perbendaharaan kata yang sama yang membolehkan ejen membina halaman dengan betul ialah yang menjadikan pokok halaman boleh dibaca oleh rakan sepasukan baharu.`}),`
`,(0,t.jsx)(n.h2,{id:`gaya-tanpa-bergaduh`,children:`Gaya tanpa bergaduh`}),`
`,(0,t.jsx)(n.p,{children:`Keadaan React bukan satu-satunya tempat pustaka komponen mencipta geseran. Gaya ialah satu lagi.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX tidak menggunakan CSS-in-JS. Komponen merender DOM biasa dan mendedahkan permukaan gaya mereka melalui atribut `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`Keadaan seperti hover, fokus, aktif, lumpuh dan bertanda juga ialah atribut, jadi CSS bertindak balas terhadap keadaan secara asli — peraturan yang sama meliputi fokus tetikus dan fokus papan kekunci.`}),`
`,(0,t.jsx)(n.p,{children:`Dua lagi keputusan menjadikan pengatasan membosankan:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Sifat tersuai slot.`}),` Setiap nilai visual ialah sifat tersuai `,(0,t.jsx)(n.code,{children:`--hx-*`}),`. Menggaya semula biasanya bermakna mentakrifkan semula token atau slot (`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`, `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`) dan bukannya bergelut dengan rantaian kekhususan.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Satu lapisan lata.`}),` Setiap helaian gaya HX tinggal dalam `,(0,t.jsx)(n.code,{children:`@layer hx`}),`. CSS aplikasi tanpa lapisan sentiasa menang tanpa mengira kekhususan — tiada `,(0,t.jsx)(n.code,{children:`!important`}),`, tiada helah `,(0,t.jsx)(n.code,{children:`:where()`}),`, tiada perlumbaan senjata masa penjanaan kod.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Pustaka juga hanya menetapkan semula apa yang dimilikinya: `,(0,t.jsx)(n.code,{children:`box-sizing`}),` dan `,(0,t.jsx)(n.code,{children:`position: relative`}),` berskop kepada `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),`, dan tetapan semula `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` dipilih masuk. Meletakkan HX dalam aplikasi sedia ada tidak boleh mengubah model kotak halaman hos secara senyap.`]}),`
`,(0,t.jsxs)(n.p,{children:[`Pilihan ini adalah sebahagian daripada API. Jika anda lebih suka prop `,(0,t.jsx)(n.code,{children:`sx`}),` dan objek gaya masa jalan, HX akan terasa berpendirian dan peringkat rendah. Jika anda lebih suka CSS boleh diramal yang boleh dibaca dalam devtools, ia akan terasa melegakan.`]}),`
`,(0,t.jsx)(n.h2,{id:`apa-yang-ada-dalam-kotak`,children:`Apa yang ada dalam kotak`}),`
`,(0,t.jsx)(n.p,{children:`Tindanan ini kini menghantar tiga pakej:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — model reaktif dengan peristiwa perubahan beralamat laluan dan tiada kebergantungan masa jalan.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — komponen React: input dan input berformat, kotak semak dan radio, pilih, pemilih tarikh masa berbilang kalendar, butang dan bar tindakan, primitif susun atur, panel, tab, jadual dan penomboran, tindanan (dialog, drawer, makluman, toast, popup), muat naik, tooltip, cangkuk dan utiliti. Sekitar 35 komponen, semuanya menggunakan perbendaharaan kata prop yang sama, atribut `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` dan lapisan lata.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — DSL halaman, pengesahan masa jalan, pembina tindanan dan susun atur, campur perbendaharaan kata AI.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Beberapa ciri wajar disebut khas:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Pemilih tarikh masa berbilang kalendar.`}),` Selain kalendar Gregorian, pemilih menyokong penyedia kalendar seperti era Jepun, Buddha, Cina, Ibrani, Etiopia, Islam dan Parsi, dengan pengepala, nama bulan dan pengendalian era bagi setiap kalendar. Setiap penyedia didayakan secara eksplisit, dan navigasi papan kekunci dan penuding berkongsi satu keadaan sorotan supaya tetikus tidak pernah mempunyai laluan interaksi yang tiada pada papan kekunci.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Jadual yang mengikat model.`}),` Tatasusunan baris, takrif lajur dan sel mengikat melalui mekanisme `,(0,t.jsx)(n.code,{children:`$field`}),` yang sama seperti input. Menyunting medan dalam borang dan memaparkannya dalam panel atau jadual lain tidak memerlukan kod penyegerakan.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Token reka bentuk bertaip.`}),` Prop menggunakan gabungan token (`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`, `,(0,t.jsx)(n.code,{children:`color="primary"`}),`, `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`) yang memetakan 1:1 kepada sifat tersuai CSS. Nilai piksel ad-hoc melalui `,(0,t.jsx)(n.code,{children:`style`}),`, bukan melalui API token.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Saluran peristiwa berskop penyedia.`}),` Popup, pilih, pemilih, muat naik dan actions berkomunikasi secara dalaman melalui pemancar peristiwa berskop dan bukannya mengangkat keadaan ke penyedia akar.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`pertukaran`,children:`Pertukaran`}),`
`,(0,t.jsx)(n.p,{children:`HX bukan pengganti terus bagi pustaka komponen terkawal, dan ia tidak cuba menjadi begitu. Mengamalkannya bermakna mengamalkan pendiriannya:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Model adalah berpendirian.`}),` HX menghantar lapisan data dan gaya pengikatannya sendiri. Jika aplikasi anda sudah mempunyai bekas keadaan yang anda suka, HX tidak memasukkannya seperti pustaka borang.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Model hidup di luar kitaran render React.`}),` Mengubah model tidak merender semula pokok dengan sendirinya; komponen melanggan laluan secara eksplisit. Inilah yang menjadikan kemas kini bersasar dan logik boleh diuji, tetapi ia ialah model mental yang berbeza daripada `,(0,t.jsx)(n.code,{children:`useState`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS adalah sebahagian daripada API.`}),` Menggaya semula bermakna menulis CSS terhadap atribut dan sifat tersuai yang didokumenkan. Tiada prop gaya JavaScript untuk bergantung.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ekosistem masih muda.`}),` HX berada pada versi 0.1.x. Permukaan komponen adalah besar, tetapi komuniti dan integrasi pihak ketiga masih terbentuk.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ia tindanan penuh, bukan pek widget.`}),` Empat idea itu lebih berguna bersama daripada berasingan. Jika anda hanya perlukan butang, ekosistem yang lebih besar mungkin pilihan yang lebih baik.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Lesen juga wajar dibaca sebelum mengamalkan: penggunaan bukan komersial dilesenkan di bawah terma MIT, manakala penggunaan komersial memerlukan pendaftaran dan pensijilan percuma bagi setiap projek. Pendaftaran komersial adalah percuma; lihat `,(0,t.jsx)(n.code,{children:`LICENSE`}),` repositori untuk terma tepat.`]}),`
`,(0,t.jsx)(n.h2,{id:`untuk-siapa-ia`,children:`Untuk siapa ia?`}),`
`,(0,t.jsx)(n.p,{children:`HX dibina untuk pasukan yang menulis aplikasi dalaman berat data dalam React: pengurusan pesanan, borang pejabat belakang, jadual boleh konfigurasi, aliran kerja berbilang langkah, dan halaman yang menggabungkan model, pengesahan, tindakan dan tindanan. Ia juga merupakan eksperimen tentang rupa pustaka komponen apabila lapisan data, kontrak pengikatan dan penerangan halaman direka bersama dan bukannya dipasang dalam tiga pustaka berasingan.`}),`
`,(0,t.jsx)(n.p,{children:`Ia juga untuk pasukan di mana pereka, penganalisis perniagaan dan pembangun perlu bekerja pada halaman perusahaan yang sama: pokok halaman boleh dibaca oleh ketiga-tiganya, dan pembangun boleh memperdalam apa yang diterangkan oleh BA atau pereka dan bukannya bermula semula daripada tangkapan skrin.`}),`
`,(0,t.jsxs)(n.p,{children:[`Jika anda pernah menyalin rekod ke dalam keadaan React hanya supaya borang boleh menyuntingnya, menulis `,(0,t.jsx)(n.code,{children:`useEffect`}),` untuk melumpuhkan butang berdasarkan medan, atau bergelut dengan `,(0,t.jsx)(n.code,{children:`!important`}),` untuk menggaya semula komponen pihak ketiga, HX wajar dilihat.`]}),`
`,(0,t.jsx)(n.h2,{id:`pautan`,children:`Pautan`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Halaman pendaratan:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Dokumentasi:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (komponen):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (DSL halaman):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};