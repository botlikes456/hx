# WithLabel

## Penggunaan Asas

HOC label yang meletakkan baris label di atas mana-mana komponen reaktif. Label dirender melalui `HxLabel`, jadi string yang bermula dengan `~` diterjemahkan sebagai kunci i18n. Tooltip pilihan dilampirkan pada ikon di sebelah label.

---

## HxWithLabel (HOC)

Membalut mana-mana komponen reaktif dengan baris label: baris pertama memegang `$label` dan ikon tooltip, baris kedua memegang komponen yang dibalut. Pembalut ialah bekas flex menegak; komponen yang dibalut mengambil lebar penuh. HOC menyelesaikan `$visible`, `$disabled` dan `$readonly` serta menghantar boolean yang diselesaikan kepada komponen yang dibalut, dan menggunakan prop susun atur (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) itu sendiri, menulisnya ke pembalut `<div data-hx-with-label-box="">`.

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Kandungan label yang dirender melalui `HxLabel`. Awalkan dengan `~` untuk kunci i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip yang ditunjukkan pada ikon label; tinggalkan untuk menyembunyikan ikon |
| `$domLabelBox` | Atribut HTML | — | Atribut tambahan pada pembalut `<div>` |

### `$labelTooltip`

Melanjutkan pilihan tooltip bersama (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) dengan medan `icon`. Tooltip hanya dilampirkan pada ikon.

| `icon` | Ikon yang dirender | Warna |
|--------|---------------|-------|
| `'required'` (lalai) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| mana-mana `ReactNode` | dirender seperti asal | — |

`info` dan `question` mendapat margin inline-start tambahan supaya siluet bulatnya tidak terlalu rapat dengan teks label.

### Atribut data

| Atribut | Penggunaan |
|-----------|-------|
| `data-hx-with-label-box` | Pembalut `<div>`; menerima prop susun atur dan prop HTML pembalut |
| `data-hx-with-label-row` | `<div>` baris pertama yang memegang label dan ikon |
| `data-hx-with-label-text` | Span `HxLabel` label |
| `data-hx-with-label-icon` | Span `HxLabel` ikon |
| `data-hx-with-label-icon-kind` | Jenis ikon pratetap: `required` / `info` / `question`; tiada untuk ikon tersuai |

---

## Mencipta Komponen Berlabel

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Simpan satu komponen yang dibalut bagi setiap modul (atau setiap `const`) daripada memanggil `HxWithLabel` di dalam fungsi render, supaya React mengekalkan identiti komponen yang stabil.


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
