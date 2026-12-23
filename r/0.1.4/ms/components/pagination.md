# Pagination

## Penggunaan Asas

Kawalan navigasi halaman dengan pemilih saiz halaman pilihan.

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Wajib.** Model reaktif; salinan ternormal dalaman memacu paparan dan perubahan ditulis semula kepadanya (atau melalui `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model untuk `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Pilihan saiz halaman yang tersedia. `pageSize` semasa digabungkan dan senarai disusun |
| `showPageSize` | `boolean` | `false` | Hanya penting dengan satu saiz: memaparkan saiz sebagai teks baca sahaja. Dengan lebih daripada satu saiz, pemilih sentiasa dipaparkan |
| `gapX` | `HxGap` | `'xs'` | Jurang mendatar antara kawalan |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Petakan bentuk model bukan standard kepada data penomboran |
| `write` | `($model, data, context) => void` | — | Penulisan semula tersuai (menggantikan penulisan model lalai) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Teks atau kunci i18n selepas nombor halaman, contohnya `/` dalam `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Teks atau kunci i18n selepas nombor saiz halaman, contohnya `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Teks atau kunci i18n sebelum jumlah kiraan item, contohnya `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Teks atau kunci i18n selepas jumlah kiraan item, contohnya `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Teks atau kunci i18n antara jumlah kiraan dan saiz halaman, contohnya `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Paparkan penunjuk berputar di atas kawalan semasa callback perubahan sedang berjalan (kedudukan `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Callback async apabila halaman berubah; perubahan dibalikkan jika ia ditolak |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Callback async apabila saiz halaman berubah; perubahan dibalikkan jika ia ditolak |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Dicetuskan sekali selepas perubahan nombor/saiz halaman digunakan dan ditulis semula; ralat dilog dan tidak pernah membalikkan perubahan |

## Nota Pemaparan

Butang halaman sebelumnya dilumpuhkan pada halaman 1; butang halaman seterusnya tidak dipaparkan pada halaman terakhir. Jumlah item dipaparkan dengan format pemisah ribuan `nf0`.

## Callback Perubahan

`onPageNumberChange` / `onPageSizeChange` menerima **snapshot ringkas** data penomboran dalaman sebagai `data`. Mengubah `totalPages` / `totalItems` pada snapshot dalam callback ialah cara yang disokong untuk mencerminkan keputusan pelayan — medan yang diubah ditulis semula ke `$model` secara automatik dan kawalan dilukis semula. Callback saiz halaman juga boleh menetapkan semula `pageNumber` (contohnya kembali ke halaman 1 selepas menukar saiz); mengubah medan yang mencetuskan perubahan itu sendiri tidak memberi kesan. Apabila promise yang dikembalikan ditolak, medan pencetus dibalikkan kepada nilai sebelumnya dalam kedua-dua model dalaman dan `$model`.

Semasa callback sedang berjalan, kawalan menyekat interaksi selanjutnya dengan overlay bersaiz penuh (termasuk klik tetikus). Prop `loading` hanya mengawal sama ada penunjuk berputar kelihatan dalam tempoh itu — penyekatan interaksi terpakai dalam semua mod. Input papan kekunci pada popup yang sudah terbuka tidak diliputi oleh overlay.

`onPageChanged` dicetuskan selepas `onPageNumberChange` / `onPageSizeChange` selesai dan snapshot (yang mungkin diubah) telah ditulis semula ke `$model`, sekali setiap interaksi berjaya. Berbeza daripada dua callback lain, penolakannya tidak membalikkan apa-apa — perubahan kekal digunakan dan ralat dilog ke konsol. Gunakannya untuk kerja susulan yang tidak sepatutnya memveto perubahan, seperti menyegarkan badan jadual yang terikat pada model penomboran yang sama (`HxTable` menyambungkan penyegaran badannya melalui callback ini).

## Pemaparan Bersyarat

- Butang sebelumnya/seterusnya dan dropdown nombor halaman hanya dipaparkan apabila `totalPages > 1`.
- Pemilih saiz halaman dipaparkan apabila senarai saiz gabungan mempunyai lebih daripada satu entri. Dengan tepat satu entri, `showPageSize` memaparkan teks saiz baca sahaja.
- Label koma jumlah hanya dipaparkan apabila elemen saiz halaman wujud.

## Model Dalaman (`HxPaginationData`)

| Medan | Jenis | Keterangan |
|-------|------|-------------|
| `pageSize` | `number` | Item bagi setiap halaman |
| `pageNumber` | `number` | Halaman semasa (berasaskan 1) |
| `totalPages` | `number` | Jumlah kiraan halaman |
| `totalItems` | `number` | Jumlah kiraan item |

> **Jangan lampirkan pendengar `ERO.on` pada medan data penomboran.** Komponen menyelaraskan state halaman dalaman dan model dalam beberapa langkah pada setiap perubahan, jadi pendengar medan akan menerima beberapa peristiwa bagi setiap interaksi dan melihat nilai perantaraan. Bertindak balas terhadap perubahan penomboran melalui `onPageNumberChange` / `onPageSizeChange` sebaliknya — ia dicetuskan sekali setiap interaksi, selepas model ditulis, dan penolakannya mencetuskan pembalikan kepada nilai sebelumnya.

## Utiliti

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

## Pemilih Saiz Halaman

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
