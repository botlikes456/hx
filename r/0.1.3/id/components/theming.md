# Tema

Semua warna pada komponen hx adalah CSS custom property yang dideklarasikan pada `div[data-hx-root]` dan `div[data-hx-portal-root]`. Tema hanyalah sekumpulan nilai untuk properti tersebut, diaktifkan oleh atribut `data-hx-theme` pada elemen root. Tidak ada CSS-in-JS dan tidak ada komputasi gaya runtime — mengganti tema menulis satu atribut dan semuanya mengikuti.

> **Tema bawaan adalah contoh, bukan pernyataan desain.** Palet `dark` dan `fresh` ada untuk membuktikan sistem token bekerja end-to-end. Token adalah produknya; perlakukan setiap warna yang dikirim sebagai placeholder dan restyle sesuai selera Anda — palet kustom lengkap hanyalah satu file CSS.

---

## Tema Bawaan

| Kode | Palet | Catatan |
|------|---------|-------|
| `light` | Dasar | Default; tidak perlu file tema, token ada di `styles/variables/` |
| `dark` | "Graphite" | Permukaan grafit, aksen berbobot 400, tinta gelap pada isian aksen |
| `fresh` | "Mint" | Primer teal, netral hijau-abu, permukaan hampir putih |
| `system` | — | Mengikuti `prefers-color-scheme`, menjadi `light` atau `dark` |

### Beralih Tema

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` menerima string apa pun, sehingga kode tema kustom bekerja dengan cara yang sama. Berpindah tema memperbarui atribut `data-hx-theme` pada **setiap** `div[data-hx-root]` dan `div[data-hx-portal-root]` di dokumen — termasuk portal — tanpa me-render ulang apa pun. Pilihannya bertahan di `localStorage` (kunci `HX-THEME`) dan tersinkron antar tab browser.

Default dapat diatur secara global:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Di dalam pohon React, `useHxTheme()` mengekspos metode yang sama.

---

## Tema Kustom

File tema adalah file CSS biasa yang dipagari oleh atribut. Salin `styles/variables/theme-dark.css` sebagai kerangka dan ganti nilainya:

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

Impor di mana pun setelah stylesheet komponen dan beralih: `HxThemeContext.switchTo('my-brand')`.

Timpa hanya token daun yang ingin Anda ubah — token turunan mengikuti otomatis. Misalnya `--hx-border-color-hover` diturunkan dari `--hx-border-color-hover-primary`, dan warna border disabled/readonly dicampur dari `--hx-border-color` + `--hx-text-color-disabled` saat runtime.

Jika permukaan Anda gelap, angkat `--hx-opacity-muted` (default terang `0.5`; versi gelap mengirim `0.75`). Opasitas membaur ke arah permukaan apa pun di belakangnya, sehingga afordansi yang diredupkan saat diam (ikon hapus di select / datetime-picker) menjadi tidak terbaca pada permukaan gelap kecuali dinaikkan.

### Override Subtree

Token adalah custom property yang diwariskan, sehingga Anda dapat mengganti kulit suatu wilayah tanpa tema:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Setiap elemen hx di dalam `aside.cool-region` mengambil nilai ini. Perhatikan `--hx-bg-color` juga melukis kanvas root itu sendiri, sehingga menimpanya di root akan mewarnai ulang seluruh permukaan.

---

## Referensi Token

| Grup | Token |
|-------|--------|
| Warna tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Permukaan | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Teks | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Border | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` diturunkan) |
| Opasitas | `--hx-opacity-muted` |
| Backdrop | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Bayangan | `--hx-color-box-shadow` (`--hx-box-shadow` diturunkan) |

Token kontras per peran warna, bukan satu nilai global — misalnya warn mengirim tinta gelap karena putih gagal pada amber. Pilih kontras setiap peran untuk isiannya sendiri.

---

## Data Attribute

| Atribut | Ditetapkan pada | Nilai |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Kode tema yang di-resolve (`"light"`, `"dark"`, atau kode kustom) |

Gunakan untuk CSS yang dipagari tema Anda sendiri:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Contoh Langsung

Komponen hx nyata berjalan di halaman ini, di-restyle sepenuhnya oleh tema aktif. Beralihlah antar tema bawaan dan lihat setiap warna mengikuti — ini adalah API `HxThemeContext.switchTo()` yang sama yang dijelaskan di atas, digerakkan oleh demo itu sendiri.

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
