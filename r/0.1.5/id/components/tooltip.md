# Tooltip

## Penggunaan Dasar

Aksesori — bukan komponen mandiri — yang dapat dilampirkan oleh komponen mana pun yang menerima prop umum melalui prop bersama `tooltip`. Mendukung 12 posisi penempatan, pembalikan yang sadar viewport, dan pencerminan RTL. Dirender di portal oleh `HxTooltipProvider`, yang sudah disertakan `HxRoot`.

## Penggunaan

Komponen mana pun yang menerima prop umum dapat melampirkan prop `tooltip`; `usePropsToDomExpose` menyambungkan `onMouseEnter` / `onMouseLeave` secara otomatis. Tidak ada penyambungan tooltip berbasis fokus.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` menerima string, `ReactNode` apa pun, atau objek opsi. Field objek: `content` (wajib), `position`, `zIndex`, `showDelay`, `hideDelay`. Jeda adalah override per instance; `showDelay` dijepit minimal 100 ms. Tooltip yang ditampilkan menyembunyikan dirinya secara otomatis setelah `hideDelay` (default 5 s), dan saat leluhur mana pun di-scroll atau di-resize.

## Posisi

`HxTooltipPosition` — 12 penempatan:

| Keluarga | Posisi |
|--------|-----------|
| Atas | `top` `top-left` `top-right` |
| Bawah | `bottom` `bottom-left` `bottom-right` |
| Kiri | `left` `left-top` `left-bottom` |
| Kanan | `right` `right-top` `right-bottom` |

Jika posisi yang diminta tidak memiliki ruang, tooltip membalik sekali ke posisi berlawanan (`top`↔`bottom`, `left`↔`right`); jika keduanya tidak muat, tooltip tetap pada posisi yang diminta. Varian atas/bawah hanya memeriksa ruang vertikal, dan varian kiri/kanan hanya ruang horizontal.

## API Context

Komponen yang membutuhkan kontrol penuh dapat menggunakan context tooltip (disediakan oleh `HxTooltipProvider` atau bersarang di dalam `HxRoot`).

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

Context juga mengekspos `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` generik, plus `onShow` / `offShow` dan `onHide` / `offHide` untuk mengamati siklus hidup tooltip.

## Konfigurasi

`configHxTooltip` menyesuaikan default global:

| Pengaturan | Default | Catatan |
|---------|---------|-------|
| `zIndex` | `1500` | min 15 |
| `showDelay` | `300` | ms, min 100 |
| `hideDelay` | `5000` | ms, min 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | token padding sistem desain |
| `arrowSize` | `8` | px, min 0 |
| `minTriggerSize` | `40` | px, min 0; memandu panah yang sejajar bahu |
| `animationGapSize` | `16` | px, min 0; jarak pada gerakan siap/terlokasi |
| `gapToEdge` | `0` | px, min 0; jarak minimum ke tepi viewport |

## Penempatan

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
