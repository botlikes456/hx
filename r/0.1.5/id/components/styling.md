# Sistem Styling

Gaya hx adalah CSS custom property biasa, diorganisasi sebagai token, slot per elemen, dan state yang digerakkan data attribute. Tidak ada CSS-in-JS, tidak ada pembuatan gaya runtime, dan tidak ada API nama kelas: permukaan styling publik komponen adalah **data attribute**-nya plus **custom property yang dibacanya**.

Halaman ini menjelaskan mekanismenya. Untuk nilai warna dan file tema lihat [Theming](/components/theming).

---

## Cascade dan Scope

Setiap stylesheet di pustaka diimpor di dalam cascade layer:

```css
@layer hx;
```

Di dalam layer, `src/styles/` dibagi menjadi empat bagian:

| Bagian | Peran |
|------|------|
| `variables/` | Token desain yang dideklarasikan pada `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Aturan slot per elemen yang dipakai bersama setiap komponen (warna, latar belakang, border, padding, margin, gap, lebar, tinggi, transisi, visibilitas) |
| `components/<name>/` | Modul per komponen (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Reset berlingkup untuk kedua root, plus reset halaman opsional yang diaktifkan oleh `data-hx-reset-styles` |

Karena pustaka hidup di `@layer hx`, aturan aplikasi **tanpa layer** apa pun mengalahkan aturan hx mana pun tanpa trik spesifisitas atau `!important`. Jika aplikasi Anda juga menggunakan layer, deklarasikan setelah `hx` untuk mendapatkan hasil yang sama.

Tidak ada yang di luar `div[data-hx-root]` dan `div[data-hx-portal-root]` yang di-styling oleh pustaka, dan portal diberi tema bersama root.

---

## Token

Semua keputusan desain adalah token. Token adalah custom property biasa yang dideklarasikan pada kedua root, sehingga diwarisi di mana saja dan dapat dibaca atau ditimpa dari leluhur mana pun.

| Grup | Contoh |
|-------|----------|
| Warna tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Permukaan | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Teks | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Border dan radius | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Spasi | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Ukuran | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Tipografi | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Gerakan | `--hx-transition-*`, `--hx-animation-*` |
| Overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Token turunan mengikuti inputnya secara otomatis: `--hx-border-color-hover` didefinisikan sebagai `var(--hx-border-color-hover-primary)`, dan warna border disabled/readonly dicampur dari `--hx-border-color` dan `--hx-text-color-disabled` saat runtime.

---

## Slot: `--hx-*-this` dan `--hx-*-this-default`

Setiap elemen yang berpartisipasi dalam slot styling menurunkan slot dari tiga tingkat, diperiksa dalam urutan ini:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — **override konsumen**. Tetapkan pada elemen (inline atau melalui kelas) untuk menimpa satu elemen tanpa menyentuh CSS komponen.
2. `--hx-color-this-default` — **default komponen**. Ditetapkan oleh aturan komponen itu sendiri; inilah yang membuat tombol `primary` berwarna biru.
3. Fallback — `revert` untuk warna (inherit), `transparent` untuk latar belakang, `0` untuk spasi, dan seterusnya.

Pola yang sama ada untuk latar belakang (`--hx-bg-color-this`), warna border (`--hx-border-color-this`), padding, margin, gap, lebar, tinggi, radius border, lebar border, transisi, dan display. Internal mirip ikon menggunakan slot ukuran.

Dua konsekuensi yang layak diingat:

- Varian komponen hanyalah aturan yang menetapkan `-this-default`; menimpa `-this` pada elemen menang terlepas dari variannya.
- State disabled menggunakan pasangannya sendiri, `--hx-color-disabled-this` / `-default`, sehingga menonaktifkan elemen tidak pernah kehilangan warna aktifnya.

---

## State Berasal dari Data Attribute

Prop dikompilasi menjadi atribut `data-hx-*` oleh `HxDataPropToAttrValueComputer` per komponen. CSS tidak pernah membaca nama kelas; ia berkunci pada atribut:

| Atribut | Ditulis oleh | Dikonsumsi sebagai |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | prop `color` / `variant` | Memetakan `--hx-color-polychrome-this` ke token peran yang cocok |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | prop spasi | Menetapkan nilai slot untuk elemen tersebut |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Menukar nilai slot disabled/readonly |
| `data-hx-visible` | `$visible` | Menyembunyikan tanpa unmount |
| `data-hx-focus` | manajemen fokus | Aturan focus ring |
| `data-hx-theme` | context tema | Memilih blok token file tema |

Kontrak atributnya satu arah: pustaka menetapkannya, dan CSS aplikasi dapat mencocokkannya. Jangan mengganti namanya di kode aplikasi.

State interaktif digerakkan atribut atau pseudo-class: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Modul state per komponen berada di samping `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Override: Tiga Tingkat

Pilih tingkat tersempit yang menyelesaikan tugas.

**1. Tingkat token (global atau subtree).** Custom property diwarisi, sehingga satu pembungkus mewarnai ulang semua di dalamnya:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Tingkat slot (satu elemen).** Timpa slot `-this` secara langsung saat hanya satu elemen yang harus berubah:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Tingkat aturan (struktur).** Untuk hal yang tidak dicakup token, tulis CSS tanpa layer yang mencocokkan data attribute:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Utamakan dua pertama: token dan slot bertahan melewati perubahan markup internal, selector tingkat aturan mungkin tidak.

---

## Default Global melalui `configHx*`

Default komponen juga dapat dikonfigurasi tanpa CSS. Setiap komponen mengekspor fungsi `configHx<Name>`; default tata letak/gaya diterapkan ke computer atribut:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Gunakan ini untuk konvensi seluruh proyek, dan token/slot untuk nilai visual.

---

## RTL dan Properti Logis

Semua aturan spasi dan penempatan menggunakan properti logis (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). Stylesheet yang sama menggerakkan LTR dan RTL; arah penulisan berasal dari dokumen (`dir`) dan portal mewarisinya. File tema dan aturan komponen tidak pernah meng-hardcode kiri/kanan.

---

## Kait Theming

Tema adalah blok override token yang dipagari oleh `data-hx-theme`. Karena slot membaca token secara lazy, mengganti atribut mewarnai ulang setiap komponen tanpa me-render ulang React. Lihat [Theming](/components/theming) untuk tema bawaan, kerangka tema kustom, dan `HxThemeContext`.

---

## Jebakan

- Jangan gunakan `!important`; cascade layer sudah memberi aturan tanpa layer Anda prioritas.
- Jangan mengandalkan struktur DOM internal (kelas, kedalaman bersarang); targetkan data attribute sebagai gantinya.
- Prop pintasan `paddingY` / `marginY` dibayangi di tempat komponen mendeklarasikan default atas/bawahnya sendiri — untuk `HxBox` gunakan `paddingT` plus `paddingB`.
- File token tema hanya menimpa nilai; jika komponen meng-hardcode literal di luar `variables/`, tema tidak dapat menjangkaunya. Laporkan kebocoran semacam itu alih-alih menambalnya per tema.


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
