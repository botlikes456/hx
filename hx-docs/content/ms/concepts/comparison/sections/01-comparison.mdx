# Perbandingan

HX bukan pengganti terus bagi pustaka komponen terkawal. Perbezaannya paling mudah dilihat dalam tiga lapisan: berbanding pustaka komponen secara umum, berbanding pustaka React khususnya, dan berbanding pustaka Vue/Angular yang rangkanya sudah membawa kereaktifan.

## Perbezaan daripada Pustaka Komponen Umum

Kebanyakan pustaka komponen ialah himpunan widget: setiap komponen menerima prop dan memancarkan peristiwa, dan aplikasi menentukan di mana keadaan disimpan dan bagaimana ia bergerak antara komponen. HX mengambil pendirian tentang soalan itu — ia membawa lapisan data bersama komponen dan menjadikan pengikatan sebahagian daripada API komponen.

| Perkara | Pustaka komponen secara umum | HX |
|---------|-------------------------------|----|
| Pemilikan keadaan | Urusan aplikasi; komponen kebanyakannya tanpa keadaan | `@hxbl/data` adalah sebahagian daripada keluarga pakej yang sama dengan komponen |
| Pengikatan data | Prop dan peristiwa; pengikatan dua hala diserahkan kepada aplikasi atau pustaka borang | `$model` + `$field` pada komponen itu sendiri |
| Penyegerakan merentas komponen | Aplikasi menghantar data ke bawah atau memperkenalkan stor bersama | Model memancarkan peristiwa perubahan peringkat laluan; setiap komponen yang melanggan laluan itu dikemas kini |
| Gaya | Berbeza-beza: CSS/SCSS, nama kelas, CSS-in-JS | Atribut `data-hx-*` dan sifat tersuai CSS dalam lapisan lata |
| Masa jalan tambahan | Selalunya masa jalan gaya dan/atau pustaka borang | Tiada masa jalan CSS-in-JS, tiada pustaka borang |
| Sifat berpendirian | Biasanya membiarkan anda memilih pengurusan keadaan | Menetapkan model dan gaya pengikatan |

Penyegerakan merentas komponen bukan ciri berasingan yang dilapiskan di atas pengikatan; ia terbit daripada sistem peristiwa model. Tulisan melalui proksi memancarkan peristiwa perubahan yang membawa laluan, nilai lama dan nilai baharu. Setiap komponen yang melanggan laluan itu — atau laluan kad liar yang sepadan — menerima peristiwa dan mengemas kini dirinya, di mana sahaja ia berada dalam pokok React:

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

Tiada konteks bersama, bas peristiwa atau render semula induk terlibat. Itulah bahagian yang ditinggalkan oleh pustaka komponen umum kepada aplikasi: ia menentukan di mana nilai disimpan, tetapi bukan bagaimana baki UI mendengar tentang perubahan itu.

Kesannya ialah pustaka yang lebih sempit dan berpendirian. Kawalan, label, jadual dan pemilih kekal konsisten secara percuma, tetapi aplikasi mengamalkan sistem model dan bukannya memasang HX ke dalam bekas keadaan sewenang-wenangnya.

## Perbezaan daripada Pustaka Komponen React

Pustaka komponen React biasanya mengikut konvensyen komponen terkawal: komponen menerima `value` dan memanggil `onChange`, dan aplikasi menyimpan nilai dalam keadaan React atau stor. HX menggantikan kontrak itu dengan model proksi bolehubah.

| Perkara | Pustaka komponen React biasa | HX |
|---------|-----------------------------------|----|
| Nilai medan | `value` + `onChange` setiap medan | `$model` + `$field`; komponen membaca dan menulis model |
| Pemilikan keadaan | Diangkat ke keadaan React, selalunya diduplikasi dalam pustaka borang dan cache pelayan | Satu objek reaktif; setiap komponen terikat berkongsinya |
| Kemas kini | Tulisan keadaan merender semula subpokok komponen pemilik | Langganan peringkat laluan; hanya komponen yang terikat pada laluan yang berubah dikemas kini |
| Medan berkaitan | Pengendali membaca dan mengemas kini kepingan keadaan lain | Mana-mana komponen boleh membaca mana-mana laluan pada bila-bila masa |
| Borang | Formik, React Hook Form atau pengendali tulisan tangan biasanya ditambah | `HxWithCheck` dan API konteks borang terbina dalam |
| Gaya | CSS-in-JS atau nama kelas yang dijana adalah biasa | Atribut `data-hx-*` dan sifat tersuai CSS |
| Gandingan | Pakej UI bebas daripada mana-mana pustaka keadaan | Komponen direka di sekitar `@hxbl/data` |

Model render React tidak berubah: model bukan keadaan React, dan React tidak menjejaknya secara automatik. Komponen melanggan laluan yang mereka gunakan dengan `ERO.on` dan mengemas kini diri mereka apabila laluan tersebut berubah. Model mental React yang paling hampir ialah stor bolehubah pustaka borang — tetapi model yang sama juga menyokong jadual, pemilih, panel dan label biasa, bukan hanya penghantaran borang.

## Perbezaan daripada Pustaka Vue dan Angular

Vue dan Angular sudah menyediakan kereaktifan pada peringkat rangka kerja, dan pustaka komponen mereka dibina di atasnya. HX membawa idea yang setanding kepada React, tetapi sebagai model eksplisit beralamat laluan dan bukannya bahagian implisit sistem render.

| Perkara | Pustaka komponen Vue / Angular | HX |
|---------|-----------------------------------|----|
| Sumber kereaktifan | Vue: `reactive()` / `ref()`; Angular: pemerhatian RxJS, kawalan borang, dan isyarat | Model proksi daripada `@hxbl/data` dengan peristiwa perubahan berasaskan laluan |
| Sintaks pengikatan | Vue: `v-model`; Angular: `[(ngModel)]` atau `formControlName` | `$model` + `$field` dengan laluan rentetan |
| Penjejakan kemas kini | Vue menjejak kebergantungan semasa render; Angular menggunakan pengesanan perubahan, pemerhatian atau isyarat | Komponen melanggan laluan secara eksplisit dengan `ERO.on`; keadaan React tidak terlibat |
| Pengesahan | Modul borang rangka kerja atau pengesah pihak ketiga | `HxWithCheck` dan API konteks borang, berasingan daripada model |
| Gandingan rangka kerja | Terikat pada masa jalan rangka kerja (pengkompil templat, DI, pengesanan perubahan) | Lapisan data tidak bergantung pada rangka kerja; komponen khusus React sahaja |

Pembangun Vue akan mengenali model berasaskan proksi, tetapi HX tidak menjejak kebergantungan secara automatik semasa render: komponen mesti melanggan laluan yang dipaparkannya. Pembangun Angular yang datang daripada Borang Reaktif akan mengenali laluan eksplisit dan pemisahan model dan pengesahan, tetapi tiada objek `FormGroup`, saluran pemerhatian atau suntikan kebergantungan untuk dipelajari.

Benang yang sama: Vue dan Angular menjadikan kereaktifan sebagai primitif rangka kerja; HX membungkusnya sebagai lapisan data eksplisit yang komponen React pilih untuk masuk, satu laluan pada satu masa.
