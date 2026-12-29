# Upload

## Penggunaan Asas

Muat naik fail dengan beberapa varian paparan, penjejakan kemajuan dan pratonton imej.

Dalam arah RTL, pratonton skrin penuh galeri dicerminkan: peralihan daripada latar belakang ke lakaran kecil dan pemusatan bar tindakan bawah mengikut tepi inline-start bagi lakaran kecil pencetus.

`HxWithCheckUpload` menambah pengesahan (lihat [WithCheck](/components/with-check)).

## Kontrak Upload

`upload` menerima objek `File` pelayar dan mesti mengembalikan satu `HxUploadingFile` bagi setiap fail. Ia tidak memuat naik apa-apa sendiri; komponen memanggil setiap callback `upload` yang dikembalikan.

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

| Prop | Jenis | Lalai | Penerangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `color` | `HxColor` | `'primary'` | Warna tema untuk butang dan sorotan |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Varian paparan (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Bilangan maksimum fail. `1` = mod fail tunggal; `<= 0` menjadi `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Saiz fail maksimum dalam bait, disemak bagi setiap fail; `<= 0` menjadi `Infinity` |
| `accept` | `string \| string[]` | — | Jenis MIME (`'image/*'`) atau sambungan (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Mod tangkapan kamera pada peranti mudah alih |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Pembaca model tersuai |
| `write` | `($model, $field, data, context) => void` | — | Penulis model tersuai |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **diperlukan** | Membina pengendali muat naik bagi setiap fail. Promise yang dikembalikan tidak boleh ditolak |
| `download` | `(file, $model, context) => Promise<void>` | **diperlukan** | Melakukan muat turun itu sendiri |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Bait imej penuh (mod galeri) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Bait lakaran kecil (mod galeri); kembali kepada `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Label pencetus untuk varian butang |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Label pencetus untuk mod galeri |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Label pencetus untuk mod DnD |
| `dndDescKey` | `ReactNode` | — | Teks penerangan untuk mod DnD |

`upload` dan `download` kedua-duanya diperlukan.

## Jenis Fail

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` ialah nilai yang dibaca oleh semakan `maxFileSize`. Jika pelaksanaan `upload` meninggalkannya, fail itu dianggap tidak diukur dan dimuat naik tanpa mengira `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` diselesaikan dengan butiran yang dimuat naik, atau dengan rentetan tidak kosong untuk menunjukkan ralat khusus bagi setiap fail. Rentetan `'over-max-size'`, `'not-acceptable'` dan `'error'` adalah terkhas: ia dipetakan kepada mesej i18n terbina dalam dan bukannya dipaparkan secara literal. Promise yang **ditolak** ditangkap dan dipaparkan sebagai mesej umum `'error'`; jangan tolak untuk melaporkan ralat domain.
- `percentageSupport` mesti `true` agar callback kemajuan (dan bar kemajuan) aktif. Jika tidak, callback tidak berbuat apa-apa dan tiada bar dipaparkan.
- `abort` dibatalkan apabila pengguna memadam fail yang sedang dimuat naik, dan apabila muat naik fail tunggal digantikan oleh pilihan baharu.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Menggantikan butiran fail selepas muat naik

Fungsi `upload` bagi setiap fail memiliki `HxUploadingFile` miliknya, jadi ia boleh menulis semula `file.details` semasa permintaan berjalan. Apa sahaja yang dirujuk oleh `file.details` apabila muat naik berjaya akan ditulis ke dalam model:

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

Mengubah objek `details` sedia ada secara tempatan juga berfungsi; memberikan objek baharu mengekalkan butiran sebelum muat naik untuk kod yang memegang rujukan kepadanya.

## Pengesahan Saiz Fail

`maxFileSize` dikuatkuasakan bagi setiap fail, selepas pemilihan:

- Setiap fail yang dipilih masuk ke dalam senarai, termasuk yang bersaiz berlebihan. Fail bersaiz berlebihan tidak ditapis keluar.
- Fail bersaiz berlebihan tidak pernah memulakan muat naik. Ia dipaparkan dengan mesej `fileOverMaxSizeKey` dan bukannya bar kemajuan, di sebelah butang cuba semula dan padam; butang cuba semula menjalankan semakan yang sama sekali lagi.
- Semakan yang sama dijalankan untuk muat naik awal dan untuk cuba semula.
- Dalam mod fail tunggal, fail sebelumnya dikosongkan sebaik sahaja fail baharu dipilih (muat naik yang sedang berjalan dibatalkan), jadi memilih pengganti bersaiz berlebihan meninggalkan model kosong dengan satu item ralat dalam senarai.
- Jika pilihan melebihi `maxFileCount`, **keseluruhan pilihan ditolak** (tiada apa-apa ditambah) dengan `filesOverMaxCountKey`; fail sedia ada kekal.
- Jika promise prop `upload` sendiri ditolak (kegagalan baca), keseluruhan pilihan dikosongkan dan ralat global `fileReadErrorKey` dibangkitkan.

## Varian

| Varian | Pencetus |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Butang — membuka pemilih fail asli |
| `dnd` | Zon seret dan lepas dengan sandaran pemilih fail |
| `gallery` | Grid lakaran kecil imej dengan portal pratonton skrin penuh (zum, muat turun, tutup dengan latar belakang beranimasi) |

Mod galeri memerlukan `accept` imej; tanpanya, `useAcceptCheck` mencatatkan amaran/jadual konsol. Format imej yang disokong dikesan daripada bait sihir: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Eksport

Selain `HxUpload` dan `HxWithCheckUpload`, barrel mengeksport `configHxUpload`, jenis `HxUploadSettings`, serta jenis props/fail. Komponen item/pencetus dalaman (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) adalah tidak awam.

## Peristiwa DOM Asli

Input fail, zon lepas dan elemen galeri meneruskan peristiwa DOM standard, tetapi interaksi utama adalah melalui callback: `upload`, `download`, `preview`, `thumbnail`. Peristiwa DnD dikendalikan secara dalaman.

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

## Seret dan Lepaskan

## Dengan Pengesahan

Pengesahan dijalankan apabila berubah. Muat naik fail, kemudian buangnya.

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
