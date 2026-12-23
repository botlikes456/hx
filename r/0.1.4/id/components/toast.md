# Toast

## Penggunaan Dasar

Notifikasi non-blocking dengan penutupan otomatis opsional. Dibangun di atas `HxOverlay` dengan penempatan role toast.

Toast adalah **templat**: berikan `id`, render sekali, lalu buka dengan `useHxOverlay().show(id, $model)`.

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

## Varian Siap Pakai

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `id` | `string` | — | **Wajib.** Id templat yang digunakan oleh `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Tipe toast atau ikon kustom |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Sudut layar tempat toast muncul |
| `message` | `ReactNode` | — | Konten pesan toast |
| `dismissDelay` | `boolean \| number` | — | `true` = default global (5000 ms); `number` = jeda tersebut, minimal 2000 ms; `false` atau dihilangkan = tanpa penutupan otomatis |
| `leadingFooter` | `ReactNode` | — | Konten footer di sebelah kiri |
| `tailingFooter` | `ReactNode` | — | Konten footer di sebelah kanan |
| `onDismissed` | `($model, context) => void` | — | Dipicu saat toast ditutup — oleh tombol Dismiss atau oleh jeda penutupan (tidak ada objek event, sehingga tidak ada parameter `ev`). Disambungkan melalui pemeriksaan penerimaan hide, sehingga dipicu paling banyak sekali per instance toast |

`HxToastProps` menghilangkan `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus`, dan `children`. Lebarnya tetap `"md"`, dan klik backdrop / Escape tidak pernah menutup toast.

## Perilaku Siap Pakai

| Komponen | Tutup otomatis | Tombol default |
|-----------|-------------|----------------|
| `HxInfoToast` | Ya (5000 ms) | Dismiss |
| `HxSuccessToast` | Ya (5000 ms) | Dismiss |
| `HxWarnToast` | Ya (5000 ms) | Dismiss |
| `HxErrorToast` | Tidak | Dismiss |

Varian siap pakai menghilangkan `type`, `leadingFooter`, dan `tailingFooter`: tombol Dismiss-nya tidak dapat diganti.

## Jeda Penutupan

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
