# Table

## Penggunaan Dasar

Tabel data dengan dukungan header multi-baris, penggabungan sel, baris bersarang, baris grup, dan kolom indeks baris opsional. Merender `<div>` dengan tata letak CSS grid.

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Sel header; harus membentuk matriks lengkap (lihat di bawah) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Sel kolom, atau fungsi yang mengembalikannya per baris data |
| `fixedStartColumns` | `number` | — | Jumlah kolom awal yang dipin (sticky) di tepi inline-start saat menggulir horizontal; `0` dianggap mati |
| `fixedEndColumns` | `number` | — | Jumlah kolom akhir yang dipin (sticky) di tepi inline-end saat menggulir horizontal; `0` dianggap mati |
| `rowIndex` | `boolean` | `false` | Tampilkan kolom indeks baris |
| `rowIndexMinWidth` | `number` | `40` | Lebar minimum dalam px kolom indeks baris |
| `rowIndexMaxWidth` | `number` | `48` | Lebar maksimum dalam px kolom indeks baris; diabaikan bila lebih kecil dari `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Tampilkan border |
| `borderRadius` | `HxBorderRadius` | `'md'` | Radius border |
| `columnGridLines` | `boolean` | `false` | Tampilkan garis grid kolom antar kolom |
| `rowGridLines` | `boolean` | `false` | Tampilkan garis grid baris antar baris data (lihat [Garis Grid](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Tampilkan latar belakang baris bergantian |
| `scrollHeight` | `number` | — | Tinggi maksimum header dan body dalam px; scrollbar vertikal muncul saat konten melebihinya, dan header tetap sticky di atas saat menggulir |
| `renderAsForm` | `boolean` | `false` | Terima objek sebagai satu baris untuk mensimulasikan rendering formulir; sering digunakan dengan `ignoreHeaders`. Objek dirender sebagai satu baris, array dirender seperti baris standar dengan hover baris dinonaktifkan, dan null/undefined diperlakukan sebagai array (baris no-data ditampilkan saat kosong) |
| `nestedRow` | `boolean` | `false` | Apakah tabel dapat berisi sel bersarang; harus disetel `true` saat fungsi `columns` mengembalikan sel yang memuat sel bersarang (array `columns` statis dideteksi otomatis) |
| `nestedRowOperatorWidth` | `number` | `32` | Lebar dalam px kolom operator perluas/lipat saat tidak berbagi kolom indeks baris |
| `nestedRowHover` | `boolean` | `false` | Apakah baris bersarang mendapat sorotan hover sendiri. Saat `true` (dengan `nestedRowIndependentHover`): hover sel bersarang menyorotnya bersama sel operator; saat `true` (tanpa independensi): sel bersarang bergabung dengan sorotan baris standar; saat `false`: hover sel bersarang menyorot sel standar sebagai gantinya |
| `nestedRowIndependentHover` | `boolean` | `true` | Apakah hover baris bersarang bekerja independen dari sel standar (kedua arah); sel grup selalu hover independen |
| `ignoreHeaders` | `boolean` | `false` | Lewati rendering header (baris grid pertama adalah baris body) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Teks atau kunci i18n untuk baris no-data |
| `pagination` | `HxTablePaginationProps<PT>` | — | Render bilah paginasi footer ([lihat di bawah](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Tombol aksi footer dan konten kustom ([lihat di bawah](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Tata letak footer: `'page-end'` menempatkan paginasi di akhir dan tombol di awal, `'page-start'` menukarnya |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Apakah antrean hapus mempertahankan baris yang dipilih di halaman lain; `false` hanya menyimpan baris halaman saat ini di antrean |
| `sortColumns` | `HxTableSortColumns` | — | Kolom yang dapat diurutkan dan arah awalnya ([lihat di bawah](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Kolom filter dan nilai awalnya ([lihat di bawah](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Mode pemicu filter fuzzy: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([lihat di bawah](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Teks atau kunci i18n untuk placeholder input fuzzy ([lihat di bawah](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index popup urut |
| `sortPopupGapToEdge` | `number` | — | Jarak minimum antara popup urut dan tepi viewport |
| `filterPopupZIndex` | `number` | — | z-index popup filter |
| `filterPopupGapToEdge` | `number` | — | Jarak minimum antara popup filter dan tepi viewport |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Handler perubahan untuk kriteria paginasi/urut/filter — hook fetch, opsional — resolve menerima perubahan, reject mengembalikannya ([lihat di bawah](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Turunkan baris yang dirender dari model dan kriteria saat ini ([lihat di bawah](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Wajib.** Model reaktif (otomatis dipropagasikan ke anak) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Wajib.** Path field model |

## HxTableHeaderCell

| Field | Tipe | Deskripsi |
|-------|------|-------------|
| `title` | `ReactNode` | Judul header |
| `width` | `string \| number` | Lebar track kolom. Angka menghasilkan `minmax(<n>px, auto)` (minimum, sehingga kolom dapat tumbuh); string yang berisi pemanggilan fungsi CSS (`minmax()`, `fit-content()`, `calc()`, …), berakhiran `fr`, atau berisi `auto` digunakan sebagai track apa adanya; string lain menjadi minimum track `minmax(<width>, auto)` |
| `indent` | `HxPadding` | Padding inline untuk sel |
| `row` | `number` | Nomor baris (berbasis 1); wajib untuk sel yang tidak berada di baris pertama |
| `col` | `number` | Nomor kolom (berbasis 1); default-nya urutan deklarasi |
| `rows` | `number` | Jumlah baris yang direntang sel; hanya wajib bila >= 2 |
| `cols` | `number` | Jumlah kolom yang direntang sel; hanya wajib bila >= 2 |

Tidak ada field `tipTitle` / `tipContent`; sertakan tooltip di node `title` bila diperlukan. `minWidth` dan `maxWidth` dideklarasikan dalam tipe tetapi **tidak diterapkan** oleh tata letak — hanya `width` yang mengontrol ukuran.

Header harus membentuk matriks. Celah diisi otomatis dengan sel bantu kosong; sel yang tumpang tindih diabaikan dengan error yang dicatat ke konsol.

## HxTableColumnCell

Setiap item `columns` (atau yang dikembalikan fungsi `columns`) mendeskripsikan satu sel body per baris data: `content` (dirender dengan model baris disisipkan), `indent` untuk padding inline, dan field penggabungan yang sama dengan sel header: `row`, `col`, `rows`, `cols`. Jumlah kolom harus cocok dengan `headerColumnCount`; sel yang digabung harus tetap di dalam matriks header.

## Baris Bersarang dan Baris Grup

Saat `columns` berupa fungsi, sel yang dikembalikan dapat menambahkan baris tambahan di bawah baris data tertentu. Ini tidak terlihat oleh array `columns` statis — sel grup biasanya hanya berlaku untuk sebagian baris, bukan semuanya.

### Sel Bersarang

Menambahkan satu elemen dengan `nested: true` (tipe `HxTableNestedCell`) di akhir array yang dikembalikan menambahkan baris bersarang yang dapat diperluas di bawah setiap baris data. Sel bersarang merentang semua kolom kecuali yang pertama (sel operator perluas/lipat):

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

- Operator perluas/lipat (+/−) berbagi kolom indeks baris saat `rowIndex` aktif; jika tidak, kolom operator selebar `nestedRowOperatorWidth` px disisipkan sebagai kolom pertama.
- Saat operator berbagi kolom indeks baris, meng-hover-nya menukar nomor baris dengan ikon operator; nomor baris ditampilkan sebaliknya.
- Baris bersarang diciutkan ke tinggi nol; membentangkannya menumbuhkan baris. Saat tabel dengan sel bersarang tidak memiliki kolom `rowIndex`, `nestedRow` harus disetel `true` (dengan `rowIndex` aktif, atau dengan array `columns` statis, terdeteksi otomatis).

### Sel Grup

Menambahkan satu array lagi di akhir sel yang dikembalikan menambahkan baris grup di bawah baris standar. Array tersebut berisi sel grup standar (`HxTableColumnCell` biasa, mengikuti grid kolom tabel, termasuk kolom indeks baris / operator) dan opsional sel grup satu baris penuh:

- **Sel grup standar** — `HxTableColumnCell` biasa; ditempatkan pada grid kolom seperti baris biasa, mendukung penggabungan `cols` / `rows` dan `content`.
- **Sel grup satu baris penuh** — dideklarasikan dengan `fullLine: true` (tipe `HxTableGroupFullLineCell`); mengambil semua kolom secara otomatis, mengabaikan `col` / `cols`, dan selalu sticky ke tepi inline-start (lebarnya disetel ke lebar tabel penuh agar tetap utuh saat menggulir horizontal).
- Saat sel grup merentang beberapa baris (`rows >= 2` atau beberapa sel satu baris penuh bertumpuk), sel yang dimulai di baris selain yang pertama harus menetapkan `row` (berbasis 1, **mulai ulang dari 1 di dalam sel grup**, terlepas dari berapa baris yang ditempati sel standar).
- Sel standar dan sel satu baris penuh dapat dicampur: sel standar membentuk baris grup pertama, setiap sel satu baris penuh kemudian mengambil satu baris penuh berikutnya.
- Sel grup ditambahkan setelah sel bersarang (saat keduanya ada), dan baris grup hanya berlaku untuk baris data yang menghasilkannya.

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

## Scroll Vertikal

Menyetel `scrollHeight` membatasi tinggi konten tabel (header dan body) dalam px; saat konten melebihinya, scrollbar vertikal muncul. Header tetap terlihat saat menggulir: sel header menempel ke atas kontainer scroll (sel setiap baris header mempertahankan offset sticky-nya sendiri, mendukung header multi-baris). Kolom juga dapat meluap secara horizontal saat total lebarnya melebihi lebar tabel; header ikut menggulir secara horizontal. Saat `rowIndex` aktif, kolom indeks baris menempel ke tepi inline-start saat menggulir horizontal (sel headernya tumpang tindih dengan sel header sticky-atas lain, yang bertumpuk di atas sel body normal). `fixedStartColumns` / `fixedEndColumns` menjaga N kolom pertama/terakhir tetap dipin di tepi inline-start / inline-end dengan cara yang sama (diukur per kolom grid, sehingga bekerja dengan header multi-baris dan sel yang digabung); batas kolom tetap terakhir digambar dengan warna border `--hx-border-color-fix` yang lebih kuat agar menonjol dari garis grid normal. Baris no-data merentang semua kolom dan juga menempel ke tepi inline-start, menjaga area hover-nya tetap utuh saat menggulir.

### Kolom Tetap

`fixedStartColumns` dan `fixedEndColumns` menghitung kolom grid, termasuk kolom indeks baris. Contoh ini memin kolom indeks baris dan ID ke awal dan Score ke akhir; gulir tabel ke samping untuk melihatnya tetap di tempat.

## Garis Grid

`columnGridLines` dan `rowGridLines` menggambar border rambut pada tepi internal grid:

- **Garis grid kolom** berjalan antar kolom; tepi luar kolom terakhir tidak memiliki garis.
- **Garis grid baris** (`rowGridLines`) berjalan antar baris data. Tidak ada garis yang digambar di tepi bawah baris data terakhir — batas itu sudah menjadi tepi bawah tabel itu sendiri, dan garis grid baris di sana akan menggandakannya.
- Sel yang tidak mencapai ujung blok template barisnya (sel yang digabung vertikal merentang lebih banyak baris grid daripada tetangganya) selalu merender border bawahnya sendiri. Ini adalah batas sel itu sendiri, bukan garis grid, sehingga tidak ada pengaturan yang mengubahnya; ia tetap terlihat bahkan di dalam baris data terakhir karena bagian bawahnya adalah bagian dalam rentang vertikal, bukan tepi bawah tabel.

## Paginasi, Urut, dan Filter

Paginasi, urut, dan filter membentuk satu **pipeline kriteria**: prop mendeklarasikannya dan dua fungsi menggerakkannya.

- `pagination` / `sortColumns` / `filterColumns` — mendeklarasikan bilah footer, kolom yang dapat diurutkan, dan kolom filter, beserta kriteria awalnya (nilai paginasi dibaca dari model paginasi, arah urut dari `defaultMethod` setiap kolom, nilai filter dari `defaultValue` setiap kolom).
- `fuzzyFilter` — mode pemicu filter fuzzy: `'none'` tidak merender input fuzzy; `'enter'` men-commit hanya pada Enter; `'enter+blur'` juga men-commit saat blur bila teks berubah (sehingga teks yang terlihat selalu cocok dengan kriteria yang diterapkan setelah meninggalkan field); `'change'` men-commit dengan debounce saat mengetik (ramah sisi klien, boros sisi server). Penekanan Enter aman-Ime (Enter yang mengonfirmasi komposisi tidak men-commit) dan di-debounce, sehingga penekanan cepat diciutkan menjadi satu perubahan. Debounce `'change'` dan Enter berjalan pada 200 ms; commit blur `'enter+blur'` dipicu segera, dan hanya saat teks berbeda dari nilai commit terakhir.
- `fuzzyPlaceholderKey` — teks atau kunci i18n yang ditampilkan di input fuzzy; juga dapat diatur melalui `configHxTable`. Default (`~HxCommon.TableFuzzyPlaceholder`) berakhiran "enter to search" — saat mode `fuzzyFilter` tidak men-commit pada Enter (`'change'`), sesuaikan kata-katanya melalui `configHxTable` atau prop ini; menjaga satu kata-kata global lebih disukai daripada override per tabel.
- `onCriteriaChanged` — handler perubahan, dipicu untuk setiap perubahan kriteria. Opsional: bilah paginasi dirender dari deklarasi `pagination` dan toolbar dari deklarasi `sortColumns` / `filterColumns` / `fuzzyFilter`, terlepas dari handler ini. Tanpanya tidak ada yang diambil — perubahan kriteria tetap lokal (pemotongan sisi klien dan `renderPrepare`); berikan untuk tabel sisi server.
- `renderPrepare` — menurunkan baris yang dirender dari model dan kriteria saat ini.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` menyemai pipeline pada render pertama; mengubahnya pada render berikutnya didukung. Tabel merekonsiliasi kriteria yang diterapkan: entri yang definisinya tetap dipertahankan, entri yang definisinya hilang (atau tipe filternya berubah) dipangkas, fuzzy/paginasi dihapus saat deklarasinya hilang, dan paginasi disemai saat muncul. Saat kriteria yang diterapkan benar-benar berubah, perubahan kriteria `'props-change'` dipicu melalui `onCriteriaChanged` dan toolbar serta body di-render ulang. Tetap pertahankan deklarasi statis bila memungkinkan — setiap perubahan berbiaya fetch data saat handler diberikan, dan objek yang dibuat ulang secara inline memicu rekonsiliasi (murah) pada setiap render ulang host.

