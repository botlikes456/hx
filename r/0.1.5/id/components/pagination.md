# Pagination

## Penggunaan Dasar

Kontrol navigasi halaman dengan pemilih ukuran halaman opsional.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Wajib.** Model reaktif; salinan ternormalisasi internal menggerakkan rendering dan perubahan ditulis kembali padanya (atau melalui `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model untuk `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Opsi ukuran halaman yang tersedia. `pageSize` saat ini digabungkan dan daftarnya diurutkan |
| `showPageSize` | `boolean` | `false` | Hanya berlaku dengan satu ukuran: merender ukuran sebagai teks read-only. Dengan lebih dari satu ukuran, pemilih selalu dirender |
| `gapX` | `HxGap` | `'xs'` | Jarak horizontal antar kontrol |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Petakan bentuk model non-standar ke data paginasi |
| `write` | `($model, data, context) => void` | — | Penulisan kembali kustom (menggantikan penulisan model default) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Teks atau kunci i18n setelah nomor halaman, misalnya `/` pada `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Teks atau kunci i18n setelah angka ukuran halaman, misalnya `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Teks atau kunci i18n sebelum jumlah item total, misalnya `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Teks atau kunci i18n setelah jumlah item total, misalnya `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Teks atau kunci i18n antara jumlah total dan ukuran halaman, misalnya `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Tampilkan indikator berputar di atas kontrol saat callback perubahan sedang berjalan (posisi `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Callback async saat halaman berubah; perubahan dikembalikan bila reject |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Callback async saat ukuran halaman berubah; perubahan dikembalikan bila reject |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Dipicu sekali setelah perubahan nomor/ukuran halaman diterapkan dan ditulis kembali; error dicatat dan tidak pernah mengembalikan perubahan |

## Catatan Rendering

Tombol halaman sebelumnya dinonaktifkan pada halaman 1; tombol halaman berikutnya tidak dirender pada halaman terakhir. Jumlah item total dirender dengan format pemisah ribuan `nf0`.

## Callback Perubahan

`onPageNumberChange` / `onPageSizeChange` menerima **snapshot biasa** data paginasi internal sebagai `data`. Memutasi `totalPages` / `totalItems` pada snapshot di dalam callback adalah cara yang didukung untuk mencerminkan hasil server — field yang berubah ditulis kembali ke `$model` secara otomatis dan kontrol di-render ulang. Callback ukuran halaman juga dapat mereset `pageNumber` (misalnya kembali ke halaman 1 setelah mengubah ukuran); memutasi field yang memicu perubahan itu sendiri tidak berpengaruh. Saat promise yang dikembalikan reject, field pemicu dikembalikan ke nilai sebelumnya di model internal maupun `$model`.

Selama callback berjalan, kontrol memblokir interaksi lebih lanjut dengan overlay berukuran penuh (termasuk klik mouse). Prop `loading` hanya mengontrol apakah indikator berputar terlihat selama jendela itu — pemblokiran interaksi berlaku di semua mode. Input keyboard pada popup yang sudah terbuka tidak tercakup oleh overlay.

`onPageChanged` dipicu setelah `onPageNumberChange` / `onPageSizeChange` selesai dan snapshot (yang mungkin dimutasi) telah ditulis kembali ke `$model`, sekali per interaksi yang berhasil. Berbeda dengan dua callback lainnya, rejection-nya tidak mengembalikan apa pun — perubahan tetap diterapkan dan error dicatat ke konsol. Gunakan untuk pekerjaan lanjutan yang tidak boleh memveto perubahan, seperti menyegarkan body tabel yang terikat ke model paginasi yang sama (`HxTable` menyambungkan penyegaran body-nya melalui callback ini).

## Rendering Bersyarat

- Tombol sebelumnya/berikutnya dan dropdown nomor halaman hanya dirender saat `totalPages > 1`.
- Pemilih ukuran halaman dirender saat daftar ukuran gabungan memiliki lebih dari satu entri. Dengan tepat satu entri, `showPageSize` menampilkan teks ukuran read-only sebagai gantinya.
- Label koma total dirender hanya saat elemen ukuran halaman ada.

## Model Internal (`HxPaginationData`)

| Field | Tipe | Deskripsi |
|-------|------|-------------|
| `pageSize` | `number` | Item per halaman |
| `pageNumber` | `number` | Halaman saat ini (berbasis 1) |
| `totalPages` | `number` | Jumlah halaman total |
| `totalItems` | `number` | Jumlah item total |

> **Jangan melampirkan listener `ERO.on` ke field data paginasi.** Komponen menyinkronkan state halaman internal dan model dalam beberapa langkah pada setiap perubahan, sehingga listener field akan menerima beberapa event per interaksi dan mengamati nilai perantara. Bereaksilah terhadap perubahan paginasi melalui `onPageNumberChange` / `onPageSizeChange` — keduanya dipicu sekali per interaksi, setelah model ditulis, dan rejection-nya memicu pengembalian ke nilai sebelumnya.

## Utilitas

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Konfigurasi Global

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## Pemilih Ukuran Halaman

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```
