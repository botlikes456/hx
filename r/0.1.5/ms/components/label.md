# Label

## Penggunaan Asas

Label teks bergaya dengan state hover/aktif dan pengikatan model pilihan. Memaparkan `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Kandungan label. Awalan `~` untuk kunci i18n; tulis `\~` untuk memaparkan `~` di hadapan secara literal. Diabaikan apabila kedua-dua `$model` dan `$field` ditetapkan |
| `color` | `HxColor` | — | Warna teks |
| `opaque` | `boolean` | — | Tunjukkan latar belakang legap di belakang teks |
| `clickable` | `boolean` | — | Gaya `cursor: pointer` |
| `hoverable` | `boolean` | — | Dayakan kesan visual hover |
| `hovered` | `boolean` | — | Paksa state hover (terkawal) |
| `active` | `boolean` | — | Paksa state aktif/tekan (terkawal) |
| `borderRadius` | `HxBorderRadius` | — | Jejari sempadan |
| `valueUseI18N` | `boolean` | `false` | Gunakan i18n pada nilai yang dibaca daripada `$model` / `$field`. `text` statik diselesaikan daripada awalan `~`nya sebaliknya |
| `format` | `HxFormats` | — | Penukar format yang digunakan pada mana-mana teks label, termasuk `text` statik. Kod pratakrif (`ng` / `nf0`-`nf6` (pengumpulan Inggeris), `df` / `tf` / `dtf`) atau fungsi `(value) => ReactNode`; setiap kod lain, termasuk varian setempat bagi yang pratakrif, mesti didaftarkan dahulu melalui `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Padding mendatar (`HxPadding` atau `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Padding menegak |
| `indent` | `boolean` | — | Kekalkan kandungan berinden sebaris di kedua-dua sisi, sama seperti `paddingX="text-indent"` |
| `singleLineEllipsis` *(atribut data)* | — | — | Bukan prop; input menetapkan `data-hx-label-single-line-ellipsis` pada label teks sahaja supaya ia dipaparkan satu baris dengan elipsis apabila melimpah (anak elemen mengekalkan susun atur flex lalai) |
| `data-hx-label-input-embed` *(atribut data)* | — | — | Penanda yang ditetapkan pengguna untuk label yang tertanam di dalam awalan/akhiran kotak input; memautkan tinggi, padding dan warna state kepada kotak input di sekeliling (komponen juga menetapkannya secara dalaman untuk label tertanam mereka sendiri) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(atribut data)* | — | — | Penanda yang ditetapkan pengguna untuk label teks tertanam di sisi leading/trailing input; memerlukan `data-hx-label-input-embed`, menambah padding mendatar standard (dikecilkan kepada 4px di sisi menghadap ikon bersebelahan label ikon) dan membuang padding kiri berganda antara label teks berikutnya di sisi yang sama. Jangan gunakan pada label ikon |
| `data-hx-label-svg-icon` *(atribut data)* | — | — | Penanda yang ditetapkan pengguna untuk label tertanam ikon sahaja; menyatukan saiz label sebagai segi empat sama dan memusatkan ikon. Memerlukan `data-hx-label-input-embed` dan tidak boleh digabungkan dengan penanda awalan/akhiran |
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Apabila terikat, memaparkan nilai medan model dan bukannya `text` |

## Peristiwa DOM Asli

Semua peristiwa `<span>` diteruskan. Berguna apabila `clickable` atau `hoverable` didayakan: `onClick`, `onMouseEnter`, `onMouseLeave`. Jika tidak, Label biasanya hanya untuk paparan dan tidak memerlukan pendengar peristiwa.

## Konfigurasi Global

Menetapkan lalai untuk setiap `HxLabel`. Lalai dibaca semasa render, jadi konfigurasi terpakai secara global dan serta-merta; prop yang dihantar kepada label sentiasa menang.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## State Interaktif

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