### Pipeline Kriteria

Setiap perubahan (ukuran halaman, nomor halaman, urut, filter, fuzzy, atau perubahan prop deklarasi) menghasilkan snapshot kriteria `HxTableDataCriteria` — bagian yang berubah plus semua yang terakumulasi sejauh ini:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

Snapshot diteruskan ke `onCriteriaChanged($model, data, context)`:

- **Snapshot bersifat mutable** — penyesuaian yang dibuat di handler (misalnya menghitung ulang `totalPages` setelah fetch) dipertahankan di kriteria yang diterapkan.
- **Resolve** untuk menerima: kriteria diperbarui dan body tabel di-render ulang dengannya.
- **Reject** untuk membatalkan: interaksi dikembalikan dan kriteria sebelumnya tetap.

Saat rendering, body menjalankan `renderPrepare($model, data, context)` dengan kriteria saat ini lalu memotong baris yang dikembalikan berdasarkan nilai model paginasi — nomor halaman di luar rentang kembali ke halaman terakhir (25 item, halaman 5, ukuran 10 → 5 item terakhir).

Mengubah halaman — melalui nomor halaman atau ukuran halaman — juga mengembalikan posisi scroll konten ke atas dan ke inline-start. Perubahan filter, urut, dan fuzzy mempertahankan posisi saat ini: himpunan hasilnya biasanya berubah di tempat, dan browser hanya menjepit posisi saat konten baru tidak lagi merentang sejauh itu.

