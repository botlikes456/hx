# Button

## Penggunaan Asas

Memaparkan `<button type="button">`. Pencetus tindakan utama dalam borang dan dialog.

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Kandungan label butang |
| `color` | `HxColor` | `'primary'` | Skema warna |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Gaya visual |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Apabila teks datang daripada `$field`, ia dipaksa mati melainkan `valueUseI18N` ditetapkan |
| `valueUseI18N` | `boolean` | `false` | Gunakan terjemahan i18n pada nilai medan model apabila `$field` ditetapkan. Tiada kesan apabila `text` digunakan |
| `$model` | `HxObject<T>` | — | Model reaktif untuk pengikatan nilai/disabled |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Apabila ditetapkan, teks butang dibaca daripada medan model ini dan `text` diabaikan; `uppercase` dipaksa mati melainkan `valueUseI18N` ditetapkan |
| `$visible` | `VisiblePropValue<T>` | `true` | Sama seperti tiga bentuk `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Boolean, fungsi yang dinilai semasa mount / render semula induk, atau monitor `{on, handle}` untuk state dipacu model |
| `$change` | `ChangePropValue<T>` | — | Pendengar yang dipanggil dengan `(event, model, context)` apabila laluan yang dipantau berubah |

## Peristiwa DOM Asli

`onClick` ialah peristiwa utama untuk Button. Semua peristiwa `<button>` standard yang lain diteruskan tetapi jarang diperlukan:

`onClick` dilindungi oleh mekanisme peristiwa berulang (AEMT): semasa pengendali
masih berjalan, `click` kedua pada butang yang sama diabaikan. Pengendali segerak
melepaskan perlindungan apabila ia kembali; pengendali yang mengembalikan promise
memegangnya sehingga promise itu selesai. Lihat
[Utiliti](/components/utilities#repeated-event-guard) untuk peraturan perlindungan.

**Biasa digunakan**: `onClick`.

**Tersedia tetapi biasanya tidak perlu** (komponen mengendalikan ini secara dalaman): nilai/disabled melalui `$model`/`$disabled`.

**Tersedia jika perlu**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Atribut natif yang dikecualikan**: `disabled` (gunakan `$disabled`), `type` (dikodkan keras kepada `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Semua atribut `<button>` standard yang lain (termasuk `autoFocus`, `form`, `name`) diteruskan.

## Konfigurasi Global

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## State Reaktif

## Semua Gaya

Setiap kombinasi `color` × `variant`. Butang huruf besar secara lalai (prop `uppercase`); `link` mengabaikan isian dan berkelakuan seperti teks sebaris.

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
