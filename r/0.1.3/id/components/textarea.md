# Textarea

## Penggunaan Dasar

Input teks multibaris. Merender `<textarea>`.

`HxWithCheckTextarea` menambahkan validasi (lihat [WithCheck](/components/with-check)).

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `selectAll` | `boolean` | `true` | Pilih semua teks saat fokus |
| `autoRows` | `boolean \| number` | — | Tumbuh otomatis agar muat konten. `true` tumbuh tanpa batas; angka membatasi tinggi pada sejumlah baris tersebut dan hanya berlaku bila nilainya lebih besar dari `rows` (jika tidak, tumbuh otomatis nonaktif). CSS `max-height` tetap berlaku pada mode `true` |
| `rows` | `number` | `5` | Jumlah baris terlihat awal. Tidak dijepit per instance; default global dijepit minimal `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Perilaku resize pengguna; `dir-x` horizontal, `dir-y` vertikal |
| `placeholder` | `ReactNode` | — | Overlay placeholder yang dirender di dalam kotak, bukan atribut `placeholder` native. Juga ditampilkan pada state nonaktif dan read-only saat nilainya kosong |
| `charLimit` | `number` | — | Menampilkan penghitung `<count> / <limit>` di samping textarea. Hanya tampilan, input tidak dipotong. Disembunyikan saat nonaktif atau read-only |
| `$domBox` | atribut HTML | — | Atribut tambahan pada `<div>` pembungkus |
| `emitChangeOnBlur` | `boolean` | `false` | Model ditulis secara senyap pada setiap perubahan; event perubahan dipancarkan saat blur atau Enter |
| `emitChangeDelay` | `number` | `150` | Saat `emitChangeOnBlur` bernilai `false`, jeda sebelum event perubahan dipancarkan. Nilai negatif dijepit ke 0 |

`name` default-nya adalah path model saat dihilangkan.

## Event DOM Native

**Umum digunakan**: `onFocus`, `onBlur`, `onKeyDown` (misalnya, Ctrl+Enter untuk mengirim).

**Tersedia tetapi biasanya tidak perlu**: `onChange`, `onInput` — perubahan nilai ditangani oleh pengikatan reaktif `$model`/`$field`.

**Tersedia bila diperlukan**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (event IME ditangani secara internal), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Atribut native yang dikecualikan**: `disabled` (gunakan `$disabled`), `value`, `placeholder` (gunakan prop `placeholder` komponen), `readOnly` (gunakan `$readonly`), `rows` (gunakan prop `rows` komponen), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Semua atribut `<textarea>` standar lainnya (termasuk `autoFocus`, `spellCheck`) diteruskan.

## Konfigurasi Global

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Tumbuh Otomatis

## Dengan Validasi

Validasi berjalan saat nilai berubah. Hapus cukup banyak teks agar turun di bawah 10 karakter.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
