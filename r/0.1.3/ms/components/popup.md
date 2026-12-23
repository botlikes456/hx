# Popup

## Penggunaan Asas

Overlay popup berlabuh yang diposisikan relatif kepada elemen pencetus. Titik masuk awam ialah `HxPopupProvider`: ia menerima pencetus melalui prop `trigger` dan badan popup sebagai `children`. `HxPopup` sendiri tidak dieksport daripada barrel pakej, jadi jangan paparkannya secara langsung.

Mengesan sempadan viewport secara automatik — mengutamakan bawah, kembali ke atas. Hantar `position` / `alignTo` untuk memaksa penempatan. Dalam RTL, penjajaran sebaris dicerminkan.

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Wajib.** Elemen pencetus |
| `children` | `ReactNode` | — | **Wajib.** Kandungan popup |
| `sameWidthAtMinimum` | `boolean` | — | **Wajib.** Lebar minimum popup mengikut lebar pencetus; apabila `false`, pilihan render `minWidth` diabaikan |
| `zIndex` | `number` | `2000` | CSS z-index, dihadkan kepada sekurang-kurangnya `20` |
| `gapToEdge` | `number` | `5` | Jurang minimum antara popup dan tepi **viewport** (px), dihadkan kepada sekurang-kurangnya `2` |
| `steady` | `ReactNode` | — | Anak keadaan mantap yang kekal walaupun popup ditutup (contohnya pemuat data) |

Atribut data (selain `data-hx-popup` / `data-hx-popup-state`) dihantar terus ke akar popup.

## Pilihan Render (HxPopupRenderOptions)

Dihantar kepada `show()` / `relayout()`. Mewarisi `HxRectRange`.

| Pilihan | Jenis | Lalai | Keterangan |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | auto | Paksa popup di atas / di bawah pencetus |
| `alignTo` | `'left' \| 'right'` | auto | Paksa penjajaran mendatar terhadap pencetus. Logik: `left` bermaksud sebaris-mula, jadi ia dicerminkan dalam RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Kekangan saiz. `minWidth` hanya terpakai apabila `sameWidthAtMinimum` penyedia ialah `true` |

## Pemaparan Portal Tertunda

Portal popup hanya dipaparkan ke DOM apabila popup ditunjukkan. Apabila tersembunyi, tiada nod DOM portal wujud. Gunakan `steady` untuk komponen yang mesti kekal dipasang tanpa mengira keterlihatan (contohnya `HxSelectOptionsHolder`).

## Mesin State Kitaran Hayat

```
hidden → prepare → prepared → active → hide → hidden
```

Langkah `hide → hidden` dipacu oleh peralihan tutup. Sandaran berasaskan masa sentiasa melengkapkan langkah itu, jadi popup yang peralihannya tidak pernah dicetuskan tidak akan tersangkut dalam `hide`.

## Hook

`useHxPopup()` — boleh diakses dalam kandungan popup:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` menutup popup; `relayout(triggerEl, options)` mengira semula kedudukannya; `show(triggerEl, options)` memerlukan elemen pencetus. `isVisible(callback)` menjawab secara segerak daripada state kitaran hayat portal.

## Tingkah Laku Pencetus Terletak dalam `usePopupVisibleRef`

Popup **tidak** memasang pengesanan klik luar/fokus atau relayout skrol/resize nenek moyang dengan sendirinya. Pencetus tersuai mesti menggunakan `usePopupVisibleRef` untuk perkara itu; jika tidak, popup kekal terbuka.

Popup bersarang dikira sebagai di dalam: `HxPopupProvider` yang dipaparkan dalam kandungan popup ini mendaftarkan elemen popupnya dengan nenek moyang terdekat, jadi mengklik pilihan `HxSelect` (atau mana-mana kawalan lain yang mempunyai popup) dalam kandungan tidak menutup popup luar. Popup adik-beradik kekal bebas dan masih menutup satu sama lain.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Lihat [Hooks](/components/hooks#usepopupvisibleref).

## Peristiwa DOM Asli

`HxPopup` hanya menerima prop atribut data (tambah prop saiz yang disenaraikan di atas), bukan pengendali peristiwa DOM standard. Lampirkan pengendali pada pencetus atau pada elemen dalam kandungan popup.

## Konfigurasi Global

| Tetapan | Jenis | Lalai | Keterangan |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | z-index asas lapisan popup, minimum `20` |
| `gapToEdge` | `number` | `5` | Jurang minimum antara popup dan tepi viewport (px), minimum `2` |
| `showAnimationTime` | `number` | `200` | Masa tunggu sandaran dalam ms semasa menunjukkan. Digunakan hanya apabila tiada peralihan atau animasi diisytiharkan |
| `closeAnimationTime` | `number` | `50` | Masa tunggu sandaran dalam ms semasa menutup |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Pencetus Tersuai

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