### onCriteriaChanged

Handler perubahan, dipicu untuk **setiap** perubahan kriteria — ukuran halaman, nomor halaman, urut, filter, fuzzy, dan perubahan prop deklarasi (`type: 'props-change'`). Resolve menerima perubahan; reject membatalkan dan mengembalikannya (fetch yang gagal mempertahankan halaman sebelumnya). Snapshot bersifat mutable, dan setelah render body berikutnya tabel membandingkan paginasi kriteria dengan model paginasi dan secara senyap menulis kembali perbedaannya — sehingga koreksi yang Anda buat pada `data.pagination` (total, nomor halaman yang dikoreksi) berakhir di bilah footer tanpa pekerjaan tambahan.

Cara menulisnya bergantung pada di mana datanya berada:

- **Sisi server** (model menyimpan satu halaman): ambil baris baru ke model, lalu perbaiki total pada snapshot — dan nomor halaman saat halaman yang diminta melebihinya.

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

- **Sisi klien** (model menyimpan semuanya): biasanya cukup resolve — perubahan urut, filter, fuzzy, dan nomor halaman tidak pernah mengubah himpunan data, dan perubahan ukuran halaman diperbaiki otomatis selama `totalItems` masih sama dengan panjang himpunan data keseluruhan (lihat peringatan di bawah `renderPrepare`). Pekerjaan sebenarnya ada di `renderPrepare` (di bawah).
- **Hibrida** (baris diambil dari server, fuzzy/filter/urut diterapkan ke halaman saat ini secara lokal): resolve dan biarkan `renderPrepare` melakukan pekerjaan lokal.

