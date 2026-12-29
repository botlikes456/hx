# Alert

## Penggunaan Asas

Dialog amaran modal dengan ikon khusus jenis, mesej, dan pengaki. Dibina atas `HxOverlay`.

Amaran ialah sebuah **templat**: berikan `id`, render sekali, kemudian bukanya dengan `useHxOverlay().show(id, $model)`. Tiada apa dirender sehingga `show` dipanggil.

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` memilih ikon dan warna; `HxAlert` biasa merender **tiada butang** melainkan anda menghantar `leadingFooter` / `tailingFooter`.

## Alert Soalan

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Varian Pratakrif

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Semua callback menerima `(event, $model, context)` dan amaran menutup dirinya selepas callback berjalan. `yes` adalah wajib; `no` adalah pilihan.

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `id` | `string` | — | **Wajib.** Id templat yang digunakan oleh `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Jenis amaran, atau elemen ikon tersuai |
| `message` | `ReactNode` | — | Mesej badan amaran |
| `leadingFooter` | `ReactNode` | — | Kandungan pengaki di sebelah kiri |
| `tailingFooter` | `ReactNode` | — | Kandungan pengaki di sebelah kanan |

Varian pratakrif menambah:

| Varian | Prop | Jenis |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (wajib), `no` | `(ev, $model, context) => void` |

`HxAlertProps` mengetepikan `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, dan `children` daripada prop overlay. `width` diterima oleh jenis tetapi sentiasa dipaksa kepada `"sm"`. Klik latar belakang dan Escape tidak menutup amaran.

## Pemetaan Jenis

| `kind` | Ikon | Warna | Butang |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (biru) | tiada pada `HxAlert` biasa; OK pada `HxInfoAlert` |
| `'success'` | `Success` | `success` (hijau) | OK pada `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (oren) | OK pada `HxWarnAlert` |
| `'error'` | `Error` | `danger` (merah) | OK pada `HxErrorAlert` |
| `'question'` | `Question` | `info` (biru) | Ya / Tidak pada `HxQuestionAlert` |

## Pengesahan

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
