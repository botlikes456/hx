# WithLabel

## Penggunaan Dasar

HOC label yang menempatkan baris label di atas komponen reaktif mana pun. Label dirender melalui `HxLabel`, sehingga string yang diawali `~` diterjemahkan sebagai kunci i18n. Tooltip opsional terpasang pada ikon di samping label.

---

## HxWithLabel (HOC)

Membungkus komponen reaktif mana pun dengan baris label: baris pertama memuat `$label` dan ikon tooltip, baris kedua memuat komponen yang dibungkus. Pembungkusnya adalah kontainer flex vertikal; komponen yang dibungkus mengambil lebar penuh. HOC me-resolve `$visible`, `$disabled`, dan `$readonly` serta meneruskan boolean yang telah di-resolve ke komponen yang dibungkus, dan mengonsumsi prop tata letak (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) sendiri, menuliskannya ke pembungkus `<div data-hx-with-label-box="">`.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Konten label yang dirender melalui `HxLabel`. Beri awalan `~` untuk kunci i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip yang ditampilkan pada ikon label; hilangkan untuk menyembunyikan ikon |
| `$domLabelBox` | atribut HTML | — | Atribut tambahan pada `<div>` pembungkus |

### `$labelTooltip`

Memperluas opsi tooltip bersama (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) dengan field `icon`. Tooltip hanya terpasang pada ikon.

| `icon` | Ikon yang dirender | Warna |
|--------|---------------|-------|
| `'required'` (default) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| `ReactNode` apa pun | dirender apa adanya | — |

`info` dan `question` mendapat margin inline-start tambahan agar siluet lingkarannya tidak terlalu dekat dengan teks label.

### Data attribute

| Atribut | Penggunaan |
|-----------|-------|
| `data-hx-with-label-box` | `<div>` pembungkus; menerima prop tata letak dan prop HTML pembungkus |
| `data-hx-with-label-row` | `<div>` baris pertama yang memuat label dan ikon |
| `data-hx-with-label-text` | Span `HxLabel` label |
| `data-hx-with-label-icon` | Span `HxLabel` ikon |
| `data-hx-with-label-icon-kind` | Jenis ikon preset: `required` / `info` / `question`; tidak ada untuk ikon kustom |

---

## Membuat Komponen Berlabel

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Simpan satu komponen yang dibungkus per modul (atau per `const`) alih-alih memanggil `HxWithLabel` di dalam fungsi render, agar React menjaga identitas komponen tetap stabil.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