Catatan: karena model hanya menyimpan satu halaman, pemotongan sisi server menjepit `pageNumber` ke `1`, sehingga kolom indeks baris mulai ulang di `1` pada setiap halaman — hanya mode sisi klien yang melanjutkannya lintas halaman. Handler yang tidak pernah memperbaiki total membiarkan bilah paginasi pada nilai sebelumnya.

### Konkurensi

Hanya satu permintaan perubahan kriteria yang berjalan pada satu waktu. Snapshot kriteria dibaca dari kriteria yang diterapkan saat perubahan dimulai dan ditulis kembali setelah `onCriteriaChanged` resolve, dan respons jarak jauh dapat kembali dalam urutan berbeda dari saat dikirim. Perubahan kedua yang tiba saat yang pertama masih berjalan karena itu **ditolak segera**: callback-nya menerima `false` dengan error, kriteria yang diterapkan tidak disentuh dan body tidak di-render ulang.

Menolak alih-alih mengantrekan: antrean tetap akan berakhir dengan "permintaan pertama berhasil, yang kedua gagal", dan tidak ada state final yang dapat dipertahankan untuk mundur — target permintaan kedua tidak pernah diterapkan, sementara kontrol yang memulainya sudah menampilkannya.

Apa yang dilakukan setiap sumber saat ditolak:

