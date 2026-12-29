# Button

## Penggunaan Dasar

Merender `<button type="button">`. Pemicu aksi utama dalam formulir dan dialog.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Konten label tombol |
| `color` | `HxColor` | `'primary'` | Skema warna |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Gaya visual |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Saat teks berasal dari `$field`, nilainya dipaksa nonaktif kecuali `valueUseI18N` diatur |
| `valueUseI18N` | `boolean` | `false` | Terapkan translasi i18n pada nilai field model saat `$field` ditetapkan. Tidak berpengaruh saat `text` digunakan |
| `$model` | `HxObject<T>` | — | Model reaktif untuk pengikatan nilai/disabled |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Saat ditetapkan, teks tombol dibaca dari field model ini dan `text` diabaikan; `uppercase` dipaksa nonaktif kecuali `valueUseI18N` diatur |
| `$visible` | `VisiblePropValue<T>` | `true` | Tiga bentuk yang sama dengan `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Boolean, fungsi yang dievaluasi saat mount / render ulang induk, atau monitor `{on, handle}` untuk state yang digerakkan model |
| `$change` | `ChangePropValue<T>` | — | Listener yang dipanggil dengan `(event, model, context)` saat path yang dipantau berubah |

## Event DOM Native

`onClick` adalah event utama untuk Button. Semua event `<button>` standar lainnya diteruskan tetapi jarang dibutuhkan:

`onClick` dilindungi oleh mekanisme repeated-event (AEMT): selama handler
masih berjalan, `click` kedua pada tombol yang sama diabaikan. Handler sinkron
melepas penjaga saat kembali; handler yang mengembalikan promise
menahannya sampai promise selesai. Lihat
[Utilitas](/components/utilities#repeated-event-guard) untuk aturan penjaganya.

**Umum digunakan**: `onClick`.

**Tersedia tetapi biasanya tidak perlu** (komponen menangani ini secara internal): nilai/disabled melalui `$model`/`$disabled`.

**Tersedia bila diperlukan**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Atribut native yang dikecualikan**: `disabled` (gunakan `$disabled`), `type` (di-hardcode ke `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Semua atribut `<button>` standar lainnya (termasuk `autoFocus`, `form`, `name`) diteruskan.

## Konfigurasi Global

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## State Reaktif

## Semua Gaya

Setiap kombinasi `color` × `variant`. Tombol menggunakan huruf kapital secara default (prop `uppercase`); `link` mengabaikan isian dan berperilaku seperti teks inline.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
