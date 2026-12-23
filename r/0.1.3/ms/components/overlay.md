# Overlay

## Penggunaan Asas

Komponen overlay asas — sistem modal/drawer/toast berasaskan portal. Kandungan dipaparkan ke dalam `document.body` melalui akar portal. Biasanya digunakan melalui komponen peringkat lebih tinggi (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Overlay memerlukan `HxOverlayProvider` dalam pokok; `HxRoot` sudah menyertakannya. Setiap overlay ialah **templat**: `id` diperlukan, komponen tidak memaparkan apa-apa sehingga `useHxOverlay().show(id, $model)` dipanggil, dan id yang sama boleh ditunjukkan berulang kali untuk menghasilkan instans serentak. Kedudukan dan animasi slaid masuk menggunakan sifat logik, jadi dalam arah RTL drawer dan toast dicerminkan ke tepi bertentangan.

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `id` | `string` | — | **Wajib.** Id templat yang digunakan oleh `show()` |
| `role` | `HxOverlayRole` | — | Jenis overlay (lihat di bawah) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Lebar kandungan |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Tinggi maksimum kandungan |
| `zIndex` | `number` | `1000` | CSS z-index. Lalai (dan nilai yang ditetapkan melalui `configHxOverlay`) dihadkan kepada sekurang-kurangnya `10`; prop `zIndex` setiap instans digunakan sebagaimana adanya |
| `hideOnClickBackdrop` | `boolean` | konfigurasi (`false`) | Tutup overlay apabila latar belakang diklik |
| `hideOnEscape` | `boolean` | konfigurasi (`false`) | Tutup overlay apabila kekunci Escape ditekan |
| `autoGrabFocus` | `boolean` | `true` | Semasa dibuka, fokus `[data-hx-first-element]` (atau elemen pertama yang boleh difokus); kembali kepada bekas kandungan apabila tiada elemen yang boleh difokus |
| `tabTrap` | `boolean` | `true` | Kekalkan kitaran `Tab` / `Shift+Tab` di dalam overlay |

## Papar dan Sembunyi Secara Program

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- Callback show berjalan **sekali**, selepas instans dipasang dan portalnya wujud dalam DOM, tetapi sebelum animasi buka selesai.
- `hide(handle, callback)` diterima sebaik sahaja overlay berada di skrin. Callback menerima `accepted: boolean` — `true` hanya untuk hide yang benar-benar memulakan keluar; hide yang dikeluarkan semasa bingkai pemasangan (contohnya dari dalam callback show) ditolak dengan amaran konsol dan `accepted` ialah `false`. Sahkan data **sebelum** memanggil `show()` dan bukannya membuka lalu terus menutup.
- Dalam kandungan overlay, `useHxOverlayInstance().hide(callback)` mengikut peraturan yang sama; dari mana-mana konteks hx ia juga boleh dicapai sebagai `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Hantar `AnyUtils.noop` (dieksport daripada pakej) apabila hasilnya tidak diperlukan.

## Fokus dan Papan Kekunci

Overlay yang terbuka memiliki papan kekunci:

- Bekas kandungan dan latar belakang boleh difokus secara program (`tabindex="-1"`), jadi mengklik kawasan kosong mengekalkan fokus di dalam overlay.
- `Escape` menutup overlay (apabila `hideOnEscape` dihidupkan) sama ada fokus berada pada kandungan, latar belakang, atau mana-mana kawalan di dalam.
- **Akar portal** melaksanakan perangkap `Tab` / `Shift+Tab` (bukan bekas kandungan). Dari latar belakang, ia masuk pada `[data-hx-first-element]` (atau elemen pertama yang boleh difokus) ke hadapan, dan pada elemen terakhir yang boleh difokus ke belakang.
- Semasa ditutup, fokus kembali kepada elemen yang difokus ketika overlay dibuka, dengan syarat ia masih dalam dokumen. `HxToast` tidak melakukan pemulihan sedemikian.
- `HxToast` tidak menggunakan kedua-duanya (`autoGrabFocus={false} tabTrap={false}`).

## Nilai Role

| Role | Tingkah laku |
|------|----------|
| `'alert'` | Modal di tengah dengan latar belakang |
| `'dialog'` | Modal di tengah dengan latar belakang |
| `'drawer-left'` | Masuk dari kiri melalui slaid |
| `'drawer-right'` | Masuk dari kanan melalui slaid |
| `'drawer-top'` | Masuk dari atas melalui slaid |
| `'drawer-bottom'` | Masuk dari bawah melalui slaid |
| `'toast-tl'` | Tetap, sudut kiri atas |
| `'toast-tr'` | Tetap, sudut kanan atas |
| `'toast-bl'` | Tetap, sudut kiri bawah |
| `'toast-br'` | Tetap, sudut kanan bawah |

## Komponen Pembalut

| Komponen | Role ditulis | Prop tambahan |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | dipetakan daripada `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (lalai `'right'`, atau `drawerPosition` daripada konfigurasi) |

Prop `HxDialog` / `HxDrawer` tidak menyertakan `role`.

## Sub-Komponen

| Komponen | Role |
|-----------|------|
| `HxOverlayBackdrop` | Latar belakang dengan peralihan beranimasi; memiliki penguncian skrol badan (dilangkau untuk role toast) |
| `HxOverlayContent` | Bekas kandungan; melaksanakan auto-fokus dan pemulihan fokus |
| `HxOverlayPortal` | Memaparkan satu instans overlay ke `document.body` |
| `HxOverlayPortalRoot` | Destinasi portal setiap instans; juga memiliki perangkap tab |
| `HxOverlayInternalContextProvider` | Konteks peringkat instans: `hide`, `hideComplete`, `onHide` / `offHide` |

State kitaran hayat yang boleh diperhatikan ditulis ke `data-hx-overlay-state` pada latar belakang: `hidden → prepare → active → hide`. Tiada eksport `HxOverlayInternalProvider` dan tiada mesin state `entering → entered → exiting → exited`.

## Peristiwa DOM Asli

Komponen latar belakang dan kandungan hanya menerima prop atribut data, bukan pengendali peristiwa standard. Tingkah laku overlay dikawal melalui prop; `HxToast` tambahan menerima `onDismissed`.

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

## Kandungan Tersuai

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
