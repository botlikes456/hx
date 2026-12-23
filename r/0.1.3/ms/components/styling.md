# Sistem Penggayaan

Gaya hx ialah custom properties CSS biasa, disusun sebagai token, slot per-elemen dan state dipacu atribut data. Tiada CSS-in-JS, tiada penjanaan gaya semasa runtime dan tiada API nama class: permukaan penggayaan awam komponen ialah **atribut datanya** serta **custom properties yang dibacanya**.

Halaman ini menerangkan mekanismenya. Untuk nilai warna dan fail tema, lihat [Tema](/components/theming).

---

## Lata dan Skop

Setiap helaian gaya dalam pustaka diimport di dalam lapisan lata:

```css
@layer hx;
```

Di dalam lapisan tersebut, `src/styles/` dibahagikan kepada empat bahagian:

| Bahagian | Peranan |
|------|------|
| `variables/` | Token reka bentuk yang diisytiharkan pada `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Peraturan slot per-elemen yang dikongsi oleh setiap komponen (color, background, border, padding, margin, gap, width, height, transition, visibility) |
| `components/<name>/` | Modul per-komponen (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Reset berskop untuk kedua-dua akar, tambah reset halaman pilihan yang didayakan oleh `data-hx-reset-styles` |

Kerana pustaka berada dalam `@layer hx`, mana-mana peraturan aplikasi **tanpa lapisan** mengatasi mana-mana peraturan hx tanpa helah kekhususan atau `!important`. Jika aplikasi anda juga menggunakan lapisan, isytiharkannya selepas `hx` untuk mendapat hasil yang sama.

Tiada apa-apa di luar `div[data-hx-root]` dan `div[data-hx-portal-root]` digayakan oleh pustaka, dan portal ditentukan temanya bersama akar.

---

## Token

Semua keputusan reka bentuk ialah token. Ia ialah custom properties biasa yang diisytiharkan pada kedua-dua akar, jadi ia diwarisi di mana-mana dan boleh dibaca atau ditimpa dari mana-mana nenek moyang.

| Kumpulan | Contoh |
|-------|----------|
| Warna tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Permukaan | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Teks | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Sempadan dan jejari | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Jarak | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Saiz | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Tipografi | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Pergerakan | `--hx-transition-*`, `--hx-animation-*` |
| Overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Token terbitan mengikut inputnya secara automatik: `--hx-border-color-hover` ditakrifkan sebagai `var(--hx-border-color-hover-primary)`, dan warna sempadan disabled/readonly dicampur daripada `--hx-border-color` dan `--hx-text-color-disabled` semasa runtime.

---

## Slot: `--hx-*-this` dan `--hx-*-this-default`

Setiap elemen yang mengambil bahagian dalam slot penggayaan memperoleh slot daripada tiga peringkat, diperiksa dalam susunan ini:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — **timpaan pengguna**. Tetapkannya pada elemen (sebaris atau melalui class) untuk menimpa satu elemen tanpa menyentuh CSS komponen.
2. `--hx-color-this-default` — **lalai komponen**. Ditetapkan oleh peraturan komponen itu sendiri; inilah yang menjadikan butang `primary` berwarna biru.
3. Sandaran — `revert` untuk color (warisan), `transparent` untuk background, `0` untuk jarak, dan seterusnya.

Corak yang sama wujud untuk background (`--hx-bg-color-this`), color sempadan (`--hx-border-color-this`), padding, margin, gap, width, height, radius sempadan, lebar sempadan, transition dan display. Bahagian dalaman seperti ikon menggunakan slot saiz.

Dua akibat yang patut diingat:

- Varian komponen hanyalah peraturan yang menetapkan `-this-default`; menimpa `-this` pada elemen menang tanpa mengira varian.
- State disabled menggunakan pasangannya sendiri, `--hx-color-disabled-this` / `-default`, jadi melumpuhkan elemen tidak pernah kehilangan warna yang didayakan.

---

## State Berasal daripada Atribut Data

Props disusun menjadi atribut `data-hx-*` oleh `HxDataPropToAttrValueComputer` per-komponen. CSS tidak pernah membaca nama class; ia bergantung pada atribut:

| Atribut | Ditulis oleh | Digunakan sebagai |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | prop `color` / `variant` | Memetakan `--hx-color-polychrome-this` kepada token peranan yang sepadan |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | prop jarak | Menetapkan nilai slot untuk elemen tersebut |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Menukar masuk nilai slot disabled/readonly |
| `data-hx-visible` | `$visible` | Menyembunyikan tanpa menyahlekap |
| `data-hx-focus` | pengurusan fokus | Peraturan focus ring |
| `data-hx-theme` | konteks tema | Memilih blok token fail tema |

Kontrak atribut adalah sehala: pustaka menetapkannya, dan CSS aplikasi boleh memadankannya. Jangan namakan semula dalam kod aplikasi.

State interaktif dipacu atribut atau pseudo-class: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Modul state per-komponen terletak bersebelahan dengan `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Menimpa: Tiga Peringkat

Pilih peringkat paling sempit yang menyelesaikan tugas.

**1. Peringkat token (global atau subpokok).** Custom properties diwarisi, jadi satu pembungkus menukar warna semula semua di dalamnya:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Peringkat slot (satu elemen).** Timpa slot `-this` secara langsung apabila hanya satu elemen perlu berubah:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Peringkat peraturan (struktur).** Untuk perkara yang tidak diliputi token, tulis CSS tanpa lapisan yang memadankan atribut data:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Utamakan dua yang pertama: token dan slot bertahan melalui perubahan markup dalaman, pemilih peringkat peraturan mungkin tidak.

---

## Lalai Global melalui `configHx*`

Lalai komponen juga boleh dikonfigurasi tanpa CSS. Setiap komponen mengeksport fungsi `configHx<Name>`; lalai susun atur/gaya digunakan pada komputer atribut:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Gunakan ini untuk konvensyen seluruh projek, dan token/slot untuk nilai visual.

---

## RTL dan Sifat Logik

Semua peraturan jarak dan kedudukan menggunakan sifat logik (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). Helaian gaya yang sama memacu LTR dan RTL; arah tulisan berasal daripada dokumen (`dir`) dan portal mewarisinya. Fail tema dan peraturan komponen tidak pernah mengkodekan kiri/kanan secara keras.

---

## Cangkuk Tema

Tema ialah blok timpaan token yang dipagari oleh `data-hx-theme`. Kerana slot membaca token secara malas, menukar atribut menukar warna semula setiap komponen tanpa render semula React. Lihat [Tema](/components/theming) untuk tema terbina dalam, rangka tema tersuai dan `HxThemeContext`.

---

## Perangkap

- Jangan gunakan `!important`; lapisan lata sudah memberi keutamaan kepada peraturan anda tanpa lapisan.
- Jangan bergantung pada struktur DOM dalaman (class, kedalaman bersarang); sasarkan atribut data sebaliknya.
- Prop pintasan `paddingY` / `marginY` dilindungi di tempat komponen mengisytiharkan lalai atas/bawahnya sendiri — untuk `HxBox` gunakan `paddingT` tambah `paddingB`.
- Fail token tema hanya menimpa nilai; jika komponen mengkodekan literal di luar `variables/`, tema tidak dapat mencapainya. Laporkan kebocoran sedemikian daripada menambalnya setiap tema.


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
