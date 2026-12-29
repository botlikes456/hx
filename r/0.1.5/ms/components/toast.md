# Toast

## Penggunaan Asas

Pemberitahuan tidak menyekat dengan tutup automatik pilihan. Dibina atas `HxOverlay` dengan kedudukan peranan toast.

Toast ialah **templat**: berikan `id`, render sekali, kemudian bukanya dengan `useHxOverlay().show(id, $model)`.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## Varian Pratakrif

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `id` | `string` | — | **Wajib.** Id templat yang digunakan oleh `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Jenis toast atau ikon tersuai |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Sudut skrin tempat toast muncul |
| `message` | `ReactNode` | — | Kandungan mesej toast |
| `dismissDelay` | `boolean \| number` | — | `true` = lalai global (5000 ms); `number` = kelewatan itu, dibundarkan ke bawah pada 2000 ms; `false` atau ditinggalkan = tiada tutup automatik |
| `leadingFooter` | `ReactNode` | — | Kandungan pengaki di kiri |
| `tailingFooter` | `ReactNode` | — | Kandungan pengaki di kanan |
| `onDismissed` | `($model, context) => void` | — | Dicetuskan apabila toast ditutup — oleh butang Tutup atau oleh kelewatan tutup (tiada objek peristiwa, maka tiada parameter `ev`). Disambungkan melalui semakan penerimaan sembunyi, jadi ia dicetuskan paling banyak sekali bagi setiap instans toast |

`HxToastProps` mengetepikan `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` dan `children`. Lebar ditetapkan kepada `"md"`, dan klik latar belakang / Escape tidak pernah menutup toast.

## Tingkah Laku Pratakrif

| Komponen | Tutup automatik | Butang lalai |
|-----------|-------------|----------------|
| `HxInfoToast` | Ya (5000 ms) | Tutup |
| `HxSuccessToast` | Ya (5000 ms) | Tutup |
| `HxWarnToast` | Ya (5000 ms) | Tutup |
| `HxErrorToast` | Tidak | Tutup |

Varian pratakrif mengetepikan `type`, `leadingFooter` dan `tailingFooter`: butang Tutup mereka tidak boleh ditindih.

## Kelewatan Tutup

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
