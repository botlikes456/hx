# Konsep Umum

Corak dikongsi yang terpakai kepada semua komponen Hx: konfigurasi global, konteks, konvensyen penggayaan, saluran-terus peristiwa natif, dan jenis pilihan dikongsi.

---

## Konfigurasi Global

Setiap kumpulan komponen mendedahkan fungsi `configHx*()`. Lalai dibaca pada masa render (bukan ditangkap dalam closure), jadi konfigurasi terpakai secara global dan serta-merta.

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

Untuk satu titik masuk tunggal, `HxSettings.setup(settings)` menerima objek berkunci nama kumpulan (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) dan memanggil fungsi `configHx*` yang sepadan.

### Format Model

`configHxRoot()` juga menetapkan corak format global untuk paparan nilai model:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Konteks dan Tema

| Eksport | Tujuan |
|--------|---------|
| `HxRoot` / `useHxContext` | Akar aplikasi; menyediakan sokongan interposisi `$model`, tema, bahasa, overlay, tooltip, hierarki, registri semakan `checks`, dan flag tetapan semula global; memaparkan `data-hx-root` dengan `data-hx-root-handle` unik |
| `HxThemeProvider` / `useHxTheme` | Kawalan tema: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Menukar menulis `data-hx-theme` pada nod akar/portal dan tidak memaparkan semula anak |
| `HxLanguageProvider` / `useHxLanguage` | Kawalan bahasa (lihat [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` untuk templat overlay (lihat [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Pendaftaran instans per-templat dan penyiapan sembunyi |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` dan `hide` per-instans; daripada mana-mana konteks melalui `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Membungkus konteks komponen ke dalam rantaian nenek moyang (mencerminkan pokok React); dengan `useHxHierarchy` / `useHxHierarchyBound` dan pencari DOM (lihat [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Portal dan kitaran hayat tooltip (lihat [Tooltip](/components/tooltip)) |

`HxRoot` sudah membenamkan penyedia tema, bahasa, overlay dan tooltip; paparkan penyedia individu hanya apabila membina di luarnya.

## Tooltip (Aksesori)

Tooltip ialah aksesori, bukan komponen berdiri sendiri. Mana-mana komponen yang menerima prop biasa boleh melampirkannya melalui prop `tooltip` dikongsi; `usePropsToDomExpose` menyambungkan `onMouseEnter` / `onMouseLeave` (hover sahaja, bukan fokus). Untuk kawalan penuh, komponen menggunakan konteks tooltip (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Lihat [Tooltip](/components/tooltip) untuk 12 kedudukan, API konteks dan lalai `configHxTooltip`.

---

## Konvensyen Penggayaan

Komponen menggunakan atribut `data-*` untuk penggayaan — tiada CSS-in-JS. Semua token reka bentuk hidup dalam `src/styles/variables/`, dipecahkan mengikut kategori dan digabungkan oleh `variables/index.css`. Gaya komponen disusun sebagai peraturan dikongsi dalam `src/styles/common/` serta modul per-komponen dalam `src/styles/components/<name>/`; setiap modul menetapkan pemboleh ubah slot penggayaan (`--hx-*-this` / `--hx-*-this-default`) yang digunakan oleh peraturan dikongsi, jadi induk atau pengguna menggantikan satu aspek komponen dengan menetapkan satu slot dan bukannya menggayakan semula dalamannya.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Nilai seperti `HxColor`, `HxSize`, `HxDirection` dsb. ialah kesatuan literal string yang memetakan terus kepada sifat tersuai CSS.

### Lapisan Cascade

Setiap lembaran gaya diimport ke dalam lapisan cascade `hx`: `src/styles/index.css` mengimport setiap fail dengan `layer(hx)`, dan `hx-components.css` yang dibina dihantar sebagai satu blok `@layer hx { ... }`. Oleh itu gaya aplikasi tanpa lapisan sentiasa mengalahkan gaya hx, tanpa mengira kekhususan pemilih — menggantikan peraturan komponen tidak memerlukan `!important` atau pemilih yang lebih kuat.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Token reka bentuk mengikut peraturan yang sama: mengisytiharkan token dalam CSS tanpa lapisan menggantikan lalai hx. Token fon komponen (`--hx-button-font-family`, `--hx-input-font-family`, ...) lalai kepada `--hx-font-family`, dan setiap pengisytiharan `font-family` menggunakan tokennya sebagai keseluruhan tindanan fon, jadi sertakan keluarga generik (seperti `system-ui`) dalam nilai token apabila menggantikannya.

### Tetapan Semula Global

Pustaka hanya menetapkan semula apa yang dimilikinya. `box-sizing: border-box` dan `div { position: relative }` berlingkup kepada pokok `[data-hx-root]` dan `[data-hx-portal-root]`, jadi halaman hos mengekalkan model kotaknya sendiri.

Menetapkan semula `html` dan `body` dipacu oleh atribut `data-hx-reset-styles`:

| Elemen | Atribut | Ditogol oleh |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | Prop `HxRoot` `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | Prop `HxRoot` `resetBodyStyles` |

Kedua-duanya lalai kepada `true`. Keluar pilihan per penyedia atau secara global:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Saluran-Terus Peristiwa DOM Natif

Semua komponen menyalur-terus peristiwa DOM natif kepada elemen HTML asas. Peristiwa yang tidak digunakan secara dalaman diteruskan. Kategori peristiwa yang disokong bagi setiap jenis elemen:

| Elemen | Peristiwa |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Semua di atas + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Sama seperti `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Semua peristiwa penunjuk/fokus SVG standard |

---

## Kelumpuhan Sementara

Nama atribut yang sengaja ganjil yang mengunci kawalan untuk operasi singkat:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Hanya `HxSelect` yang menghormatinya buat masa ini. Semasa atribut hadir, input pemilih mengabaikan pengaktifan penunjuk, pengaktifan papan kekunci dan butang kosongkan, jadi dropdown tidak boleh dibuka. Ia bukan state `disabled` visual — kawalan mengekalkan rupa dan fokusnya — dan ia hanya mengawal titik masuk: popup yang sudah terbuka berada di luar jangkauannya.

`HxPagination` menetapkan atribut pada kedua-dua pemilihnya semasa permintaan halaman atau saiz halaman sedang berjalan, jadi pemilih tidak boleh memulakan permintaan kedua. Gunakannya hanya apabila kawalan perlu dikunci tanpa menukar state `$disabled`; pelumpuhan biasa masih perlu menggunakan `$disabled`.

---

## Pilihan Select

Sistem pilihan (`HxSelectOptions`) dikongsi oleh `HxSelect`, `HxMSelect`, `HxMCheckbox`, dan `HxMRadio`.

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

Tiada medan `disabled` dan tiada tandatangan indeks terbuka.

### HxSelectOptions (jenis kesatuan)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

Bentuk fungsi menerima model dan konteks, **bukan** string carian. Sebaik sahaja pilihan dimuatkan, penapisan berlaku di sisi klien atas label; menukar penapis tidak membuat pertanyaan semula.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Prop berkaitan yang dikongsi oleh pengguna ini: `optionsDependsOn` (muat semula apabila laluan yang diberikan berubah) dan `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, lalai `'clear'`).
