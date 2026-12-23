# Table

## Penggunaan Asas

Jadual data dengan sokongan pengepala berbilang baris, cantuman sel, baris bersarang, baris kumpulan, dan lajur indeks baris pilihan. Render `<div>` dengan susun atur grid CSS.

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Sel pengepala; mesti membentuk matriks lengkap (lihat di bawah) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Sel lajur, atau fungsi yang mengembalikannya bagi setiap baris data |
| `fixedStartColumns` | `number` | — | Bilangan lajur awal yang ditetapkan (melekit) di tepi inline-start semasa menatal secara mendatar; `0` dianggap dimatikan |
| `fixedEndColumns` | `number` | — | Bilangan lajur akhir yang ditetapkan (melekit) di tepi inline-end semasa menatal secara mendatar; `0` dianggap dimatikan |
| `rowIndex` | `boolean` | `false` | Tunjukkan lajur indeks baris |
| `rowIndexMinWidth` | `number` | `40` | Lebar minimum dalam px bagi lajur indeks baris |
| `rowIndexMaxWidth` | `number` | `48` | Lebar maksimum dalam px bagi lajur indeks baris; diabaikan apabila lebih kecil daripada `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Tunjukkan sempadan |
| `borderRadius` | `HxBorderRadius` | `'md'` | Jejari sempadan |
| `columnGridLines` | `boolean` | `false` | Tunjukkan garis grid lajur antara lajur |
| `rowGridLines` | `boolean` | `false` | Tunjukkan garis grid baris antara baris data (lihat [Grid Lines](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Tunjukkan latar belakang baris berselang-seli |
| `scrollHeight` | `number` | — | Tinggi maksimum pengepala dan badan dalam px; bar menatal menegak muncul apabila kandungan melebihinya, dan pengepala kekal melekit di bahagian atas semasa menatal |
| `renderAsForm` | `boolean` | `false` | Terima objek sebagai satu baris untuk mensimulasikan render borang; sering digunakan dengan `ignoreHeaders`. Objek dirender sebagai satu baris, tatasusunan dirender seperti baris standard dengan hover baris dinyahdayakan, dan null/undefined dianggap sebagai tatasusunan (baris tiada data ditunjukkan apabila ia kosong) |
| `nestedRow` | `boolean` | `false` | Sama ada jadual boleh mengandungi sel bersarang; mesti ditetapkan kepada `true` apabila fungsi `columns` mengembalikan sel yang mengandungi sel bersarang (tatasusunan `columns` statik dikesan secara automatik) |
| `nestedRowOperatorWidth` | `number` | `32` | Lebar dalam px bagi lajur operator kembang/lipat apabila ia tidak berkongsi lajur indeks baris |
| `nestedRowHover` | `boolean` | `false` | Sama ada baris bersarang mendapat sorotan hover tersendiri. Apabila `true` (dengan `nestedRowIndependentHover`): hover sel bersarang menyerlahkannya bersama sel operator; apabila `true` (tanpa kebebasan): sel bersarang menyertai sorotan baris standard; apabila `false`: hover sel bersarang menyerlahkan sel standard sebaliknya |
| `nestedRowIndependentHover` | `boolean` | `true` | Sama ada hover baris bersarang berfungsi secara bebas daripada sel standard (kedua-dua arah); sel kumpulan sentiasa hover secara bebas |
| `ignoreHeaders` | `boolean` | `false` | Langkau render pengepala (baris grid pertama ialah baris badan) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Teks atau kunci i18n untuk baris tiada data |
| `pagination` | `HxTablePaginationProps<PT>` | — | Render bar penomboran pengaki ([lihat di bawah](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Butang tindakan pengaki dan kandungan tersuai ([lihat di bawah](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Susun atur pengaki: `'page-end'` meletakkan penomboran di hujung dan butang di permulaan, `'page-start'` menukarkannya |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Sama ada baris gilir buang menyimpan baris yang dipilih pada halaman lain; `false` menyimpan hanya baris halaman semasa dalam baris gilir |
| `sortColumns` | `HxTableSortColumns` | — | Lajur boleh diisih dan arah awalnya ([lihat di bawah](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Lajur penapis dan nilai awalnya ([lihat di bawah](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Mod pencetus penapis kabur: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([lihat di bawah](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Teks atau kunci i18n untuk pemegang tempat input kabur ([lihat di bawah](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index pop timbul isihan |
| `sortPopupGapToEdge` | `number` | — | Jurang minimum antara pop timbul isihan dan tepi viewport |
| `filterPopupZIndex` | `number` | — | z-index pop timbul penapis |
| `filterPopupGapToEdge` | `number` | — | Jurang minimum antara pop timbul penapis dan tepi viewport |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Pengendali perubahan untuk kriteria penomboran/isihan/penapis — cangkuk ambilan, pilihan — resolve menerima perubahan, reject membatalkannya ([lihat di bawah](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Terbitkan baris untuk dirender daripada model dan kriteria semasa ([lihat di bawah](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Wajib.** Model reaktif (disebar automatik kepada anak) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Wajib.** Laluan medan model |

## HxTableHeaderCell

| Medan | Jenis | Keterangan |
|-------|------|-------------|
| `title` | `ReactNode` | Tajuk pengepala |
| `width` | `string \| number` | Lebar trek lajur. Nombor menghasilkan `minmax(<n>px, auto)` (minimum, jadi lajur boleh membesar); rentetan yang mengandungi panggilan fungsi CSS (`minmax()`, `fit-content()`, `calc()`, …), berakhir dengan `fr`, atau mengandungi `auto` digunakan sebagai trek seadanya; rentetan lain menjadi minimum bagi trek `minmax(<width>, auto)` |
| `indent` | `HxPadding` | Padding inline untuk sel |
| `row` | `number` | Nombor baris (berasaskan 1); diperlukan untuk sel yang bukan dalam baris pertama |
| `col` | `number` | Nombor lajur (berasaskan 1); lalai kepada susunan pengisytiharan |
| `rows` | `number` | Bilangan baris yang dirangkumi sel; hanya diperlukan apabila >= 2 |
| `cols` | `number` | Bilangan lajur yang dirangkumi sel; hanya diperlukan apabila >= 2 |

Tiada medan `tipTitle` / `tipContent`; benamkan tooltip dalam nod `title` jika perlu. `minWidth` dan `maxWidth` diisytiharkan dalam jenis tetapi **tidak digunakan** oleh susun atur — hanya `width` mengawal saiz.

Pengepala mesti membentuk matriks. Jurang diisi secara automatik dengan sel bantu kosong; sel yang bertindih diabaikan dengan ralat dilog ke konsol.

## HxTableColumnCell

Setiap item dalam `columns` (atau yang dikembalikan oleh fungsi `columns`) menerangkan satu sel badan bagi setiap baris data: `content` (dirender dengan model baris disisipkan), `indent` untuk padding inline, dan medan cantuman yang sama seperti sel pengepala: `row`, `col`, `rows`, `cols`. Bilangan lajur mesti sepadan dengan `headerColumnCount`; sel bercantum mesti kekal dalam matriks pengepala.

## Baris Bersarang dan Baris Kumpulan

Apabila `columns` ialah fungsi, sel yang dikembalikan boleh menambah baris tambahan di bawah baris data tertentu. Ini tidak kelihatan bagi tatasusunan `columns` statik — sel kumpulan biasanya terpakai hanya untuk sesetengah baris, bukan semuanya.

### Sel Bersarang

Menambah satu elemen dengan `nested: true` (jenis `HxTableNestedCell`) di hujung tatasusunan yang dikembalikan menambah baris bersarang boleh dikembangkan di bawah setiap baris data. Sel bersarang merangkumi semua lajur kecuali yang pertama (sel operator kembang/lipat):

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- Operator kembang/lipat (+/−) berkongsi lajur indeks baris apabila `rowIndex` dihidupkan; jika tidak, lajur operator selebar `nestedRowOperatorWidth` px disisipkan sebagai lajur pertama.
- Apabila operator berkongsi lajur indeks baris, hover ke atasnya menukar nombor baris kepada ikon operator; nombor baris ditunjukkan sebaliknya.
- Baris bersarang mengecut kepada ketinggian sifar; mengembangkannya menambah tinggi baris. Apabila jadual dengan sel bersarang tiada lajur `rowIndex`, `nestedRow` mesti ditetapkan kepada `true` (dengan `rowIndex` dihidupkan, atau dengan tatasusunan `columns` statik, ia dikesan secara automatik).

### Sel Kumpulan

Menambah satu lagi tatasusunan di hujung sel yang dikembalikan menambah baris kumpulan di bawah baris standard. Tatasusunan itu mengandungi sel kumpulan standard (sel `HxTableColumnCell` biasa, mengikut grid lajur jadual, termasuk lajur indeks baris / operator) dan secara pilihan sel kumpulan baris penuh:

- **Sel kumpulan standard** — sel `HxTableColumnCell` biasa; diletakkan pada grid lajur seperti baris biasa, menyokong cantuman `cols` / `rows` dan `content`.
- **Sel kumpulan baris penuh** — diisytiharkan dengan `fullLine: true` (jenis `HxTableGroupFullLineCell`); merangkul semua lajur secara automatik, mengabaikan `col` / `cols`, dan sentiasa melekit ke tepi inline-start (lebarnya ditetapkan kepada lebar jadual penuh supaya ia kekal utuh semasa menatal secara mendatar).
- Apabila sel kumpulan merangkumi berbilang baris (`rows >= 2` atau beberapa sel baris penuh disusun bertindih), sel yang bermula dalam baris selain yang pertama mesti menetapkan `row` (berasaskan 1, **bermula semula pada 1 dalam sel kumpulan**, tanpa mengira berapa banyak baris yang diduduki sel standard).
- Sel standard dan sel baris penuh boleh dicampur: sel standard membentuk baris kumpulan pertama, setiap sel baris penuh kemudian mengambil satu baris keseluruhan berikutnya.
- Sel kumpulan ditambah selepas sel bersarang (apabila kedua-duanya wujud), dan baris kumpulan terpakai hanya untuk baris data yang menghasilkannya.

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## Tatal Menegak

Menetapkan `scrollHeight` menghadkan ketinggian kandungan jadual (pengepala dan badan) dalam px; apabila kandungan melebihinya, bar menatal menegak muncul. Pengepala kekal kelihatan semasa menatal: sel pengepala melekat di bahagian atas bekas tatal (sel setiap baris pengepala mengekalkan offset melekitnya sendiri, menyokong pengepala berbilang baris). Lajur juga boleh melimpah secara mendatar apabila jumlah lebarnya melebihi lebar jadual; pengepala menatal bersama secara mendatar. Apabila `rowIndex` dihidupkan, lajur indeks baris melekat ke tepi inline-start semasa menatal secara mendatar (sel pengepalanya bertindih dengan sel pengepala melekit-atas yang lain, yang bertindan di atas sel badan biasa). `fixedStartColumns` / `fixedEndColumns` mengekalkan N lajur pertama/terakhir yang disematkan di tepi inline-start / inline-end dengan cara yang sama (diukur bagi setiap lajur grid, jadi ia berfungsi dengan pengepala berbilang baris dan sel bercantum); sempadan lajur tetap terakhir dilukis dengan warna sempadan `--hx-border-color-fix` yang lebih kuat untuk menonjol daripada garis grid biasa. Baris tiada data merangkumi semua lajur dan juga melekat ke tepi inline-start, mengekalkan kawasan hovernya utuh semasa menatal.

### Lajur Tetap

`fixedStartColumns` dan `fixedEndColumns` mengira lajur grid, termasuk lajur indeks baris. Contoh ini menyematkan lajur indeks baris dan ID ke permulaan dan Score ke hujung; tatal jadual ke sisi untuk melihatnya kekal di tempatnya.

## Garis Grid

`columnGridLines` dan `rowGridLines` melukis sempadan halus pada tepi dalaman grid:

- **Garis grid lajur** berjalan antara lajur; tepi luar lajur terakhir tidak mempunyai garis.
- **Garis grid baris** (`rowGridLines`) berjalan antara baris data. Tiada garis dilukis pada tepi bawah baris data terakhir — sempadan itu sudah menjadi tepi bawah jadual itu sendiri, dan garis grid baris di situ akan menggandakannya.
- Sel yang tidak mencapai penghujung blok templat barisnya (sel bercantum menegak merangkumi lebih banyak baris grid daripada jirannya) sentiasa merender sempadan bawahnya sendiri. Ini ialah sempadan sel itu sendiri, bukan garis grid, jadi tiada tetapan menogolkannya; ia kekal kelihatan walaupun di dalam baris data terakhir kerana bahagian bawahnya ialah bahagian dalam rentang menegak, bukan tepi bawah jadual.

## Penomboran, Isihan dan Penapis

Penomboran, isihan dan penapis membentuk satu **saluran kriteria**: prop mengisytiharkannya dan dua fungsi memandunya.

- `pagination` / `sortColumns` / `filterColumns` — mengisytiharkan bar pengaki, lajur boleh diisih dan lajur penapis, bersama kriteria awalnya (nilai penomboran dibaca daripada model penomboran, arah isihan daripada `defaultMethod` setiap lajur, nilai penapis daripada `defaultValue` setiap lajur).
- `fuzzyFilter` — mod pencetus penapis kabur: `'none'` tidak merender input kabur; `'enter'` menyerahkan hanya apabila Enter ditekan; `'enter+blur'` juga menyerahkan apabila blur dan teks berubah (jadi teks yang kelihatan sentiasa sepadan dengan kriteria yang digunakan selepas meninggalkan medan); `'change'` menyerahkan secara nyahdebap semasa menaip (mesra sisi klien, membazir sisi pelayan). Tekanan Enter selamat untuk IME (Enter yang mengesahkan komposisi tidak menyerahkan) dan dinyahdebap, jadi tekanan pantas bergabung menjadi satu perubahan. Nyahdebap `'change'` dan Enter berjalan pada 200 ms; penyerahan blur `'enter+blur'` berlaku serta-merta, dan hanya apabila teks berbeza daripada nilai yang terakhir diserahkan.
- `fuzzyPlaceholderKey` — teks atau kunci i18n yang ditunjukkan dalam input kabur; juga boleh ditetapkan melalui `configHxTable`. Lalai (`~HxCommon.TableFuzzyPlaceholder`) berakhir dengan "enter to search" — apabila mod `fuzzyFilter` tidak menyerahkan pada Enter (`'change'`), laraskan perkataan melalui `configHxTable` atau prop ini; mengekalkan satu perkataan global lebih diutamakan daripada gantian setiap jadual.
- `onCriteriaChanged` — pengendali perubahan, dicetuskan untuk setiap perubahan kriteria. Pilihan: bar penomboran dirender daripada pengisytiharan `pagination` dan bar alat daripada pengisytiharan `sortColumns` / `filterColumns` / `fuzzyFilter`, tanpa mengira pengendali ini. Tanpanya tiada apa yang diambil — perubahan kriteria kekal setempat (pemotongan sisi klien dan `renderPrepare`); bekalkannya untuk jadual sisi pelayan.
- `renderPrepare` — menerbitkan baris untuk dirender daripada model dan kriteria semasa.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` membenihkan saluran pada render pertama; menukarnya pada render kemudian adalah disokong. Jadual menyelaraskan kriteria yang digunakan: entri yang definisinya masih ada dikekalkan, entri yang definisinya hilang (atau jenis penapisnya berubah) dipangkas, kabur/penomboran digugurkan apabila pengisytiharannya hilang, dan penomboran dibenihkan apabila ia muncul. Apabila kriteria yang digunakan benar-benar berubah, perubahan kriteria `'props-change'` dicetuskan melalui `onCriteriaChanged` dan bar alat serta badan dilukis semula. Namun, kekalkan pengisytiharan statik apabila boleh — setiap perubahan menelan kos ambilan data apabila pengendali dibekalkan, dan objek yang dicipta semula secara inline mencetuskan penyelarasan (murah) pada setiap render semula hos.

