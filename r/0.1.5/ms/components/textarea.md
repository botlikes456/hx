# Textarea

## Penggunaan Asas

Input teks berbilang baris. Memaparkan `<textarea>`.

`HxWithCheckTextarea` menambah pengesahan (lihat [WithCheck](/components/with-check)).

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `selectAll` | `boolean` | `true` | Pilih semua teks apabila berfokus |
| `autoRows` | `boolean \| number` | — | Membesar secara automatik untuk memuatkan kandungan. `true` membesar tanpa had; nombor mengehadkan tinggi kepada bilangan baris tersebut dan berkesan hanya apabila ia lebih besar daripada `rows` (jika tidak, pembesaran automatik dimatikan). CSS `max-height` masih terpakai dalam mod `true` |
| `rows` | `number` | `5` | Bilangan baris kelihatan awal. Tidak dicengkam bagi setiap instans; lalai global dicengkam kepada sekurang-kurangnya `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Tingkah laku ubah saiz pengguna; `dir-x` mendatar, `dir-y` menegak |
| `placeholder` | `ReactNode` | — | Overlay placeholder yang dipaparkan di dalam kotak, bukan atribut `placeholder` natif. Juga dipaparkan dalam state disabled dan readonly semasa nilai kosong |
| `charLimit` | `number` | — | Menunjukkan pembilang `<count> / <limit>` di sebelah textarea. Paparan sahaja, input tidak dipotong. Tersembunyi apabila disabled atau readonly |
| `$domBox` | Atribut HTML | — | Atribut tambahan pada `<div>` pembalut |
| `emitChangeOnBlur` | `boolean` | `false` | Model ditulis secara senyap pada setiap perubahan; peristiwa change dicetuskan pada blur atau Enter |
| `emitChangeDelay` | `number` | `150` | Apabila `emitChangeOnBlur` ialah `false`, kelewatan sebelum peristiwa change dicetuskan. Nilai negatif dicengkam kepada 0 |

`name` lalai kepada laluan model apabila ditinggalkan.

## Peristiwa DOM Asli

**Biasa digunakan**: `onFocus`, `onBlur`, `onKeyDown` (contohnya, Ctrl+Enter untuk menghantar).

**Tersedia tetapi biasanya tidak perlu**: `onChange`, `onInput` — perubahan nilai dikendalikan oleh pengikatan reaktif `$model`/`$field`.

**Tersedia jika perlu**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (peristiwa IME dikendalikan secara dalaman), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Atribut natif yang dikecualikan**: `disabled` (gunakan `$disabled`), `value`, `placeholder` (gunakan prop `placeholder` komponen), `readOnly` (gunakan `$readonly`), `rows` (gunakan prop `rows` komponen), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Semua atribut `<textarea>` standard yang lain (termasuk `autoFocus`, `spellCheck`) diteruskan.

## Konfigurasi Global

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Pembesaran Automatik

## Dengan Pengesahan

Pengesahan dijalankan pada perubahan. Padam teks yang cukup supaya kurang daripada 10 aksara.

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
