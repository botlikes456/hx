# Callout

## Penggunaan Dasar

Pesan alert inline dengan ikon dan teks.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'`, atau elemen ikon kustom |
| `message` | `ReactNode` | — | Konten pesan |

`HxCalloutProps` memperluas `HxFlexProps` (kecuali `direction`, `wrap`, dan `children`), sehingga `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, prop sel flex/grid, dan penerusan data-attribute semuanya diterima. `configHxCallout` menyediakan default untuk `border`, `borderRadius`, dan padding.

## Pemetaan Kind

| `kind` | Ikon | Warna |
|--------|------|-------|
| `'info'` | `Info` | biru |
| `'success'` | `Success` | hijau |
| `'question'` | `Question` | primary (biru) |
| `'warn'` | `Exclamation` | kuning |
| `'error'` | `Error` | merah |

## Event DOM Native

Semua event `<div>` standar diteruskan. Callout adalah elemen khusus tampilan — jarang membutuhkan listener event dalam praktik.

## Konfigurasi Global

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Jenis Question

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
