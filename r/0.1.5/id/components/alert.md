# Alert

## Penggunaan Dasar

Dialog alert modal dengan ikon khusus tipe, pesan, dan footer. Dibangun di atas `HxOverlay`.

Alert adalah **templat**: berikan `id`, render sekali, lalu buka dengan `useHxOverlay().show(id, $model)`. Tidak ada yang dirender sampai `show` dipanggil.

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

`kind` memilih ikon dan warnanya; `HxAlert` biasa merender **tanpa tombol** kecuali Anda memberikan `leadingFooter` / `tailingFooter`.

## Alert Pertanyaan

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Varian Siap Pakai

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Semua callback menerima `(event, $model, context)` dan alert menutup dirinya setelah callback berjalan. `yes` wajib; `no` opsional.

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `id` | `string` | — | **Wajib.** Id templat yang digunakan oleh `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Tipe alert, atau elemen ikon kustom |
| `message` | `ReactNode` | — | Pesan body alert |
| `leadingFooter` | `ReactNode` | — | Konten footer di sebelah kiri |
| `tailingFooter` | `ReactNode` | — | Konten footer di sebelah kanan |

Varian siap pakai menambahkan:

| Varian | Prop | Tipe |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (wajib), `no` | `(ev, $model, context) => void` |

`HxAlertProps` menghilangkan `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, dan `children` dari prop overlay. `width` diterima oleh tipe tetapi selalu dipaksa menjadi `"sm"`. Klik backdrop dan Escape tidak menutup alert.

## Pemetaan Tipe

| `kind` | Ikon | Warna | Tombol |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (biru) | tidak ada pada `HxAlert` biasa; OK pada `HxInfoAlert` |
| `'success'` | `Success` | `success` (hijau) | OK pada `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (oranye) | OK pada `HxWarnAlert` |
| `'error'` | `Error` | `danger` (merah) | OK pada `HxErrorAlert` |
| `'question'` | `Question` | `info` (biru) | Ya / Tidak pada `HxQuestionAlert` |

## Konfirmasi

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
