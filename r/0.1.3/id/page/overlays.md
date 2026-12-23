# Overlay

Node overlay mendeskripsikan templat `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert`, dan `HxToast`. Node ini tidak terlihat sampai ditampilkan. Setiap templat didaftarkan dengan id string yang unik; `validatePage` melaporkan id duplikat.

## Templat dan Handle Bernama

- Konstruktor langsung menerima `id` eksplisit: `dialog({id: 'edit', ...}, children)`.
- Shorthand handle bernama menetapkan id ke nama metode: `dialog.edit(options, children?)` mendaftarkan id `'edit'`, `drawer.filters(...)` mendaftarkan `'filters'`, dan `overlay.detail(...)` mendaftarkan `'detail'`.
- Handle alert dan toast dasar bekerja dengan cara yang sama: `alert.confirm(...)` dan `toast.notice(...)` mendaftarkan nama metode tersebut.
- Handle alert dan toast preset menggunakan metode bersarang: `alert.question.deleteConfirm(...)` mendaftarkan id `'deleteConfirm'`, `toast.info.infoToast(...)` mendaftarkan id `'infoToast'`. Aliasing preset mempertahankan perilakunya: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Pemanggilan preset langsung (misalnya `alert.question({...})` atau `toast.success({...})`) tetap memerlukan `id` unik eksplisit agar beberapa instance tidak pernah bentrok.

Pemicu templat dari handler event, yang argumen ketiganya adalah `HxContext`:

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

- `context.overlay.show(id, model)` merender templat dan meneruskan `model` ke kontennya. Model disisipkan ke konten, sehingga node halaman di dalam overlay dapat menghilangkan `$model` dan mengikat `$field` relatif terhadap model yang ditampilkan.
- Sembunyikan dari luar dengan `context.overlay.hide(instanceHandle, callback?)` menggunakan handle instance native yang diberikan ke callback show.
- Untuk aksi tutup yang dirender di dalam konten overlay, impor `findClosestHxOverlayInstance` dari `@hxbl/components` dan panggil `findClosestHxOverlayInstance(context)?.hide(...)`. Fungsi ini menelusuri hierarki context ke instance overlay terdekat, sehingga hanya bekerja di dalam konten overlay dan mengembalikan `undefined` di luar overlay; jangan gunakan sebagai pengganti umum untuk handle instance native.

Node overlay menerima grup DOM dan `$tooltip` di tempat konten yang direndernya mendukung, dan `$model` tersedia pada node templat. Node overlay tidak mewarisi token ukuran/spasi `HxCommonProps`.

## `overlay`

Konstruktor: `overlay({id, role, ...options}, children?)` atau `overlay.<handle>({role, ...options}, children?)`. `id` dan `role` wajib pada pabrik dasar; shorthand handle menyuplai `id`.

Templat overlay dasar dengan role eksplisit. Field:

| Opsi | Tipe | Deskripsi |
| --- | --- | --- |
| `id` | `string` | Id templat unik yang wajib pada pemanggilan langsung. |
| `role` | `HxOverlayRole` | Role wajib: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Token lebar overlay. |
| `maxHeight` | `HxSize` | Token tinggi maksimum overlay. |
| `autoGrabFocus` | `boolean` | Ambil fokus saat dibuka. |
| `zIndex` | `number` | Urutan stack portal. |
| `hideOnClickBackdrop` | `boolean` | Tutup saat backdrop diklik. |
| `hideOnEscape` | `boolean` | Tutup saat Escape. |
| `tabTrap` | `boolean` | Perangkap fokus keyboard di dalam overlay. |

Anak menerima konten halaman dan menerima model yang ditampilkan. Grup DOM dan `$tooltip` berlaku untuk kontainer konten overlay.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Konstruktor: `dialog({id, ...options}, children?)` atau `dialog.<handle>({...options}, children?)`. `id` wajib pada pemanggilan langsung.

Templat dialog modal dengan role `"dialog"`. Merender `HxDialog` dan menerima `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape`, dan `tabTrap`. Anak menerima model yang ditampilkan; grup DOM dan `$tooltip` berlaku untuk kontainer konten dialog.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Konstruktor: `drawer({id, position?, ...options}, children?)` atau `drawer.<handle>({position?, ...options}, children?)`. `id` wajib pada pemanggilan langsung.

Templat laci tepi yang dirender dengan `HxDrawer`. Menerima field tampilan yang sama dengan `dialog` ditambah `position`:

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Tepi laci. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Konstruktor: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, preset `alert.<preset>({id, message, ...options})`, dan handle preset `alert.<preset>.<handle>({message, ...options})`.

Templat overlay alert: `HxAlert` dasar atau varian siap pakai `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert`, dan `HxQuestionAlert`. Presetnya adalah `info`, `success`, `warn`, `error`, dan `question`. Pemanggilan langsung memerlukan `id`; metode handle dasar dan preset bernama menggunakan nama metode sebagai id.

| Opsi | Tipe | Deskripsi |
| --- | --- | --- |
| `id` | `string` | Id unik yang wajib pada pemanggilan langsung. |
| `kind` | `HxCalloutKind \| page content` | Kind preset atau ikon kustom; wajib pada pabrik dasar. |
| `message` | konten halaman | Pesan utama yang wajib. |
| `leadingFooter`, `tailingFooter` | konten halaman | Tombol footer kustom; hanya pada pabrik dasar. |
| `confirm` | fungsi | Callback OK pada preset `info`, `success`, `warn`, dan `error`. |
| `yes` | fungsi | Callback konfirmasi yang wajib pada `alert.question`. |
| `no` | fungsi | Callback pembatalan opsional pada `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | field tampilan overlay | Opsi ukuran, fokus, dan stack. |

Penutupan alert menggunakan semantik komponen: alert tidak menutup saat backdrop diklik atau Escape. Varian preset menggantikan footer yang dibuat manual. Gunakan `alert.question` untuk konfirmasi.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Konstruktor: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, preset `toast.<preset>({id, message, ...options})`, dan handle preset `toast.<preset>.<handle>({message, ...options})`.

Templat notifikasi toast: `HxToast` dasar atau varian siap pakai `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast`, dan `HxErrorToast`. Presetnya adalah `info`, `success`, `question`, `warn`, dan `error`. Pemanggilan langsung memerlukan `id`; metode handle menggunakan nama metode sebagai id.

| Opsi | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `id` | `string` | wajib pada pemanggilan langsung | Id unik. |
| `type` | `HxCalloutKind \| page content` | — | Tipe preset atau ikon kustom pada pabrik dasar. |
| `message` | konten halaman | — | Pesan yang wajib. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Sudut toast. |
| `dismissDelay` | `boolean \| number` | — | Toggle atau jeda tutup otomatis. |
| `onDismissed` | fungsi | — | Callback penutupan. |
| `leadingFooter`, `tailingFooter` | konten halaman | — | Footer kustom; hanya pada pabrik dasar. |
| `zIndex` | `number` | — | Urutan stack portal. |

Toast preset merender tombol Dismiss. `info`, `success`, `question`, dan `warn` menutup otomatis secara default; `error` tetap terbuka. Toast tidak mendukung prop tata letak umum.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast tidak memiliki field `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Lihat [Overlay](/components/overlay), [Alert](/components/alert), dan [Toast](/components/toast).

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
