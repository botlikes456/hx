# Overlay

## Penggunaan Dasar

Komponen overlay dasar — sistem modal/laci/toast berbasis portal. Konten dirender ke `document.body` melalui root portal. Biasanya dikonsumsi melalui komponen tingkat lebih tinggi (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Overlay memerlukan `HxOverlayProvider` di pohon; `HxRoot` sudah menyertakannya. Setiap overlay adalah **templat**: `id` wajib, komponen tidak merender apa pun sampai `useHxOverlay().show(id, $model)` dipanggil, dan id yang sama dapat ditampilkan berulang kali untuk menghasilkan instance simultan. Penempatan dan animasi slide-in menggunakan properti logis, sehingga dalam arah RTL laci dan toast dicerminkan ke tepi berlawanan.

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `id` | `string` | — | **Wajib.** Id templat yang digunakan oleh `show()` |
| `role` | `HxOverlayRole` | — | Tipe overlay (lihat di bawah) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Lebar konten |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Tinggi maksimum konten |
| `zIndex` | `number` | `1000` | CSS z-index. Default (dan nilai yang diatur melalui `configHxOverlay`) dijepit minimal `10`; prop `zIndex` per instance digunakan apa adanya |
| `hideOnClickBackdrop` | `boolean` | konfigurasi (`false`) | Tutup overlay saat backdrop diklik |
| `hideOnEscape` | `boolean` | konfigurasi (`false`) | Tutup overlay saat tombol Escape |
| `autoGrabFocus` | `boolean` | `true` | Saat dibuka, fokuskan `[data-hx-first-element]` (atau elemen pertama yang dapat difokuskan); cadangkan ke kontainer konten saat tidak ada yang dapat difokuskan |
| `tabTrap` | `boolean` | `true` | Jaga `Tab` / `Shift+Tab` berputar di dalam overlay |

## Tampil dan Sembunyi Terprogram

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- Callback show berjalan **sekali**, setelah instance ter-mount dan portalnya ada di DOM, tetapi sebelum animasi buka selesai.
- `hide(handle, callback)` diterima setelah overlay berada di layar. Callback menerima `accepted: boolean` — `true` hanya untuk hide yang benar-benar memulai keluar; hide yang dikeluarkan selama frame mounting (misalnya dari dalam callback show) ditolak dengan peringatan konsol dan `accepted` bernilai `false`. Validasi data **sebelum** memanggil `show()` alih-alih membuka lalu segera menutup.
- Di dalam konten overlay, `useHxOverlayInstance().hide(callback)` mengikuti aturan yang sama; dari context hx mana pun, juga dapat dijangkau sebagai `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Berikan `AnyUtils.noop` (diekspor dari paket) bila hasilnya tidak dibutuhkan.

## Fokus dan Keyboard

Overlay yang terbuka memiliki keyboard:

- Kontainer konten dan backdrop dapat difokuskan secara programatis (`tabindex="-1"`), sehingga mengklik area kosong menjaga fokus di dalam overlay.
- `Escape` menutup overlay (saat `hideOnEscape` aktif) apakah fokus ada di konten, backdrop, atau kontrol mana pun di dalam.
- **Root portal** menerapkan perangkap `Tab` / `Shift+Tab` (bukan kontainer konten). Dari backdrop, fokus masuk ke `[data-hx-first-element]` (atau elemen pertama yang dapat difokuskan) ke depan, dan ke elemen terakhir yang dapat difokuskan ke belakang.
- Saat ditutup, fokus kembali ke elemen yang terfokus saat overlay dibuka, asalkan masih ada di dokumen. `HxToast` tidak melakukan pemulihan tersebut.
- `HxToast` mengecualikan keduanya (`autoGrabFocus={false} tabTrap={false}`).

## Nilai Role

| Role | Perilaku |
|------|----------|
| `'alert'` | Modal terpusat dengan backdrop |
| `'dialog'` | Modal terpusat dengan backdrop |
| `'drawer-left'` | Meluncur masuk dari kiri |
| `'drawer-right'` | Meluncur masuk dari kanan |
| `'drawer-top'` | Meluncur masuk dari atas |
| `'drawer-bottom'` | Meluncur masuk dari bawah |
| `'toast-tl'` | Tetap, sudut kiri atas |
| `'toast-tr'` | Tetap, sudut kanan atas |
| `'toast-bl'` | Tetap, sudut kiri bawah |
| `'toast-br'` | Tetap, sudut kanan bawah |

## Komponen Pembungkus

| Komponen | Role yang ditulis | Prop tambahan |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | dipetakan dari `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (default `'right'`, atau `drawerPosition` dari konfigurasi) |

Prop `HxDialog` / `HxDrawer` menghilangkan `role`.

## Sub-Komponen

| Komponen | Role |
|-----------|------|
| `HxOverlayBackdrop` | Backdrop dengan transisi beranimasi; memiliki penguncian scroll body (dilewati untuk role toast) |
| `HxOverlayContent` | Kontainer konten; melakukan auto-focus dan pemulihan fokus |
| `HxOverlayPortal` | Merender satu instance overlay ke `document.body` |
| `HxOverlayPortalRoot` | Tujuan portal per instance; juga memiliki perangkap tab |
| `HxOverlayInternalContextProvider` | Context tingkat instance: `hide`, `hideComplete`, `onHide` / `offHide` |

State siklus hidup yang dapat diamati ditulis ke `data-hx-overlay-state` pada backdrop: `hidden → prepare → active → hide`. Tidak ada ekspor `HxOverlayInternalProvider` dan tidak ada mesin state `entering → entered → exiting → exited`.

## Event DOM Native

Komponen backdrop dan konten hanya menerima prop data-attribute, bukan handler event standar. Perilaku overlay dikendalikan melalui prop; `HxToast` tambahan menerima `onDismissed`.

## Konfigurasi Global

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## Konten Kustom

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