- **Paginasi** — `HxPagination` mengembalikan nomor halaman / ukuran halaman ke nilai sebelum interaksi, sehingga nilai yang ditampilkan selalu cocok dengan kriteria yang diterapkan. Saat perubahannya sendiri berjalan, ia juga menutupi bilah dengan overlay loading (`pointer-events: auto`) dan menetapkan `data-hx-temporary-paralysis` pada select nomor halaman dan ukuran halaman, sehingga perubahan kedua tidak dapat dimulai dari UI.
- **Urut / filter** — popup tetap terbuka dan tidak ada yang diterapkan; state pengeditan lokal tetap ada, sehingga pengguna dapat mengonfirmasi lagi nanti. Menghapus urut/filter berperilaku sama.
- **Fuzzy** — lihat [divergensi fuzzy](#the-fuzzy-divergence).

Perubahan prop deklarasi (`type: 'props-change'`) sengaja tidak diblokir penjaga ini: itu adalah perubahan besar, dan memblokirnya akan meninggalkan tabel pada kriteria basi. Ini dapat tumpang tindih dengan permintaan pengguna yang dimulai di jendela yang sama; itu diterima.

### Overlay penolakan

Setiap perubahan yang ditolak menampilkan overlay `HxTableCriteriaChangeRequestRejected`, yang diekspor dari `@hxbl/components`. Menampilkan overlay yang id-nya tidak memiliki templat adalah no-op senyap, jadi ini tidak berbiaya sampai aplikasi memilih ikut:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Satu overlay ditampilkan per operasi yang ditolak — satu klik pada tombol konfirmasi popup, atau satu commit fuzzy yang di-debounce per jendela 200 ms.
- `$model` overlay membawa `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), sehingga templat dapat memvariasikan pesannya per sumber.
- Tetapkan jeda tutup: tanpanya, operasi yang ditolak menumpuk toast yang harus ditutup pengguna secara manual.

### Divergensi fuzzy

Fuzzy adalah satu-satunya sumber yang niatnya tidak dapat dikembalikan, karena niatnya hidup di field input dan milik ketikan pengguna. Field menyimpan dua nilai: teks, dan `lastCommittedValue`, teks yang commit-nya dicoba. Commit memajukan `lastCommittedValue` **sebelum** memanggil `fuzzyChange`, sehingga ia maju bahkan saat perubahan tidak diterapkan.

Itu menyisakan dua cara untuk mencapai state layar yang sama — field menampilkan teks X sementara kriteria fuzzy yang diterapkan masih memegang nilai lama:

- **Ditolak penjaga** — permintaan tidak pernah mencapai `onCriteriaChanged`.
- **Terkirim dan gagal** — permintaan terkirim dan gagal; body menyimpan data untuk teks fuzzy sebelumnya.

Keduanya mengoreksi diri pada commit fuzzy sukses berikutnya: mengedit teks (mode `'change'` men-commit pada debounce berikutnya) atau menekan Enter lagi. Perhatikan bahwa `'enter+blur'` **tidak** mencoba ulang saat blur setelah commit ditolak atau gagal: handler blur melewatinya saat teks sama dengan `lastCommittedValue`, yang sudah maju. Mengedit teks atau menekan Enter diperlukan.

Divergensi ini independen dari konkurensi — permintaan fuzzy gagal apa pun meninggalkan state yang sama — jadi ini properti pemicu fuzzy, bukan penjaga yang sedang berjalan.

### renderPrepare

Menurunkan baris yang dirender body dengan menerapkan filter, urut, dan paginasi. Ini berjalan pada **setiap render body** dan menerima objek kriteria **hidup** — bukan salinan — yang membuat kontrak paginasi di bawah berfungsi. Kata dan kriteria fuzzy tiba **terurai** — array `and` / `or` berisi term, bukan teks yang diketik — sehingga `renderPrepare` mengimplementasikan semantik pencocokannya sendiri (popup filter menyerialisasi ulang menjadi teks hanya untuk tampilan). Tabel tambahan memotong baris yang dikembalikan berdasarkan nilai model paginasi; nomor halaman di luar rentang kembali ke halaman terakhir (25 item, halaman 5, ukuran 10 → 5 item terakhir).

- **Sisi server**: biasanya tidak disetel — model sudah menyimpan baris yang ditampilkan; setel hanya untuk pemrosesan tambahan per render atas baris yang diambil.
- **Sisi klien**: terapkan filter dan urut atas seluruh himpunan data di memori, kembalikan baris yang cocok, dan perbaiki paginasi terfilter (kontrak di bawah).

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

- **Hibrida**: fuzzy/filter/urut diterapkan ke halaman saat ini saja; kembalikan baris yang diproses dan biarkan `criteria.pagination` tidak disentuh.

Kontrak perbaikan paginasi: tulis total terfilter dan nomor halaman yang valid dalam rentang dengan **memutasi `criteria.pagination` di tempat** — jangan pernah mengganti objeknya. Setelah `renderPrepare` kembali, tabel membandingkan paginasi kriteria dengan model paginasi dan secara senyap menulis kembali perbedaannya, lalu me-render ulang bilah footer — `pageSize` kriteria diselaraskan dengan nilai saat ini model paginasi terlebih dahulu, sehingga penulisan kembali tidak pernah mengubahnya; setelah filter mengganti himpunan baris, bilah menampilkan halaman dan total yang dikoreksi tanpa pekerjaan tambahan. Jaga perbaikan tetap idempoten (`renderPrepare` berjalan pada setiap render): jepit, jangan reset — `pageNumber = 1` tanpa syarat akan menelan navigasi halaman. Dan setelah total terfilter hidup di model paginasi, perbaikan otomatis ukuran halaman tidak lagi cocok (`totalItems` tidak lagi sama dengan panjang himpunan data keseluruhan) — penjepitan di atas sudah mencakup jalur itu.

### Deklarasi Urut dan Filter

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` mengidentifikasi kolom dalam kriteria urut; `defaultMethod` menyemai arah awal.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` memilih editor popup dan bentuk nilainya: `words` — teks bebas di mana spasi memisahkan alternatif dan koma menggabungkannya dengan and, default di-trim dan dijadikan huruf kecil dengan kosong berarti tanpa nilai; `select` / `m-select` — pilih dari `options` (`options` yang hilang menurunkan kolom ke `words`), nilai opsi tunggal atau ganda; `range` — dua nilai yang mendefinisikan interval (`between` = di dalam, `not-between` = di luar); batas di-trim dengan kosong berarti tanpa nilai, dan baris range dengan kedua batas kosong dibuang saat popup filter mengonfirmasi. `defaultMethod` default-nya `match` (`between` untuk `range`); `defaultValue` menyemai kriteria awal.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, default `'none'` — mode pemicu filter fuzzy (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, lihat baris prop di atas untuk semantiknya). Ini juga dapat diatur global melalui `configHxTable`. Apa pun modenya, teks yang di-commit diurai dengan sintaks words (spasi = alternatif, koma = and) menjadi `HxTableFuzzyCriteria` dan menggerakkan pipeline kriteria seperti interaksi lainnya.

### Bilah alat

Toolbar dirender di atas konten saat setidaknya salah satu dari `sortColumns` / `filterColumns` (array tidak kosong) atau `fuzzyFilter !== 'none'` dideklarasikan; jika tidak, tidak ada toolbar yang dirender sama sekali. Ini memiliki dua baris:

- **Baris kriteria** — input fuzzy (saat aktif), tombol urut, dan tombol filter.
- **Baris kriteria yang diterapkan** — dirender saat kriteria urut atau filter aktif: badge per kolom urut yang diterapkan (dengan ikon asc/desc) dan per filter yang diterapkan (label metode + nilai), plus tombol hapus kriteria. Menghapus menghilangkan kriteria urut dan filter tetapi mempertahankan teks fuzzy; tipe kriteria yang dipancarkan bergantung pada apa yang ada (`'clear-sort-and-filter'`, `'sort-change'`, atau `'filter-change'`).

Popup urut mengedit daftar kolom berurutan: toggle asc/desc per kolom, pindah atas/bawah dan hapus per baris, select tambah kolom, serta tombol konfirmasi / batal / hapus. Konfirmasi menerapkan `'sort-change'` dan menutup popup hanya saat handler resolve — `onCriteriaChanged` yang ditolak membiarkan popup terbuka dengan edit yang ditahan. Popup filter mencerminkannya: select tambah kolom, dropdown metode yang dibatasi oleh tipe kolom (`match` / `not-match` versus `between` / `not-between`), editor nilai per tipe (input teks, `HxSelect` / `HxMSelect`, atau dua input batas range), baris range yang semuanya kosong dibuang saat konfirmasi, dan konfirmasi / batal / hapus dengan perilaku tutup-saat-resolve yang sama.

### Kunci i18n Toolbar dan Popup

| Prop | Default | Tujuan |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Select tambah kolom popup urut, tidak ada kolom tersisa |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Label tambah kolom popup urut |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Select popup urut, opsi kosong |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | kunci `Apply` / `Discard` / `Clear` | Tombol footer popup urut |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Label metode words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Label metode range |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Select tambah kolom popup filter, tidak ada kolom tersisa |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Placeholder input nilai words |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Label tambah kolom popup filter |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Select popup filter, opsi kosong |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | kunci `Apply` / `Discard` / `Clear` | Tombol footer popup filter |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Tombol hapus baris kriteria yang diterapkan |

### Bilah Footer

`footerLayout` menempatkan bilah paginasi dan tombol aksi di sisi berlawanan footer: `'page-end'` (default) menempatkan paginasi di akhir dan tombol di awal, `'page-start'` menukarnya. Footer dirender hanya setelah tata letak tabel diinisialisasi, bersama header dan body; saat tidak ada paginasi maupun tombol footer, footer disembunyikan.

Prop paginasi diteruskan ke `HxPagination` ([lihat HxPagination](/components/pagination)), kecuali `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — tidak diterima di sini dan dirutekan melalui `onCriteriaChanged` sebagai gantinya. `keepPageNumberWhenSizeChange` (default `true`) mengontrol penyesuaian nomor halaman otomatis pada perubahan ukuran halaman sisi klien — `true` mempertahankan halaman saat ini (dijepit ke halaman terakhir saat keluar rentang), `false` selalu kembali ke halaman 1; penyesuaian berlaku selama `totalItems` masih sama dengan panjang himpunan data keseluruhan (lihat peringatan di bawah `renderPrepare`). Dalam mode sisi klien kolom indeks baris berlanjut lintas halaman; dalam mode sisi server ia mulai ulang di `1` per halaman. Dalam mode sisi klien, `totalPages` / `totalItems` harus ada di model paginasi sebelum rendering.

`buttons` memilih aksi bawaan; masing-masing dirender hanya saat aktif (dan dua atau lebih dikelompokkan dalam button bar):

| Field | Tipe | Deskripsi |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Menambahkan satu baris ke model — objek kosong, atau objek yang dikembalikan pabrik — dan merendernya di tempat |
| `removeSelectedRows` | `boolean` | Menghapus baris di antrean hapus |
| `removeRenderedRows` | `boolean` | Menghapus baris yang saat ini dirender (halaman saat ini) |
| `removeAllRows` | `boolean` | Mengosongkan model |
| `custom` | `ReactNode` | Konten tambahan yang dirender di samping tombol bawaan |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | Kunci i18n atau node untuk label setiap tombol; default global ada di `HxTableDefaults` dan `configHxTable` |

Baris yang dipilih untuk dihapus hidup di antrean hapus tingkat tabel yang diekspos melalui `HxTableContext`: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)`, dan `askRenderedRows(callback)`. `HxTableBodyRowContext` mengekspos `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()`, dan `remove()` untuk konten yang dirender di dalam baris. Antrean dipangkas ke himpunan data saat ini setiap kali ditanyakan; `acrossPagesRemoveQueue` tambahan memutuskan apakah baris yang dipilih di halaman lain tetap di dalamnya atau hanya baris halaman saat ini.

Kontrol seleksi baris dan header disediakan sebagai komponen yang telah ditetapkan, dimaksudkan untuk digunakan langsung di `columns` / `headers`:

- `HxTableRowSelectToRemoveQueue` — checkbox untuk sel baris yang mengubah keanggotaan antrean hapus baris tersebut; `HxTableRowSelectToCategory({name})` melakukan hal yang sama untuk kategori bernama.
- `HxTableHeaderSelectToRemoveQueue` — checkbox pilih-semua untuk header kolom seleksi, mencakup baris halaman saat ini; ia menurunkan ulang state-nya saat baris dipilih, ditambahkan, dihapus, atau halaman berubah. `HxTableHeaderSelectToCategory({name})` mencerminkannya untuk kategori.

Seleksi dapat digerakkan dari dua perspektif, dan masing-masing mendengarkan event perspektif lainnya:

- **Perspektif baris** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` mengubah baris konkret, biasanya satu baris. Kontrol yang bertindak dengan cara ini (checkbox baris) mendengarkan event rendered, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Perspektif baris rendered** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` mengubah setiap baris yang saat ini dirender. Kontrol yang bertindak dengan cara ini (checkbox pilih-semua header) mendengarkan event baris, `onSelectToRemoveQueue` / `onSelectToCategory`.

Perubahan karena itu tidak pernah kembali ke sisi yang memulainya: seleksi massal tidak memancarkan event baris, dan seleksi satu baris tidak memancarkan event rendered.

Kategori bernama diekspos melalui `HxTableContext` sebagai `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)`, dan `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` mengekspos kumpulan yang sama berlingkup ke baris saat ini.

## Hover Baris

Meng-hover sel body mana pun menyorot seluruh baris data tempatnya berada (baris mempertahankan latar belakang hover-nya bahkan melintasi sel yang digabung vertikal). Baris di bawah pointer juga tetap disorot saat berpindah antar selnya sendiri.

Saat sel bersarang atau grup ada, baris terbagi menjadi tiga zona hover, masing-masing dapat disorot sendiri:

- **Sel standar** (termasuk sel indeks baris / operator) selalu menyorot bersama sebagai satu baris.
- **Sel grup** selalu hover secara independen: meng-hover sel grup hanya menyorot sel grup baris itu, tidak pernah sel standar di atas atau sel bersarang di bawah.
- **Sel bersarang**: dikontrol oleh dua prop hover.

  | `nestedRowIndependentHover` | `nestedRowHover` | Hover baris standar | Hover sel bersarang |
  |---|---|---|---|
  | `true` (default) | `true` | Sel standar saja | Sel bersarang + sel operator |
  | `true` (default) | `false` | Sel standar saja | Sel standar (sama dengan hover baris standar) |
  | `false` | `true` | Sel standar + sel bersarang | Sel standar + sel bersarang (satu zona utuh) |
  | `false` | `false` | Sel standar saja | Sel standar (sama dengan hover baris standar) |

## Context Tabel

Tabel berpartisipasi dalam rantai context hierarki (lihat [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider`, dan `HxTableBodyRowProvider` / `HxTableBodyCellProvider` per baris / per sel mendaftarkan `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext`, dan `HxTableBodyCellContext`. Root tabel, penanda awal body, dan setiap sel body mengikat elemen DOM-nya, sehingga pencarian sisi DOM dari dalam sel resolves ke context sel dan tabel; level baris dan body hanya dapat dijangkau melalui rantai React (baik baris maupun body tidak memiliki node DOM sendiri).

