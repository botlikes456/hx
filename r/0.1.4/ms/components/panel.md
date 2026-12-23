# Panel

## Penggunaan Asas

Panel boleh runtuh dengan tajuk pengepala dan kawasan kandungan badan.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `title` | `ReactNode` | — | Kandungan tajuk pengepala |
| `border` | `boolean` | `true` | Tunjukkan sempadan panel |
| `borderRadius` | `HxBorderRadius` | `'md'` | Jejari sempadan |
| `collapsible` | `boolean` | `false` | Dayakan togol runtuh/kembang |
| `defaultCollapsed` | `boolean` | `false` | Mula dalam keadaan runtuh |
| `restoreScroll` | `boolean` | `true` | Tetapkan semula skrol badan ke atas apabila panel diruntuhkan, supaya pengembangan semula bermula pada kedudukan skrol awal |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Lajur grid CSS untuk kandungan badan |
| `$domHeader` | Atribut HTML | — | Atribut tambahan pada elemen pengepala |
| `$domBody` | Atribut HTML | — | Atribut tambahan pada elemen badan |

Prop susun atur pengepala: `headerJustifyContent` (lalai `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Prop susun atur badan: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (semuanya `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Semua kandungan badan diletakkan dalam grid CSS dengan `bodyColumns` lajur.

`$visible` dan `$change` diwarisi daripada `HxStdProps`.

## Sub-Komponen

Komponen dalaman ini **tidak** dieksport daripada barrel pakej.

- **`HxPanelHeader`** — Baris pengepala: tajuk serta butang runtuh ghost khusus (`data-hx-panel-collapse-button`). Pengepala/tajuk itu sendiri tidak boleh diklik, dan tiada `aria-expanded` ditulis.
- **`HxPanelBody`** — Kawasan kandungan badan. Ia kekal dipasang apabila runtuh; CSS `data-hx-panel-collapsed` pada akar menyembunyikannya.
- **`HxPanelProvider`** — Konteks dipacu peristiwa: `checkCollapsed`, `collapse`, `expand`, setiap satu dengan pendengar `on…` / `off…`.

## Papan Kekunci (mod boleh runtuh)

- **Enter / Space** pada **butang** runtuh — Togol runtuh/kembang. Tajuk bukan butang dan tidak bertindak balas kepada kekunci.

## Peristiwa DOM Asli

Butang runtuh meneruskan peristiwa butang; badan meneruskan peristiwa `<div>`. Runtuh/kembang selebihnya dicetuskan oleh butang khusus.

## Konfigurasi Global

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Panel Boleh Runtuh

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
