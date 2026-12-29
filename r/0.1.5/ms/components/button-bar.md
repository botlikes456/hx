# ButtonBar

## Penggunaan Asas

Bar mendatar yang mengumpulkan butang ke bahagian leading (kiri) dan tailing (kanan). Mewarisi `HxFlex`.

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Butang di sebelah kiri |
| `tailing` | `ReactNode` | — | Butang di sebelah kanan |
| `gapX` | token saiz | `'xs'` | Jurang mendatar antara butang |
| `gapY` | token saiz | `'xs'` | Jurang menegak antara butang |
| `paddingX` | token saiz | `'lg'` | Padding mendatar |
| `paddingT` | token saiz | `'md'` | Padding atas |
| `paddingB` | token saiz | `'md'` | Padding bawah |

Mewarisi semua prop `HxFlex` kecuali `justifyContent` dan `children`.

## Logik Justifikasi

| State | `justify-content` |
|-------|-------------------|
| Kedua-dua `leading` dan `tailing` hadir | `space-between` |
| Hanya `leading` | `start` |
| Hanya `tailing` | `end` |

Nilai ditulis sebagai `data-hx-justify-content` (`start` / `end`, bukan `flex-start` / `flex-end`).

## HxCompactButtonBar

Sama seperti `HxButtonBar` tetapi `paddingX`, `paddingT` dan `paddingB` semuanya ditetapkan kepada `'none'`; `gapX` / `gapY` kekal `'xs'`.

## Peristiwa DOM Asli

Sama seperti `HxFlex`: semua peristiwa `<div>` diteruskan, jarang diperlukan untuk bekas susun atur.

## Konfigurasi Global

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Butang Berkumpulan

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
