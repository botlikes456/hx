# Upload

## Penggunaan Dasar

Upload file dengan beberapa varian tampilan, pelacakan progres, dan pratinjau gambar.

Dalam arah RTL, pratinjau layar penuh galeri dicerminkan: transisi backdrop-ke-thumbnail dan pemusatan bilah aksi bawah mengikuti tepi inline-start thumbnail pemicu.

`HxWithCheckUpload` menambahkan validasi (lihat [WithCheck](/components/with-check)).

## Kontrak Upload

`upload` menerima objek `File` browser dan harus resolve menjadi satu `HxUploadingFile` per file. Ia tidak mengupload apa pun sendiri; komponen memanggil setiap callback `upload` yang dikembalikan.

```tsx
// Button-style, single file
<HxUpload
  $model={form} $field="resume"
  maxFileCount={1}
  accept={['.pdf', '.docx']}
  maxFileSize={10 * 1024 * 1024}
  upload={async files => files.map(raw => ({
    details: {name: raw.name, size: raw.size},
    percentageSupport: true,
    upload: async onProgress => api.upload(raw, onProgress)
  }))}
  download={async (file) => downloadFile(file)}
/>

// Drag-and-drop zone
<HxUpload
  $model={form} $field="docs"
  variant="dnd"
  upload={uploadFn}
  download={downloadFn}
  dndUploadKey="Drop files here"
  dndDescKey="Max 10MB per file"
/>

// Image gallery with preview
<HxUpload
  $model={form} $field="photos"
  variant="gallery"
  accept="image/*"
  maxFileCount={5}
  upload={uploadFn}
  download={downloadFn}
  preview={async (file) => fetchFullImage(file)}
  thumbnail={async (file) => fetchThumbnail(file)}
/>

// Camera capture on mobile
<HxUpload
  $model={form} $field="idPhoto"
  maxFileCount={1}
  capture="environment"
  accept="image/*"
  upload={uploadFn}
  download={downloadFn}
/>
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `color` | `HxColor` | `'primary'` | Warna tema untuk tombol dan sorotan |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Varian tampilan (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Maks file. `1` = mode file tunggal; `<= 0` menjadi `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Ukuran file maksimum dalam byte, diperiksa per file; `<= 0` menjadi `Infinity` |
| `accept` | `string \| string[]` | — | Tipe MIME (`'image/*'`) atau ekstensi (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Mode capture kamera di perangkat seluler |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Pembaca model kustom |
| `write` | `($model, $field, data, context) => void` | — | Penulis model kustom |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **wajib** | Membangun handler upload per file. Promise yang dikembalikan tidak boleh reject |
| `download` | `(file, $model, context) => Promise<void>` | **wajib** | Melakukan pengunduhan itu sendiri |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Byte gambar penuh (mode galeri) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Byte thumbnail (mode galeri); cadangannya `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Label pemicu untuk varian tombol |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Label pemicu untuk mode galeri |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Label pemicu untuk mode DnD |
| `dndDescKey` | `ReactNode` | — | Teks deskripsi untuk mode DnD |

`upload` dan `download` keduanya wajib.

## Tipe File

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` adalah yang dibaca pemeriksaan `maxFileSize`. Jika implementasi `upload` menghilangkannya, file tersebut dianggap tidak terukur dan diupload terlepas dari `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` resolve dengan detail yang diupload, atau dengan string tidak kosong untuk menampilkan error kustom per file. String `'over-max-size'`, `'not-acceptable'`, dan `'error'` dicadangkan: ketiganya dipetakan ke pesan i18n bawaan alih-alih ditampilkan secara literal. Promise yang **reject** ditangkap dan ditampilkan sebagai pesan generik `'error'`; jangan reject untuk melaporkan error domain.
- `percentageSupport` harus `true` agar callback progres (dan bilah progres) aktif. Jika tidak, callback adalah no-op dan tidak ada bilah yang dirender.
- `abort` di-abort saat pengguna menghapus file yang sedang berjalan, dan saat upload file tunggal digantikan oleh pilihan baru.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Mengganti detail file setelah upload

Fungsi `upload` per file memiliki `HxUploadingFile` miliknya, sehingga dapat menulis ulang `file.details` selama permintaan berjalan. Apa pun yang ditunjuk `file.details` saat upload berhasil adalah yang ditulis ke model:

```tsx
upload={async files => files.map(raw => {
  const uploading: HxUploadingFile = {
    details: {name: raw.name, size: raw.size},
    upload: async () => {
      const saved = await api.save(raw);
      // replace the local details with what the server returned
      uploading.details = {name: saved.name, size: saved.size, mimeType: saved.mimeType};
      return saved;
    }
  };
  return uploading;
})}
```

Memutasi objek `details` yang ada di tempat juga berfungsi; menetapkan objek baru menjaga detail pra-upload tetap utuh bagi kode yang memegang referensinya.

## Validasi Ukuran File

`maxFileSize` ditegakkan per file, setelah pemilihan:

- Setiap file yang dipilih masuk daftar, termasuk yang terlalu besar. File yang terlalu besar tidak disaring keluar.
- File yang terlalu besar tidak pernah mulai diupload. File dirender dengan pesan `fileOverMaxSizeKey` alih-alih bilah progres, di samping tombol coba ulang dan hapus; tombol coba ulang menjalankan pemeriksaan yang sama.
- Pemeriksaan yang sama berjalan untuk upload awal dan untuk coba ulang.
- Dalam mode file tunggal, file sebelumnya dihapus segera setelah file baru dipilih (upload yang berjalan di-abort), sehingga memilih pengganti yang terlalu besar menyisakan model kosong dengan satu item bererror di daftar.
- Jika pilihan melebihi `maxFileCount`, **seluruh pilihan ditolak** (tidak ada yang ditambahkan) dengan `filesOverMaxCountKey`; file yang ada tetap.
- Jika promise prop `upload` itu sendiri reject (kegagalan baca), seluruh pilihan dihapus dan error global `fileReadErrorKey` dimunculkan.

## Varian

| Varian | Pemicu |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Tombol — membuka pemilih file native |
| `dnd` | Zona drag-and-drop dengan cadangan pemilih file |
| `gallery` | Grid thumbnail gambar dengan portal pratinjau layar penuh (zoom, unduh, tutup dengan backdrop beranimasi) |

Mode galeri memerlukan `accept` gambar; tanpanya, `useAcceptCheck` mencatat peringatan/tabel konsol. Format gambar yang didukung dideteksi dari magic byte: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Ekspor

Selain `HxUpload` dan `HxWithCheckUpload`, barrel mengekspor `configHxUpload`, tipe `HxUploadSettings`, dan tipe prop/file. Komponen item/pemicu internal (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) tidak publik.

## Event DOM Native

Input file, zona drop, dan elemen galeri meneruskan event DOM standar, tetapi interaksi utamanya melalui callback: `upload`, `download`, `preview`, `thumbnail`. Event DnD ditangani secara internal.

## Konfigurasi Global

```ts
import { configHxUpload } from '@hxbl/components';
configHxUpload({
  color: 'primary',
  variant: 'solid',
  previewZIndex: 1000,  // min 10
  // i18n message keys used by the built-in checks and errors
  filesOverMaxCountKey: '~HxCommon.UploadOverMaxCount',
  fileOverMaxSizeKey: '~HxCommon.UploadOverMaxSize',
  fileNotAcceptableKey: '~HxCommon.UploadNotAcceptable',
  fileReadErrorKey: '~HxCommon.UploadReadFileError',
  fileUploadErrorKey: '~HxCommon.UploadError'
});
```

## Drag dan Drop

## Dengan Validasi

Validasi berjalan saat nilai berubah. Upload file, lalu hapus file tersebut.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));
const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<HxUpload $model={model} $field="files" variant="dnd" upload={upload} download={download}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));

const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<HxUpload $model={model} $field="files" upload={upload} download={download}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));
const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckUpload
			$model={model}
			$field="files"
			upload={upload}
			download={download}
			$check={{handle: (_event, m) => ((m as {files?: unknown[]}).files?.length ?? 0) > 0 ? void 0 : 'Upload at least one file'}}
		/>
	</div>
);
```
