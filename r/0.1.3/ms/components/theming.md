# Tema

Semua warna dalam komponen hx ialah custom property CSS yang diisytiharkan pada `div[data-hx-root]` dan `div[data-hx-portal-root]`. Tema hanyalah satu set nilai untuk property tersebut, diaktifkan oleh atribut `data-hx-theme` pada elemen akar. Tiada CSS-in-JS dan tiada pengiraan gaya semasa runtime — menukar tema menulis satu atribut dan semuanya mengikut.

> **Tema terbina dalam ialah contoh, bukan kenyataan reka bentuk.** Palet `dark` dan `fresh` wujud untuk membuktikan sistem token berfungsi hujung ke hujung. Token ialah produk; anggap setiap warna yang dihantar sebagai pemegang tempat dan gayakan semula mengikut citarasa anda — palet tersuai penuh hanyalah satu fail CSS.

---

## Tema Terbina Dalam

| Kod | Palet | Nota |
|------|---------|-------|
| `light` | Asas | Lalai; tiada fail tema diperlukan, token berada dalam `styles/variables/` |
| `dark` | "Grafit" | Permukaan grafit, aksen berat 400, dakwat gelap pada isian aksen |
| `fresh` | "Mint" | Utama teal, neutral kelabu-hijau, permukaan hampir putih |
| `system` | — | Mengikut `prefers-color-scheme`, diselesaikan kepada `light` atau `dark` |

### Menukar

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` menerima mana-mana rentetan, jadi kod tema tersuai berfungsi dengan cara yang sama. Menukar mengemas kini atribut `data-hx-theme` pada **setiap** `div[data-hx-root]` dan `div[data-hx-portal-root]` dalam dokumen — termasuk portal — tanpa melakukan render semula apa-apa. Pilihan disimpan ke `localStorage` (kunci `HX-THEME`) dan diselaraskan antara tab pelayar.

Lalai boleh ditetapkan secara global:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Di dalam pokok React, `useHxTheme()` mendedahkan kaedah yang sama.

---

## Tema Tersuai

Fail tema ialah fail CSS biasa yang dipagari oleh atribut. Salin `styles/variables/theme-dark.css` sebagai rangka dan gantikan nilai:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

Import di mana-mana selepas gaya komponen dan tukar: `HxThemeContext.switchTo('my-brand')`.

Gantikan hanya token daun yang ingin anda ubah — token terbitan mengikut secara automatik. Contohnya `--hx-border-color-hover` diterbitkan daripada `--hx-border-color-hover-primary`, dan warna sempadan dilumpuhkan/baca sahaja dicampur daripada `--hx-border-color` + `--hx-text-color-disabled` semasa runtime.

Jika permukaan anda gelap, naikkan `--hx-opacity-muted` (lalai cerah ialah `0.5`; gelap menyertakan `0.75`). Kelegapan bercampur ke arah permukaan di belakangnya, jadi kebolehlihatan yang malap semasa rehat (ikon kosong dalam select / datetime-picker) menjadi tidak terbaca pada permukaan gelap melainkan dinaikkan.

### Pengatasan Subpokok

Token ialah custom property yang diwarisi, jadi anda boleh menukar kulit kawasan tanpa tema:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Setiap elemen hx dalam `aside.cool-region` mengambil nilai ini. Perhatikan `--hx-bg-color` juga melukis kanvas akar itu sendiri, jadi mengatasinya pada akar akan menyentuh semula keseluruhan permukaan.

---

## Rujukan Token

| Kumpulan | Token |
|-------|--------|
| Warna tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Permukaan | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Teks | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Sempadan | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` terbitan) |
| Kelegapan | `--hx-opacity-muted` |
| Latar belakang | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Bayang | `--hx-color-box-shadow` (`--hx-box-shadow` terbitan) |

Token kontras adalah mengikut role warna, bukan satu nilai global — contohnya warn menyertakan dakwat gelap kerana putih gagal pada amber. Pilih kontras setiap role untuk isiannya sendiri.

---

## Atribut Data

| Atribut | Ditetapkan pada | Nilai |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Kod tema yang diselesaikan (`"light"`, `"dark"`, atau kod tersuai) |

Gunakannya untuk CSS berpagar tema anda sendiri:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Contoh Langsung

Komponen hx sebenar yang berjalan pada halaman ini, digayakan semula sepenuhnya oleh tema aktif. Tukar antara tema terbina dalam dan lihat setiap warna mengikut — ini API `HxThemeContext.switchTo()` yang sama seperti diterangkan di atas, dipacu oleh demo itu sendiri.

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```