`HxTableBodyContext` memiliki state perluasan baris bersarang, berkunci objek baris mentah yang di-`ERO.revoke` — data baris berproksi dan mentah dari baris yang sama berbagi satu entri. `useHxTableBody` mengekspos `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`; context baris dan sel mengekspos `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` untuk konten yang dirender di dalam sel guna menanyakan dan mengubah barisnya — operator perluas/lipat di kolom indeks baris mendelegasikan ke metode yang sama. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` me-resolve context dari `HxContext`.

## Perilaku Tambahan

- `fixedStartColumns` menghitung kolom indeks baris sebagai kolom grid 1.
- `renderAsForm` menonaktifkan hover baris.
- `pagination` meneruskan setiap `HxPaginationProps` kecuali tiga callback perubahan: `$model` (default-nya model tabel), `$field`, `read`, `write`, `allowedPageSizes` (default `[20]`), `showPageSize`, `loading`, dan kunci i18n.
- `configHxTable` juga menerima `headerCellIndent` / `bodyCellIndent` (default `'sm'`).
- Barrel mengekspor `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, setiap tipe di `table/types.ts`, dan rantai context — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, plus tipe context dan kriteria yang didefinisikannya. `HxTableBody`, `HxTableToolbar`, `HxTableFooter`, dan komponen internal lainnya tidak diekspor.