### Saluran Kriteria

Setiap perubahan (saiz halaman, nombor halaman, isihan, penapis, kabur, atau perubahan prop pengisytiharan) menghasilkan snapshot kriteria `HxTableDataCriteria` — bahagian yang berubah tambah semua yang terkumpul setakat itu:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

Snapshot dihantar kepada `onCriteriaChanged($model, data, context)`:

- **Snapshot boleh diubah** — pelarasan yang dibuat dalam pengendali (contohnya mengira semula `totalPages` selepas ambilan) dikekalkan dalam kriteria yang digunakan.
- **Resolve** untuk menerima: kriteria dikemas kini dan badan jadual dirender semula dengannya.
- **Reject** untuk membatalkan: interaksi digulung balik dan kriteria sebelumnya kekal.

Semasa render, badan menjalankan `renderPrepare($model, data, context)` dengan kriteria semasa dan kemudian memotong baris yang dikembalikan mengikut nilai model penomboran — nombor halaman di luar julat jatuh balik ke halaman terakhir (25 item, halaman 5, saiz 10 → 5 item terakhir).

Menukar halaman — melalui nombor halaman atau saiz halaman — juga memulihkan kedudukan tatal kandungan ke atas dan ke inline-start. Perubahan penapis, isihan dan kabur mengekalkan kedudukan semasa: set hasilnya biasanya berubah di tempatnya, dan pelayar hanya mengehadkan kedudukan apabila kandungan baharu tidak lagi melangkaui sejauh itu.

