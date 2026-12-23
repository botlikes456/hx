# Panel

## Penggunaan Dasar

Panel yang dapat dilipat dengan judul header dan area konten body.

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `title` | `ReactNode` | — | Konten judul header |
| `border` | `boolean` | `true` | Tampilkan border panel |
| `borderRadius` | `HxBorderRadius` | `'md'` | Radius border |
| `collapsible` | `boolean` | `false` | Aktifkan toggle lipat/rentang |
| `defaultCollapsed` | `boolean` | `false` | Mulai dalam keadaan terlipat |
| `restoreScroll` | `boolean` | `true` | Reset scroll body ke atas saat panel dilipat, sehingga membentangkannya lagi dimulai dari posisi scroll awal |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Kolom CSS grid untuk konten body |
| `$domHeader` | atribut HTML | — | Atribut tambahan pada elemen header |
| `$domBody` | atribut HTML | — | Atribut tambahan pada elemen body |

Prop tata letak header: `headerJustifyContent` (default `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Prop tata letak body: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (semuanya `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Semua konten body ditempatkan di CSS grid dengan `bodyColumns` kolom.

`$visible` dan `$change` diwarisi dari `HxStdProps`.

## Sub-Komponen

Komponen internal ini **tidak** diekspor dari barrel paket.

- **`HxPanelHeader`** — Baris header: judul ditambah tombol lihat khusus bergaya ghost (`data-hx-panel-collapse-button`). Header/judulnya sendiri tidak dapat diklik, dan tidak ada `aria-expanded` yang ditulis.
- **`HxPanelBody`** — Area konten body. Tetap ter-mount saat terlipat; CSS `data-hx-panel-collapsed` milik root menyembunyikannya.
- **`HxPanelProvider`** — Context berbasis event: `checkCollapsed`, `collapse`, `expand`, masing-masing dengan listener `on…` / `off…`.

## Keyboard (mode dapat dilipat)

- **Enter / Spasi** pada **tombol** lipat — Toggle lipat/rentang. Judul bukan tombol dan tidak merespons tombol keyboard.

## Event DOM Native

Tombol lipat meneruskan event tombol; body meneruskan event `<div>`. Lipat/rentang selain itu dipicu oleh tombol khusus.

## Konfigurasi Global

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Panel yang Dapat Dilipat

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
