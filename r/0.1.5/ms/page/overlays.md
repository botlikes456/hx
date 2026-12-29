# Tindanan

Nod tindanan menerangkan templat `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` dan `HxToast`. Ia tidak kelihatan sehingga ditunjukkan. Setiap templat didaftarkan dengan id rentetan unik; `validatePage` melaporkan id pendua.

## Templat dan Pengendali Bernama

- Pembina terus mengambil `id` eksplisit: `dialog({id: 'edit', ...}, children)`.
- Singkatan pengendali bernama menetapkan id kepada nama kaedah: `dialog.edit(options, children?)` mendaftarkan id `'edit'`, `drawer.filters(...)` mendaftarkan `'filters'` dan `overlay.detail(...)` mendaftarkan `'detail'`.
- Pengendali makluman dan toast asas berfungsi dengan cara yang sama: `alert.confirm(...)` dan `toast.notice(...)` mendaftarkan nama kaedah tersebut.
- Pengendali makluman dan toast praset menggunakan kaedah bersarang: `alert.question.deleteConfirm(...)` mendaftarkan id `'deleteConfirm'`, `toast.info.infoToast(...)` mendaftarkan id `'infoToast'`. Mengalias praset mengekalkan tingkah laku: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Panggilan praset terus (contohnya `alert.question({...})` atau `toast.success({...})`) masih memerlukan `id` unik eksplisit supaya berbilang contoh tidak pernah bertembung.

Cetuskan templat daripada pengendali peristiwa, yang argumen ketiganya ialah `HxContext`:

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` merender templat dan menghantar `model` kepada kandungannya. Model diselitkan ke dalam kandungan, jadi nod halaman dalam tindanan boleh mengetepikan `$model` dan mengikat `$field` relatif kepada model yang ditunjukkan.
- Sembunyikan dari luar dengan `context.overlay.hide(instanceHandle, callback?)` menggunakan pengendali contoh asli yang dihantar kepada panggilan balik show.
- Untuk tindakan tutup yang dirender dalam kandungan tindanan, import `findClosestHxOverlayInstance` daripada `@hxbl/components` dan panggil `findClosestHxOverlayInstance(context)?.hide(...)`. Ia menelusuri hierarki konteks ke contoh tindanan terdekat, jadi ia hanya berfungsi dalam kandungan tindanan dan mengembalikan `undefined` di luar tindanan; jangan gunakannya sebagai pengganti umum untuk pengendali contoh asli.

Nod tindanan menerima kumpulan DOM dan `$tooltip` di mana kandungan yang dirender menyokongnya, dan `$model` tersedia pada nod templat. Ia tidak mewarisi token saiz/jarak `HxCommonProps`.

## `overlay`

Pembina: `overlay({id, role, ...options}, children?)` atau `overlay.<handle>({role, ...options}, children?)`. `id` dan `role` diperlukan pada kilang asas; singkatan pengendali membekalkan `id`.

Templat tindanan asas dengan peranan eksplisit. Medan:

| Pilihan | Jenis | Penerangan |
| --- | --- | --- |
| `id` | `string` | Id templat unik yang diperlukan pada panggilan terus. |
| `role` | `HxOverlayRole` | Peranan yang diperlukan: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Token lebar tindanan. |
| `maxHeight` | `HxSize` | Token tinggi maksimum tindanan. |
| `autoGrabFocus` | `boolean` | Ambil fokus apabila dibuka. |
| `zIndex` | `number` | Susunan tindanan portal. |
| `hideOnClickBackdrop` | `boolean` | Tutup apabila mengklik latar belakang. |
| `hideOnEscape` | `boolean` | Tutup pada Escape. |
| `tabTrap` | `boolean` | Perangkap fokus papan kekunci dalam tindanan. |

Anak menerima kandungan halaman dan menerima model yang ditunjukkan. Kumpulan DOM dan `$tooltip` terpakai pada bekas kandungan tindanan.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Pembina: `dialog({id, ...options}, children?)` atau `dialog.<handle>({...options}, children?)`. `id` diperlukan pada panggilan terus.

Templat dialog modal dengan peranan `"dialog"`. Ia merender `HxDialog` dan menerima `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` dan `tabTrap`. Anak menerima model yang ditunjukkan; kumpulan DOM dan `$tooltip` terpakai pada bekas kandungan dialog.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Pembina: `drawer({id, position?, ...options}, children?)` atau `drawer.<handle>({position?, ...options}, children?)`. `id` diperlukan pada panggilan terus.

Templat drawer tepi yang dirender dengan `HxDrawer`. Ia menerima medan paparan yang sama seperti `dialog` campur `position`:

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Tepi drawer. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Pembina: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, praset `alert.<preset>({id, message, ...options})` dan pengendali praset `alert.<preset>.<handle>({message, ...options})`.

Templat tindanan makluman: `HxAlert` asas atau varian `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` dan `HxQuestionAlert` siap bina. Praset ialah `info`, `success`, `warn`, `error` dan `question`. Panggilan terus memerlukan `id`; kaedah pengendali asas dan praset bernama menggunakan nama kaedah sebagai id.

| Pilihan | Jenis | Penerangan |
| --- | --- | --- |
| `id` | `string` | Id unik yang diperlukan pada panggilan terus. |
| `kind` | `HxCalloutKind \| kandungan halaman` | Jenis praset atau ikon tersuai; diperlukan pada kilang asas. |
| `message` | kandungan halaman | Mesej utama yang diperlukan. |
| `leadingFooter`, `tailingFooter` | kandungan halaman | Butang pengaki tersuai; kilang asas sahaja. |
| `confirm` | fungsi | Panggilan balik OK pada praset `info`, `success`, `warn` dan `error`. |
| `yes` | fungsi | Panggilan balik sahkan yang diperlukan pada `alert.question`. |
| `no` | fungsi | Panggilan balik batal pilihan pada `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | medan paparan tindanan | Pilihan saiz, fokus dan susunan. |

Penutupan makluman menggunakan semantik komponen: makluman tidak ditutup pada latar belakang atau Escape. Varian praset menggantikan pengaki binaan tangan. Gunakan `alert.question` untuk pengesahan.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Pembina: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, praset `toast.<preset>({id, message, ...options})` dan pengendali praset `toast.<preset>.<handle>({message, ...options})`.

Templat pemberitahuan toast: `HxToast` asas atau varian `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` dan `HxErrorToast` siap bina. Praset ialah `info`, `success`, `question`, `warn` dan `error`. Panggilan terus memerlukan `id`; kaedah pengendali menggunakan nama kaedah sebagai id.

| Pilihan | Jenis | Lalai | Penerangan |
| --- | --- | --- | --- |
| `id` | `string` | diperlukan pada panggilan terus | Id unik. |
| `type` | `HxCalloutKind \| kandungan halaman` | — | Jenis praset atau ikon tersuai pada kilang asas. |
| `message` | kandungan halaman | — | Mesej yang diperlukan. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Sudut toast. |
| `dismissDelay` | `boolean \| number` | — | Togol auto-tutup atau lengah. |
| `onDismissed` | fungsi | — | Panggilan balik tutup. |
| `leadingFooter`, `tailingFooter` | kandungan halaman | — | Pengaki tersuai; kilang asas sahaja. |
| `zIndex` | `number` | — | Susunan tindanan portal. |

Toast praset merender butang Tutup. `info`, `success`, `question` dan `warn` auto-tutup secara lalai; `error` kekal terbuka. Toast tidak menyokong prop susun atur biasa.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast tiada medan `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Lihat [Overlay](/components/overlay), [Alert](/components/alert) dan [Toast](/components/toast).

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