### onCriteriaChanged

Pengendali perubahan, dicetuskan untuk **setiap** perubahan kriteria — saiz halaman, nombor halaman, isihan, penapis, kabur dan perubahan prop pengisytiharan (`type: 'props-change'`). Resolve menerima perubahan; reject membatalkan dan menggulungnya balik (ambilan yang gagal mengekalkan halaman sebelumnya). Snapshot boleh diubah, dan selepas render badan seterusnya jadual membeza penomboran kriteria dengan model penomboran dan secara senyap menulis semula perbezaannya — jadi pembetulan yang anda buat pada `data.pagination` (jumlah, nombor halaman dibetulkan) berakhir di bar pengaki tanpa kerja tambahan.

Cara anda menulisnya bergantung pada lokasi data:

- **Sisi pelayan** (model memegang satu halaman): ambil baris baharu ke dalam model, kemudian betulkan jumlah pada snapshot — dan nombor halaman apabila halaman yang diminta melebihinya.

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **Sisi klien** (model memegang semuanya): biasanya hanya resolve — perubahan isihan, penapis, kabur dan nombor halaman tidak pernah mengubah set data, dan perubahan saiz halaman dibetulkan secara automatik selagi `totalItems` masih sama dengan panjang set data keseluruhan (lihat kaveat di bawah `renderPrepare`). Kerja sebenar berada dalam `renderPrepare` (di bawah).
- **Hibrid** (baris diambil daripada pelayan, kabur/penapis/isihan digunakan pada halaman semasa secara setempat): resolve dan biarkan `renderPrepare` melakukan kerja setempat.

