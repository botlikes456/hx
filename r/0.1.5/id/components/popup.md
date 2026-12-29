# Popup

## Penggunaan Dasar

Overlay popup berjangkar yang diposisikan relatif terhadap elemen pemicu. Titik masuk publiknya adalah `HxPopupProvider`: ia menerima pemicu melalui prop `trigger` dan body popup sebagai `children`. `HxPopup` sendiri tidak diekspor dari barrel paket, jadi jangan merendernya langsung.

Mendeteksi batas viewport secara otomatis — lebih memilih di bawah, cadangannya di atas. Berikan `position` / `alignTo` untuk memaksa penempatan. Dalam RTL, perataan inline dicerminkan.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Wajib.** Elemen pemicu |
| `children` | `ReactNode` | — | **Wajib.** Konten popup |
| `sameWidthAtMinimum` | `boolean` | — | **Wajib.** Lebar minimum popup mengikuti lebar pemicu; bila `false`, opsi render `minWidth` diabaikan |
| `zIndex` | `number` | `2000` | CSS z-index, dijepit minimal `20` |
| `gapToEdge` | `number` | `5` | Jarak minimum antara popup dan tepi **viewport** (px), dijepit minimal `2` |
| `steady` | `ReactNode` | — | Children steady-state yang bertahan meskipun popup tertutup (misalnya pemuat data) |

Data attribute (selain `data-hx-popup` / `data-hx-popup-state`) diteruskan ke root popup.

## Opsi Render (HxPopupRenderOptions)

Diteruskan ke `show()` / `relayout()`. Memperluas `HxRectRange`.

| Opsi | Tipe | Default | Deskripsi |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | otomatis | Paksa popup di atas / di bawah pemicu |
| `alignTo` | `'left' \| 'right'` | otomatis | Paksa perataan horizontal terhadap pemicu. Logis: `left` berarti inline-start, sehingga dicerminkan pada RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Batasan ukuran. `minWidth` hanya berlaku bila `sameWidthAtMinimum` milik provider bernilai `true` |

## Rendering Portal Tertunda

Portal popup hanya dirender ke DOM saat popup ditampilkan. Saat tersembunyi, tidak ada node DOM portal. Gunakan `steady` untuk komponen yang harus tetap ter-mount terlepas dari visibilitas (misalnya `HxSelectOptionsHolder`).

## Mesin State Siklus Hidup

```
hidden → prepare → prepared → active → hide → hidden
```

Langkah `hide → hidden` digerakkan oleh transisi tutup. Fallback berbasis waktu selalu menyelesaikan langkah tersebut, sehingga popup yang transisinya tidak pernah terpancar tidak pernah macet di `hide`.

## Hook

`useHxPopup()` — dapat diakses di dalam konten popup:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` menutup popup; `relayout(triggerEl, options)` menghitung ulang posisinya; `show(triggerEl, options)` memerlukan elemen pemicu. `isVisible(callback)` menjawab secara sinkron dari state siklus hidup portal.

## Perilaku Pemicu Ada di `usePopupVisibleRef`

Popup **tidak** memasang deteksi outside-click/focus atau relayout scroll/resize leluhur dengan sendirinya. Pemicu kustom harus menggunakan `usePopupVisibleRef` untuk itu; jika tidak, popup tetap terbuka.

Popup bersarang dianggap berada di dalam: `HxPopupProvider` yang dirender di konten popup ini mendaftarkan elemen popupnya ke leluhur terdekat, sehingga mengklik opsi `HxSelect` (atau kontrol lain yang memiliki popup) di dalam konten tidak menutup popup luar. Popup saudara tetap independen dan tetap menutup satu sama lain.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Lihat [Hooks](/components/hooks#usepopupvisibleref).

## Event DOM Native

`HxPopup` hanya menerima prop data-attribute (plus prop ukuran yang tercantum di atas), bukan handler event DOM standar. Lampirkan handler ke pemicu atau ke elemen di dalam konten popup.

## Konfigurasi Global

| Pengaturan | Tipe | Default | Deskripsi |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | z-index dasar lapisan popup, minimum `20` |
| `gapToEdge` | `number` | `5` | Jarak minimum antara popup dan tepi viewport (px), minimum `2` |
| `showAnimationTime` | `number` | `200` | Waktu tunggu fallback dalam ms saat menampilkan. Hanya digunakan bila tidak ada transisi atau animasi yang dideklarasikan |
| `closeAnimationTime` | `number` | `50` | Waktu tunggu fallback dalam ms saat menutup |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Pemicu Kustom

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
