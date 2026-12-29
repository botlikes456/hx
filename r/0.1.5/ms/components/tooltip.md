# Tooltip

## Penggunaan Asas

Aksesori — bukan komponen berdiri sendiri — yang boleh dilampirkan oleh mana-mana komponen yang menerima prop umum melalui prop `tooltip` bersama. Menyokong 12 kedudukan penempatan, flip peka viewport dan pencerminan RTL. Dirender dalam portal oleh `HxTooltipProvider`, yang sudah disertakan oleh `HxRoot`.

## Penggunaan

Mana-mana komponen yang menerima prop umum boleh melampirkan prop `tooltip`; `usePropsToDomExpose` menyambungkan `onMouseEnter` / `onMouseLeave` secara automatik. Tiada sambungan tooltip berasaskan fokus.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` menerima string, mana-mana `ReactNode` atau objek pilihan. Medan objek: `content` (wajib), `position`, `zIndex`, `showDelay`, `hideDelay`. Kelewatan ialah tindihan per-instans; `showDelay` dihadkan kepada sekurang-kurangnya 100 ms. Tooltip yang ditunjukkan menyembunyikan dirinya secara automatik selepas `hideDelay` (lalai 5 s), dan pada sebarang skrol atau saiz semula nenek moyang.

## Kedudukan

`HxTooltipPosition` — 12 penempatan:

| Keluarga | Kedudukan |
|--------|-----------|
| Atas | `top` `top-left` `top-right` |
| Bawah | `bottom` `bottom-left` `bottom-right` |
| Kiri | `left` `left-top` `left-bottom` |
| Kanan | `right` `right-top` `right-bottom` |

Jika kedudukan yang diminta tiada ruang, tooltip membalikkan sekali ke kedudukan bertentangan (`top`↔`bottom`, `left`↔`right`); apabila kedua-duanya tidak muat, ia kekal pada kedudukan yang diminta. Varian atas/bawah hanya menyemak ruang menegak, dan varian kiri/kanan hanya ruang mendatar.

## API Konteks

Komponen yang memerlukan kawalan penuh boleh menggunakan konteks tooltip (disediakan oleh `HxTooltipProvider` atau bersarang dalam `HxRoot`).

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

Konteks juga mendedahkan `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` generik, serta `onShow` / `offShow` dan `onHide` / `offHide` untuk memerhati kitaran hayat tooltip.

## Konfigurasi

`configHxTooltip` melaraskan nilai lalai global:

| Tetapan | Lalai | Nota |
|---------|---------|-------|
| `zIndex` | `1500` | min 15 |
| `showDelay` | `300` | ms, min 100 |
| `hideDelay` | `5000` | ms, min 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | token padding sistem reka bentuk |
| `arrowSize` | `8` | px, min 0 |
| `minTriggerSize` | `40` | px, min 0; membimbing anak panah sejajar bahu |
| `animationGapSize` | `16` | px, min 0; jurang dalam gerakan sedia/terletak |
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