Nota: kerana model memegang satu halaman sahaja, pemotongan sisi pelayan mengehadkan `pageNumber` kepada `1`, jadi lajur indeks baris bermula semula pada `1` pada setiap halaman — hanya mod sisi klien meneruskannya merentasi halaman. Pengendali yang tidak pernah membetulkan jumlah membiarkan bar penomboran pada nilai sebelumnya.

### Keserentakan

Hanya satu permintaan perubahan kriteria sedang berjalan pada satu masa. Snapshot kriteria dibaca daripada kriteria yang digunakan apabila perubahan bermula dan ditulis balik selepas `onCriteriaChanged` resolve, dan respons jauh mungkin kembali dalam susunan berbeza daripada yang dihantar. Perubahan kedua yang tiba semasa yang pertama masih berjalan oleh itu **ditolak serta-merta**: callback-nya menerima `false` dengan ralat, kriteria yang digunakan tidak disentuh dan badan tidak dilukis semula.

Menolak berbanding menyusun giliran: giliran masih akan berakhir dengan "permintaan pertama berjaya, yang kedua gagal", dan tiada keadaan akhir yang boleh dipertahankan untuk jatuh balik — sasaran permintaan kedua tidak pernah digunakan, manakala kawalan yang memulakannya sudah menunjukkannya.

