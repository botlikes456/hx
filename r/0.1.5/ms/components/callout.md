# Callout

## Penggunaan Asas

Mesej amaran sebaris dengan ikon dan teks.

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'`, atau elemen ikon tersuai |
| `message` | `ReactNode` | — | Kandungan mesej |

`HxCalloutProps` melanjutkan `HxFlexProps` (kecuali `direction`, `wrap` dan `children`), jadi `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, prop sel flex/grid dan saluran-terus atribut data semuanya diterima. `configHxCallout` membekalkan nilai lalai untuk `border`, `borderRadius` dan padding.

## Pemetaan Jenis

| `kind` | Ikon | Warna |
|--------|------|-------|
| `'info'` | `Info` | biru |
| `'success'` | `Success` | hijau |
| `'question'` | `Question` | primary (biru) |
| `'warn'` | `Exclamation` | kuning |
| `'error'` | `Error` | merah |

## Peristiwa DOM Asli

Semua peristiwa `<div>` standard diteruskan. Callout ialah elemen paparan sahaja — jarang memerlukan pendengar peristiwa dalam praktiknya.

## Konfigurasi Global

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Jenis Soalan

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
