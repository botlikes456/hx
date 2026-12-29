# ButtonBar

## Penggunaan Dasar

Bar horizontal yang mengelompokkan tombol ke bagian leading (kiri) dan tailing (kanan). Memperluas `HxFlex`.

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

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Tombol di sebelah kiri |
| `tailing` | `ReactNode` | — | Tombol di sebelah kanan |
| `gapX` | token ukuran | `'xs'` | Jarak horizontal antar tombol |
| `gapY` | token ukuran | `'xs'` | Jarak vertikal antar tombol |
| `paddingX` | token ukuran | `'lg'` | Padding horizontal |
| `paddingT` | token ukuran | `'md'` | Padding atas |
| `paddingB` | token ukuran | `'md'` | Padding bawah |

Mewarisi semua prop `HxFlex` kecuali `justifyContent` dan `children`.

## Logika Perataan

| State | `justify-content` |
|-------|-------------------|
| `leading` dan `tailing` keduanya ada | `space-between` |
| Hanya `leading` | `start` |
| Hanya `tailing` | `end` |

Nilainya ditulis sebagai `data-hx-justify-content` (`start` / `end`, bukan `flex-start` / `flex-end`).

## HxCompactButtonBar

Sama dengan `HxButtonBar` tetapi `paddingX`, `paddingT`, dan `paddingB` semuanya diatur ke `'none'`; `gapX` / `gapY` tetap `'xs'`.

## Event DOM Native

Sama seperti `HxFlex`: semua event `<div>` diteruskan, jarang dibutuhkan untuk kontainer tata letak.

## Konfigurasi Global

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Tombol Berkelompok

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