Apakah yang dilakukan oleh setiap sumber apabila ia ditolak:

- **Penomboran** — `HxPagination` mengembalikan nombor halaman / saiz halaman kepada nilai sebelum interaksi, jadi nilai yang dipaparkan sentiasa sepadan dengan kriteria yang digunakan. Semasa perubahannya sendiri sedang berjalan ia juga melitupi bar dengan overlay memuatkan (`pointer-events: auto`) dan menetapkan `data-hx-temporary-paralysis` pada pilihan nombor halaman dan saiz halaman, jadi perubahan kedua tidak boleh dimulakan daripada UI pun.
- **Isihan / penapis** — pop timbul kekal terbuka dan tiada apa yang digunakan; keadaan penyuntingan setempat kekal, jadi pengguna boleh mengesahkan semula kemudian. Mengosongkan isihan/penapis berkelakuan sama.
- **Kabur** — lihat [pencapahan kabur](#the-fuzzy-divergence).

Perubahan prop pengisytiharan (`type: 'props-change'`) sengaja tidak disekat oleh pengawal ini: ia ialah perubahan besar, dan menyekatnya akan membiarkan jadual pada kriteria lapuk. Ia mungkin bertindih dengan permintaan pengguna yang dimulakan dalam tetingkap yang sama; itu diterima.

### Overlay penolakan

Setiap perubahan yang ditolak menunjukkan overlay `HxTableCriteriaChangeRequestRejected`, yang dieksport daripada `@hxbl/components`. Menunjukkan overlay yang idnya tiada templat ialah no-op senyap, jadi ini tidak menelan kos sehingga aplikasi memilih untuk menyertainya:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Satu overlay ditunjukkan bagi setiap operasi yang ditolak — satu klik pada sahkan pop timbul, atau satu penyerahan kabur dinyahdebap setiap tetingkap 200 ms.
- `$model` overlay membawa `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), jadi templat boleh mengubah mesejnya mengikut sumber.
- Tetapkan kelewatan tutup: tanpanya, operasi yang ditolak mengumpulkan toast yang pengguna perlu tutup secara manual.

### Pencapahan Kabur

Kabur ialah satu-satunya sumber yang niatnya tidak boleh digulung balik, kerana niat itu berada dalam medan input dan milik taipan pengguna. Medan menyimpan dua nilai: teks, dan `lastCommittedValue`, teks yang penyerahannya dicuba. Penyerahan memajukan `lastCommittedValue` **sebelum** memanggil `fuzzyChange`, jadi ia maju walaupun perubahan tidak digunakan.

Itu meninggalkan dua cara untuk mencapai keadaan skrin yang sama — medan menunjukkan teks X manakala kriteria kabur yang digunakan masih memegang nilai lebih lama:

- **Ditolak oleh pengawal** — permintaan tidak pernah sampai kepada `onCriteriaChanged`.
- **Dihantar dan gagal** — permintaan telah keluar dan gagal; badan menyimpan data untuk teks kabur sebelumnya.

Kedua-duanya membetulkan sendiri pada penyerahan kabur berjaya seterusnya: menyunting teks (mod `'change'` menyerahkan pada nyahdebap seterusnya) atau menekan Enter lagi. Perhatikan bahawa `'enter+blur'` **tidak** mencuba semula pada blur selepas penyerahan ditolak atau gagal: pengendali blur melangkau apabila teks sama dengan `lastCommittedValue`, yang sudah maju. Menyunting teks atau menekan Enter diperlukan.

Perbezaan ini bebas daripada keserentakan — sebarang permintaan kabur yang gagal meninggalkan keadaan yang sama — jadi ia ialah sifat pencetus kabur, bukan pengawal dalam penerbangan.

### renderPrepare

Menerbitkan baris yang dirender badan dengan menggunakan penapis, isihan dan penomboran. Ia berjalan pada **setiap render badan** dan menerima objek kriteria **langsung** — bukan salinan — yang menyebabkan kontrak penomboran di bawah berfungsi. Perkataan dan kriteria kabur tiba **terhurai** — tatasusunan `and` / `or` bagi istilah, bukan teks yang ditaip — jadi `renderPrepare` melaksanakan semantik padanan itu sendiri (pop timbul penapis menyusun semula kepada teks hanya untuk paparan). Jadual juga memotong baris yang dikembalikan mengikut nilai model penomboran; nombor halaman di luar julat jatuh balik ke halaman terakhir (25 item, halaman 5, saiz 10 → 5 item terakhir).

- **Sisi pelayan**: biasanya tidak ditetapkan — model sudah memegang baris untuk ditunjukkan; tetapkan hanya untuk pemprosesan tambahan setiap render ke atas baris yang diambil.
- **Sisi klien**: gunakan penapis dan isihan ke atas keseluruhan set data dalam memori, kembalikan baris yang sepadan, dan betulkan penomboran yang ditapis (kontrak di bawah).

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **Hibrid**: kabur/penapis/isihan hanya terpakai pada halaman semasa; kembalikan baris yang diproses dan biarkan `criteria.pagination` tidak disentuh.

Kontrak pembetulan penomboran: tulis jumlah yang ditapis dan nombor halaman yang sah dalam julat dengan **mengubah `criteria.pagination` di tempatnya** — jangan sekali-kali menggantikan objek. Selepas `renderPrepare` kembali, jadual membandingkan penomboran kriteria dengan model penomboran dan secara senyap menulis balik sebarang perbezaan, kemudian melukis semula bar pengaki — `pageSize` kriteria diselaraskan dahulu kepada nilai semasa model penomboran, jadi tulis balik tidak pernah mengubahnya; selepas penapis menggantikan set baris, bar menunjukkan halaman dan jumlah yang dibetulkan tanpa kerja tambahan. Kekalkan pembetulan ini idempoten (`renderPrepare` berjalan pada setiap render): hadkan, jangan sekali-kali set semula — `pageNumber = 1` tanpa syarat akan menelan navigasi halaman. Dan setelah jumlah yang ditapis berada dalam model penomboran, pembetulan automatik saiz halaman tidak lagi sepadan (`totalItems` tidak lagi sama dengan panjang set data keseluruhan) — hadkan di atas sudah merangkumi laluan itu.

### Pengisytiharan Isihan dan Penapis

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` mengenal pasti lajur dalam kriteria isihan; `defaultMethod` membenihkan arah awal.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` memilih editor pop timbul dan bentuk nilai: `words` — teks bebas di mana ruang memisahkan alternatif dan koma menggabungkannya dengan and, lalai dipangkas dan ditukar kepada huruf kecil dengan kosong bermakna tiada nilai; `select` / `m-select` — pilih daripada `options` (kekurangan `options` menurunkan taraf lajur kepada `words`), nilai pilihan tunggal atau berbilang; `range` — dua nilai yang menentukan selang (`between` = di dalam, `not-between` = di luar); sempadan dipangkas dengan kosong bermakna tiada nilai, dan baris julat dengan kedua-dua sempadan kosong digugurkan apabila pop timbul penapis disahkan. `defaultMethod` lalai kepada `match` (`between` untuk `range`); `defaultValue` membenihkan kriteria awal.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, lalai `'none'` — mod pencetus penapis kabur (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, lihat baris prop di atas untuk semantiknya). Ia juga boleh ditetapkan secara global melalui `configHxTable`. Walau apa pun modnya, teks yang diserahkan dihurai dengan sintaks words (ruang = alternatif, koma = and) menjadi `HxTableFuzzyCriteria` dan memandu saluran kriteria seperti mana-mana interaksi lain.

### Bar Alat

Bar alat dirender di atas kandungan apabila sekurang-kurangnya satu daripada `sortColumns` / `filterColumns` (tatasusunan tidak kosong) atau `fuzzyFilter !== 'none'` diisytiharkan; jika tidak, tiada bar alat dirender sama sekali. Ia mempunyai dua baris:

- **Baris kriteria** — input kabur (apabila dihidupkan), butang isihan dan butang penapis.
- **Baris kriteria yang digunakan** — dirender apabila kriteria isihan atau penapis aktif: lencana bagi setiap lajur isihan yang digunakan (dengan ikon asc/desc) dan setiap penapis yang digunakan (label kaedah + nilai), serta butang kosongkan kriteria. Mengosongkan membuang kriteria isihan dan penapis tetapi mengekalkan teks kabur; jenis kriteria yang dipancarkan bergantung pada apa yang hadir (`'clear-sort-and-filter'`, `'sort-change'` atau `'filter-change'`).

Pop timbul isihan menyunting senarai lajur tersusun: togol asc/desc setiap lajur, gerak atas/bawah dan kosongkan setiap baris, pilih tambah lajur, serta butang sahkan / batal / kosongkan. Sahkan menggunakan `'sort-change'` dan menutup pop timbul hanya apabila pengendali resolve — `onCriteriaChanged` yang ditolak membiarkan pop timbul terbuka dengan suntingan yang dipentaskan. Pop timbul penapis mencerminkan ini: pilih tambah lajur, menu lungsur kaedah yang dihadkan oleh jenis lajur (`match` / `not-match` berbanding `between` / `not-between`), editor nilai setiap jenis (input teks, `HxSelect` / `HxMSelect`, atau dua input sempadan julat), baris julat serba kosong digugurkan semasa sahkan, dan sahkan / batal / kosongkan dengan tingkah laku tutup-atas-resolve yang sama.

### Kunci i18n Bar Alat dan Pop Timbul

| Prop | Lalai | Tujuan |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Pilih tambah lajur pop timbul isihan, tiada lajur lagi |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Label tambah lajur pop timbul isihan |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Pilih pop timbul isihan, pilihan kosong |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | Kunci `Apply` / `Discard` / `Clear` | Butang pengaki pop timbul isihan |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Label kaedah words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Label kaedah julat |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Pilih tambah lajur pop timbul penapis, tiada lajur lagi |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Pemegang tempat input nilai words |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Label tambah lajur pop timbul penapis |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Pilih pop timbul penapis, pilihan kosong |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | Kunci `Apply` / `Discard` / `Clear` | Butang pengaki pop timbul penapis |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Butang kosongkan baris kriteria yang digunakan |

### Bar Pengaki

`footerLayout` meletakkan bar penomboran dan butang tindakan di sisi bertentangan pengaki: `'page-end'` (lalai) meletakkan penomboran di hujung dan butang di permulaan, `'page-start'` menukarkannya. Pengaki dirender hanya selepas susun atur jadual dimulakan, bersama pengepala dan badan; apabila tiada penomboran mahupun butang pengaki, pengaki disembunyikan.

Prop penomboran diteruskan ke `HxPagination` ([lihat HxPagination](/components/pagination)), kecuali `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — ia tidak diterima di sini dan dihalakan melalui `onCriteriaChanged` sebaliknya. `keepPageNumberWhenSizeChange` (lalai `true`) mengawal pelarasan nombor halaman automatik pada perubahan saiz halaman sisi klien — `true` mengekalkan halaman semasa (dihadkan kepada halaman terakhir apabila ia keluar julat), `false` sentiasa kembali ke halaman 1; pelarasan terpakai selagi `totalItems` masih sama dengan panjang set data keseluruhan (lihat kaveat di bawah `renderPrepare`). Dalam mod sisi klien lajur indeks baris berterusan merentasi halaman; dalam mod sisi pelayan ia bermula semula pada `1` setiap halaman. Dalam mod sisi klien, `totalPages` / `totalItems` mesti hadir dalam model penomboran sebelum render.

`buttons` memilih untuk menyertai tindakan terbina dalam; setiap satu dirender hanya apabila didayakan (dan mana-mana dua atau lebih dikumpulkan dalam bar butang):

| Medan | Jenis | Keterangan |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Menambah satu baris ke model — objek kosong, atau objek yang dikembalikan oleh kilang — dan merendernya di tempatnya |
| `removeSelectedRows` | `boolean` | Membuang baris dalam baris gilir buang |
| `removeRenderedRows` | `boolean` | Membuang baris yang sedang dirender (halaman semasa) |
| `removeAllRows` | `boolean` | Mengosongkan model |
| `custom` | `ReactNode` | Kandungan tambahan dirender di sebelah butang terbina dalam |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | Kunci i18n atau nod bagi setiap label butang; lalai global berada dalam `HxTableDefaults` dan `configHxTable` |

Baris yang dipilih untuk dibuang berada dalam baris gilir buang peringkat jadual yang didedahkan melalui `HxTableContext`: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` dan `askRenderedRows(callback)`. `HxTableBodyRowContext` mendedahkan `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` dan `remove()` untuk kandungan yang dirender dalam baris. Baris gilir dipangkas kepada set data semasa apabila diminta; `acrossPagesRemoveQueue` juga menentukan sama ada baris yang dipilih pada halaman lain kekal di dalamnya atau hanya baris halaman semasa.

Kawalan pemilihan baris dan pengepala disediakan sebagai komponen pratakrif, yang bertujuan untuk digunakan terus dalam `columns` / `headers`:

- `HxTableRowSelectToRemoveQueue` — kotak semak untuk sel baris yang menogol keahlian baris gilir buang baris itu; `HxTableRowSelectToCategory({name})` melakukan perkara sama untuk kategori bernama.
- `HxTableHeaderSelectToRemoveQueue` — kotak semak pilih-semua untuk pengepala lajur pemilihan, merangkumi baris halaman semasa; ia menerbitkan semula keadaannya apabila baris dipilih, ditambah, dibuang atau halaman berubah. `HxTableHeaderSelectToCategory({name})` mencerminkannya untuk kategori.

Pemilihan boleh dipandu daripada dua perspektif, dan setiap satu mendengar peristiwa pihak yang lain:

- **Perspektif baris** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` mengubah baris konkrit, biasanya satu baris. Kawalan yang bertindak cara ini (kotak semak baris) mendengar peristiwa yang dirender, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Perspektif baris yang dirender** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` mengubah setiap baris yang sedang dirender. Kawalan yang bertindak cara ini (kotak semak pilih-semua pengepala) mendengar peristiwa baris, `onSelectToRemoveQueue` / `onSelectToCategory`.

Oleh itu perubahan tidak pernah kembali kepada pihak yang memulakannya: pemilihan pukal tidak memancarkan peristiwa baris, dan pemilihan baris tunggal tidak memancarkan peristiwa yang dirender.

Kategori bernama didedahkan melalui `HxTableContext` sebagai `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` dan `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` mendedahkan set yang sama terhad kepada baris semasa.

## Hover Baris

Hover mana-mana sel badan menyerlahkan keseluruhan baris data tempatnya (baris mengekalkan latar belakang hovernya walaupun merentasi sel bercantum menegak). Baris di bawah penuding juga kekal diserlahkan apabila bergerak antara selnya sendiri.

Apabila sel bersarang atau kumpulan wujud, baris terbahagi kepada tiga zon hover, setiap satu boleh diserlahkan sendiri:

- **Sel standard** (termasuk sel indeks baris / operator) sentiasa diserlahkan bersama sebagai satu baris.
- **Sel kumpulan** sentiasa hover secara bebas: hover sel kumpulan menyerlahkan hanya sel kumpulan baris itu, tidak pernah sel standard di atas atau sel bersarang di bawah.
- **Sel bersarang**: dikawal oleh dua prop hover.

  | `nestedRowIndependentHover` | `nestedRowHover` | Hover baris standard | Hover sel bersarang |
  |---|---|---|---|
  | `true` (lalai) | `true` | Sel standard sahaja | Sel bersarang + sel operator |
  | `true` (lalai) | `false` | Sel standard sahaja | Sel standard (sama seperti hover baris standard) |
  | `false` | `true` | Sel standard + sel bersarang | Sel standard + sel bersarang (satu zon keseluruhan) |
  | `false` | `false` | Sel standard sahaja | Sel standard (sama seperti hover baris standard) |

## Konteks Jadual

Jadual menyertai rantaian konteks hierarki (lihat [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider`, dan `HxTableBodyRowProvider` / `HxTableBodyCellProvider` bagi setiap baris / sel mendaftarkan `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext`, dan `HxTableBodyCellContext`. Akar jadual, penanda permulaan badan, dan setiap sel badan mengikat elemen DOMnya, jadi carian sisi DOM dari dalam sel menyelesaikan konteks sel dan jadual; peringkat baris dan badan boleh dicapai hanya melalui rantaian React (kerana baris dan badan tidak mempunyai nod DOM sendiri).

`HxTableBodyContext` memiliki state pengembangan baris bersarang, dikunci oleh objek baris mentah yang `ERO.revoke`d — data baris proksi dan mentah bagi baris yang sama berkongsi satu entri. `useHxTableBody` mendedahkan `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`; konteks baris dan sel mendedahkan `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` untuk kandungan yang dirender dalam sel bagi menanyakan dan menogol barisnya — operator kembang/lipat dalam lajur indeks baris mewakilkan kepada kaedah yang sama. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` menyelesaikan konteks daripada `HxContext`.

## Tingkah Laku Tambahan

- `fixedStartColumns` mengira lajur indeks baris sebagai lajur grid 1.
- `renderAsForm` menyahdayakan hover baris.
- `pagination` meneruskan setiap `HxPaginationProps` kecuali tiga callback perubahan: `$model` (lalai kepada model jadual), `$field`, `read`, `write`, `allowedPageSizes` (lalai `[20]`), `showPageSize`, `loading`, dan kunci i18n.
- `configHxTable` juga menerima `headerCellIndent` / `bodyCellIndent` (lalai `'sm'`).
- Barrel mengeksport `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, setiap jenis dalam `table/types.ts`, dan rantaian konteks — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, serta jenis konteks dan kriteria yang ditakrifkannya. `HxTableBody`, `HxTableToolbar`, `HxTableFooter`, dan komponen dalaman lain tidak dieksport.

## Peristiwa DOM Asli

Semua peristiwa `<div>` standard diteruskan melalui `HxHtmlElementProps`.

## Konfigurasi Global

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## Lebar Lajur

Setiap lajur mengisytiharkan `width` dan jadual tidak mengisytiharkan apa-apa: jadual adalah jumlah tepat lebar lajur (48 + 90 + 140 + 160 + 80 = 518) dan tidak meregang ke bekas.

## Lebar Jadual Tetap

Lajur yang sama, tetapi jadual itu sendiri mengisytiharkan `width: 700px`. Lebar yang diisytiharkan menjadi minimum: baki 180px dibahagikan sama rata antara empat lajur data (setiap satu +45), manakala lajur indeks baris kekal dihadkan pada 48.

## Pengepala Berbilang Baris

Pengepala bercantum merentasi `rows` / `cols`; sel dalam baris pengepala kemudian mengisytiharkan `row` permulaannya. Grid mencantumkannya menjadi tajuk lajur berkumpulan.

## Baris Bersarang

Menambah sel `{nested: true}` menjadikan setiap baris data sebagai baris boleh dikembangkan. Dengan `rowIndex` dihidupkan, operator +/− berkongsi lajur indeks baris.

## Baris Kumpulan

Fungsi `columns` boleh menambah sel kumpulan di bawah baris tertentu: sel standard mengikut grid lajur, sel `fullLine` merangkul seluruh lebar.

## Penomboran

`pagination` menyambungkan penombor pengaki ke dalam jadual. Pemotongan berlaku dalam badan jadual; `renderPrepare` mengembalikan baris penuh (ditapis) dan membetulkan jumlah pada objek kriteria di tempatnya.

## Butang Pengaki Terbina Dalam

`buttons` menyertakan tindakan pengaki pratakrif — ia dirender sebagai bar butang dan bertindak terus ke atas model terikat: `addInlineRow` (menambah baris, secara pilihan daripada kilang), `removeSelectedRows` (baris gilir buang yang diisi oleh kotak semak baris), `removeRenderedRows` (halaman semasa) dan `removeAllRows`. `custom` menyisipkan kandungan tambahan di sebelahnya.

## Tatal Mendatar

Dengan lajur awal tetap, grid menatal secara mendatar manakala lajur pertama kekal disemat. Sel kumpulan baris penuh mengambil lebar scrollport dan kekal disemat ke tepi inline-start, jadi label kekal kelihatan semasa kandungan menatal di bawahnya.

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```
