# Label

## Penggunaan Dasar

Label teks bergaya dengan state hover/active dan pengikatan model opsional. Merender `<span>`.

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Konten label. Beri awalan `~` untuk kunci i18n; tulis `\~` untuk menampilkan `~` di awal secara literal. Diabaikan saat `$model` dan `$field` keduanya ditetapkan |
| `color` | `HxColor` | — | Warna teks |
| `opaque` | `boolean` | — | Tampilkan latar belakang opaque di belakang teks |
| `clickable` | `boolean` | — | Gaya `cursor: pointer` |
| `hoverable` | `boolean` | — | Aktifkan efek visual hover |
| `hovered` | `boolean` | — | Paksa state hover (terkontrol) |
| `active` | `boolean` | — | Paksa state active/tertekan (terkontrol) |
| `borderRadius` | `HxBorderRadius` | — | Radius border |
| `valueUseI18N` | `boolean` | `false` | Terapkan i18n pada nilai yang dibaca dari `$model` / `$field`. `text` statis di-resolve dari awalan `~`-nya |
| `format` | `HxFormats` | — | Konverter format yang diterapkan ke teks label apa pun, termasuk `text` statis. Kode bawaan (`ng` / `nf0`-`nf6` (pengelompokan Inggris), `df` / `tf` / `dtf`) atau fungsi `(value) => ReactNode`; kode lainnya, termasuk varian terlokalisasi dari kode bawaan, harus didaftarkan terlebih dahulu melalui `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Padding horizontal (`HxPadding` atau `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Padding vertikal |
| `indent` | `boolean` | — | Jaga konten terindentasi inline di kedua sisi, sama dengan `paddingX="text-indent"` |
| `singleLineEllipsis` *(data attr)* | — | — | Bukan prop; input menetapkan `data-hx-label-single-line-ellipsis` pada label berisi teks saja agar dirender satu baris dengan elipsis saat meluap (anak berupa elemen mempertahankan tata letak flex default) |
| `data-hx-label-input-embed` *(data attr)* | — | — | Penanda yang ditetapkan pengguna untuk label yang tertanam di dalam prefix/suffix kotak input; menautkan tinggi, padding, dan warna state ke kotak input di sekitarnya (komponen juga menetapkannya secara internal untuk label tertanam miliknya) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | Penanda yang ditetapkan pengguna untuk label berisi teks yang tertanam di sisi awal/akhir input; memerlukan `data-hx-label-input-embed`, menambahkan padding horizontal standar (dipersempit menjadi 4px di sisi menghadap ikon di samping label ikon) dan menghilangkan padding kiri duplikat antar label teks berikutnya di sisi yang sama. Jangan gunakan pada label ikon |
| `data-hx-label-svg-icon` *(data attr)* | — | — | Penanda yang ditetapkan pengguna untuk label tertanam khusus ikon; mengatur ukuran label menjadi persegi dan memusatkan ikon. Memerlukan `data-hx-label-input-embed` dan tidak boleh digabungkan dengan penanda prefix/suffix |
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Saat terikat, menampilkan nilai field model alih-alih `text` |

## Event DOM Native

Semua event `<span>` diteruskan. Berguna saat `clickable` atau `hoverable` aktif: `onClick`, `onMouseEnter`, `onMouseLeave`. Jika tidak, Label biasanya khusus tampilan dan tidak membutuhkan listener event.

## Konfigurasi Global

Menetapkan default untuk setiap `HxLabel`. Default dibaca saat render, sehingga konfigurasi berlaku global dan segera; prop yang diteruskan ke label selalu menang.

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