## Event DOM Native

Semua event `<div>` standar diteruskan melalui `HxHtmlElementProps`.

## Konfigurasi Global

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## Lebar Kolom

Setiap kolom mendeklarasikan `width` dan tabel tidak mendeklarasikan apa pun: lebar tabel persis merupakan jumlah lebar kolom (48 + 90 + 140 + 160 + 80 = 518) dan tidak melebar mengikuti kontainer.

## Lebar Tabel Tetap

Kolom yang sama, tetapi tabelnya sendiri mendeklarasikan `width: 700px`. Lebar yang dideklarasikan menjadi nilai minimum: 180px sisanya dibagi rata ke empat kolom data (masing-masing +45), sementara kolom indeks baris tetap dibatasi pada 48.

## Header Multi-Baris

Header bergabung melintasi `rows` / `cols`; sel di baris header berikutnya mendeklarasikan `row` awalnya. Grid menggabungkannya menjadi judul kolom berkelompok.

## Baris Bersarang

Menambahkan sel `{nested: true}` mengubah setiap baris data menjadi baris yang dapat diperluas. Dengan `rowIndex` aktif, operator +/− berbagi kolom indeks baris.

## Baris Grup

Fungsi `columns` dapat menambahkan sel grup di bawah baris tertentu: sel standar mengikuti grid kolom, sel `fullLine` mengambil seluruh lebar.

## Paginasi

`pagination` menyambungkan pager footer ke tabel. Pemotongan terjadi di body tabel; `renderPrepare` mengembalikan baris (terfilter) lengkap dan menetapkan total pada objek kriteria di tempat.

## Tombol Footer Bawaan

`buttons` memilih aksi footer yang telah ditetapkan — dirender sebagai button bar dan bekerja langsung pada model yang terikat: `addInlineRow` (menambahkan baris, opsional dari pabrik), `removeSelectedRows` (antrean hapus yang diisi checkbox baris), `removeRenderedRows` (halaman saat ini), dan `removeAllRows`. `custom` menyisipkan konten tambahan di sebelahnya.

## Scroll Horizontal

Dengan kolom awal yang dipin, grid menggulir secara horizontal sementara kolom pertama tetap dipin. Sel grup satu baris penuh mengambil lebar scrollport dan tetap dipin ke tepi inline-start, sehingga labelnya tetap terlihat saat konten menggulir di bawahnya.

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
