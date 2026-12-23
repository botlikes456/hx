# Konsep Umum

Pola bersama yang berlaku untuk semua komponen Hx: konfigurasi global, context, konvensi styling, penerusan event native, dan tipe opsi bersama.

---

## Konfigurasi Global

Setiap grup komponen mengekspos fungsi `configHx*()`. Default dibaca saat render (tidak ditangkap dalam closure), sehingga konfigurasi berlaku global dan segera.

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

Untuk satu titik masuk, `HxSettings.setup(settings)` menerima objek dengan kunci nama grup (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) dan memanggil fungsi `configHx*` yang sesuai.

### Format Model

`configHxRoot()` juga menetapkan pola format global untuk tampilan nilai model:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Context dan Tema

| Ekspor | Tujuan |
|--------|---------|
| `HxRoot` / `useHxContext` | Root aplikasi; menyediakan dukungan penyisipan `$model`, tema, bahasa, overlay, tooltip, hierarki, registry pemeriksaan `checks`, dan flag reset global; merender `data-hx-root` dengan `data-hx-root-handle` unik |
| `HxThemeProvider` / `useHxTheme` | Kontrol tema: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Beralih tema menulis `data-hx-theme` pada node root/portal dan tidak me-render ulang children |
| `HxLanguageProvider` / `useHxLanguage` | Kontrol bahasa (lihat [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` untuk templat overlay (lihat [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Pendaftaran instance per templat dan penyelesaian hide |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` dan `hide` per instance; dari context mana pun melalui `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Membungkus context komponen ke dalam rantai leluhur (mencerminkan pohon React); dengan `useHxHierarchy` / `useHxHierarchyBound` dan pencari DOM (lihat [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Portal tooltip dan siklus hidupnya (lihat [Tooltip](/components/tooltip)) |

`HxRoot` sudah menyertakan provider tema, bahasa, overlay, dan tooltip secara bersarang; render provider individual hanya saat membangun di luarnya.

## Tooltip (Aksesori)

Tooltip adalah aksesori, bukan komponen mandiri. Komponen mana pun yang menerima prop umum dapat melampirkan satu melalui prop bersama `tooltip`; `usePropsToDomExpose` menyambungkan `onMouseEnter` / `onMouseLeave` (hanya hover, bukan fokus). Untuk kontrol penuh, komponen menggunakan context tooltip (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Lihat [Tooltip](/components/tooltip) untuk 12 posisi, API context, dan default `configHxTooltip`.

---

## Konvensi Styling

Komponen menggunakan atribut `data-*` untuk styling — tanpa CSS-in-JS. Semua token desain berada di `src/styles/variables/`, dipisah per kategori dan diagregasi oleh `variables/index.css`. Gaya komponen diorganisasi sebagai aturan bersama di `src/styles/common/` plus modul per komponen di `src/styles/components/<name>/`; setiap modul menetapkan variabel slot styling (`--hx-*-this` / `--hx-*-this-default`) yang dikonsumsi aturan bersama, sehingga induk atau konsumen menimpa satu aspek komponen dengan menetapkan satu slot alih-alih me-restyle internalnya.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Nilai seperti `HxColor`, `HxSize`, `HxDirection` dll. adalah union literal string yang memetakan langsung ke CSS custom property.

### Lapisan Cascade

Setiap stylesheet diimpor ke cascade layer `hx`: `src/styles/index.css` mengimpor setiap file dengan `layer(hx)`, dan `hx-components.css` hasil build dikirim sebagai satu blok `@layer hx { ... }`. Gaya aplikasi tanpa layer karena itu selalu mengalahkan gaya hx, terlepas dari spesifisitas selector — menimpa aturan komponen tidak memerlukan `!important` maupun selector yang lebih kuat.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Token desain mengikuti aturan yang sama: mendeklarasikan token di CSS tanpa layer menimpa default hx. Token font komponen (`--hx-button-font-family`, `--hx-input-font-family`, ...) default-nya `--hx-font-family`, dan setiap deklarasi `font-family` mengonsumsi tokennya sebagai seluruh font stack, jadi sertakan keluarga generik (seperti `system-ui`) dalam nilai token saat menimpanya.

### Reset Global

Pustaka ini hanya me-reset apa yang dimilikinya. `box-sizing: border-box` dan `div { position: relative }` dibatasi ke pohon `[data-hx-root]` dan `[data-hx-portal-root]`, sehingga halaman host mempertahankan box model-nya sendiri.

Reset `html` dan `body` digerakkan oleh atribut `data-hx-reset-styles`:

| Elemen | Atribut | Di-toggle oleh |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | Prop `HxRoot` `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | Prop `HxRoot` `resetBodyStyles` |

Keduanya default `true`. Keluar secara per provider atau global:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Penerusan Event DOM Native

Semua komponen meneruskan event DOM native ke elemen HTML yang mendasarinya. Event yang tidak dikonsumsi secara internal diteruskan. Kategori event yang didukung per tipe elemen:

| Elemen | Event |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Semua di atas + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Sama dengan `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Semua event pointer/focus SVG standar |

---

## Kelumpuhan Sementara

Nama atribut yang sengaja ganjil yang mengunci kontrol untuk operasi singkat:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Saat ini hanya `HxSelect` yang menghormatinya. Selama atribut ada,
input select mengabaikan aktivasi pointer, aktivasi keyboard, dan tombol hapus,
sehingga dropdown tidak dapat dibuka. Ini bukan state `disabled` visual —
kontrol mempertahankan tampilan dan fokusnya — dan hanya menjaga titik masuk:
popup yang sudah terbuka di luar jangkauannya.

`HxPagination` menetapkan atribut pada kedua select-nya saat permintaan halaman atau
ukuran halaman sedang berjalan, sehingga select tidak dapat memulai permintaan kedua. Gunakan
hanya saat kontrol harus dikunci tanpa mengubah state `$disabled`-nya;
penonaktifan reguler tetap harus menggunakan `$disabled`.

---

## Opsi Select

Sistem opsi (`HxSelectOptions`) dipakai bersama oleh `HxSelect`, `HxMSelect`, `HxMCheckbox`, dan `HxMRadio`.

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

Tidak ada field `disabled` dan tidak ada open index signature.

### HxSelectOptions (tipe union)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

Bentuk fungsi menerima model dan context, **bukan** string pencarian. Setelah opsi dimuat, penyaringan dilakukan di sisi klien atas label; mengubah filter tidak meminta ulang.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Prop terkait yang dipakai bersama konsumen ini: `optionsDependsOn` (segarkan saat path yang diberikan berubah) dan `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, default `'clear'`).
