# Atribut data-hx-*

Semua komponen menggunakan atribut `data-hx-*` untuk selector CSS dan state internal. Setiap atribut dihasilkan oleh computer data attribute
bersama di `src/utils/props.ts`, digerakkan baik oleh prop khusus atau oleh prop `data-*` yang diteruskan langsung:

## HxOmittedDataAttributes

Dikelola **secara internal** oleh komponen. Dikecualikan dari prop publik — menetapkannya dari luar tidak efektif karena komponen selalu
menulis nilainya sendiri. Sebagian adalah penanda tipe (selalu ada), lainnya membawa state (ada hanya saat aktif).

### Penanda Tipe Komponen

Setiap komponen menulis penanda tipenya sendiri pada elemen DOM root sebagai `<div data-hx-xxx="">`.

| Atribut              | Komponen                              | Penggunaan                             |
|------------------------|----------------------------------------|-----------------------------------|
| `data-hx-label`        | `HxLabel`                              | `<span data-hx-label="">`         |
| `data-hx-badge`        | `HxBadge`                              | `<span data-hx-badge="">`         |
| `data-hx-svg-icon`     | `computeSvgIconDefaults` (icons/utils) | `<svg data-hx-svg-icon="">`       |
| `data-hx-input`        | `HxInput`                              | `<input data-hx-input="">`        |
| `data-hx-format-input` | `HxFormatInput`                        | `<input data-hx-format-input="">` |
| `data-hx-textarea`     | `HxTextarea`                           | `<textarea data-hx-textarea="">`  |
| `data-hx-checkbox`     | `HxCheckbox`                           | `<div data-hx-checkbox="">`       |
| `data-hx-m-checkbox`   | `HxMCheckbox`                          | `<div data-hx-m-checkbox="">`     |
| `data-hx-radio`        | `HxRadio`                              | `<div data-hx-radio="">`          |
| `data-hx-m-radio`      | `HxMRadio`                             | `<div data-hx-m-radio="">`        |
| `data-hx-m-select`     | `HxMSelect`                            | `<div data-hx-m-select="">`       |
| `data-hx-select`       | `HxSelect`                             | `<div data-hx-select="">`         |
| `data-hx-dtp`          | `HxDateTimePicker`                     | `<div data-hx-dtp="">`            |
| `data-hx-button`       | `HxButton`                             | `<button data-hx-button="">`      |
| `data-hx-actions`      | `HxActions`                            | `<div data-hx-actions="">`        |
| `data-hx-upload`       | `HxUpload`                             | `<div data-hx-upload="">`         |
| `data-hx-separator`    | `HxSeparator`                          | `<div data-hx-separator="">`      |
| `data-hx-options-label` | `HxOptionsLabel`                      | `<span data-hx-options-label="">` |
| `data-hx-callout`      | `HxCallout`                            | `<div data-hx-callout="">`        |
| `data-hx-box`          | `HxBox`                                | `<div data-hx-box="">`            |
| `data-hx-flex`         | `HxFlex`                               | `<div data-hx-flex="">`           |
| `data-hx-grid`         | `HxGrid`                               | `<div data-hx-grid="">`           |
| `data-hx-panel`        | `HxPanel`                              | `<div data-hx-panel="">`          |
| `data-hx-button-bar`   | `HxButtonBar`                          | `<div data-hx-button-bar="">`     |
| `data-hx-tabs`         | `HxTabs`                               | `<div data-hx-tabs="">`           |
| `data-hx-pagination`   | `HxPagination`                         | `<div data-hx-pagination="">`     |
| `data-hx-overlay`      | `HxOverlay`                            | `<div data-hx-overlay="">`        |
| `data-hx-alert`        | `HxAlert`                              | `<div data-hx-alert="">`          |
| `data-hx-toast`        | `HxToast`                              | `<div data-hx-toast="">`          |
| `data-hx-popup`        | `HxPopup`                              | `<div data-hx-popup="">`          |
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — ditulis hanya saat aturan `$check` (`handle` non-null) dideklarasikan |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — pembungkus tata letak HOC, ditulis terlepas dari aturannya |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — pembungkus tata letak HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — baris pertama yang memuat label dan ikon |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span teks label |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span ikon tooltip |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | jenis ikon preset `required` / `info` / `question`; tidak ada untuk ikon kustom |

### Root / Portal / Tema / Bahasa

| Atribut             | Komponen                                           | Penggunaan                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — kontainer aplikasi paling luar                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — id unik root tersebut, digunakan untuk membatasi dispatch pemeriksaan ke root itu                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — tujuan portal di `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — id instance overlay, digunakan untuk membatasi dispatch pemeriksaan ke overlay itu                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` pada `[data-hx-root]` dan `[data-hx-portal-root]` — kode tema saat ini, tersedia untuk selector CSS konsumen |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` pada `[data-hx-root]` dan `[data-hx-portal-root]` — bahasa saat ini           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` pada `<html>` dan `<body>` — terapkan reset global                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | ditetapkan pada `<body>` saat lapisan popup terbuka; menyimpan nilai `pointer-events` asli sebelum ditetapkan ke `none`         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (root terikat: root tabs, tab header, tab body, root panel, root portal overlay) | ditulis oleh `bind()`; nilainya adalah nama context terdaftar, elemen juga membawa handle context berkunci simbol — lihat [Hooks](/components/hooks#usehxhierarchy) |

### Umum

Atribut ini dihasilkan oleh antarmuka prop bersama (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, dll.)
dan ditulis ke elemen DOM root setiap komponen melalui `DOMUtils.exposePropsToDOM`, atau dikontrol secara imperatif melalui `setAttribute`/
`removeAttribute`.

`DOMUtils.exposePropsToDOM` menormalkan nilai sebelum mencapai DOM, sehingga prop boolean dan bentuk atribut dapat dipertukarkan:

- `data-hx-visible`: `true` / `''` / nilai non-`false` apa pun merender `''`; hanya `false` yang merender `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` merender `''`; nilai lain apa pun (termasuk `false`) menghilangkan atribut sepenuhnya
- Inilah sebabnya `data-hx-disabled={disabled}` dapat memberikan boolean mentah pada elemen internal — computer mengonversinya, bukan React yang merender `="true"`

| Atribut                 | Komponen                                                                                                                                                                                                                                                                                                                           | Penggunaan                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — path data reaktif     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` saat terlihat, `'no'` saat tersembunyi                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` saat aktif, `''` saat nonaktif           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` saat tidak read-only, `''` saat read-only      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` saat popup dibuka  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` saat mouse enter |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | nilai prop `{color}`                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` saat prop `border` true, tidak ada sebaliknya     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — warna border                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (hanya HxBadge, setengah tinggi badge) atau nilai dari prop `borderRadius`          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | nilai prop `{paddingX}`                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | nilai prop `{paddingY}`                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | nilai prop `{paddingT}`                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | nilai prop `{paddingB}`                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | nilai prop `{marginX}`                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | nilai prop `{marginY}`                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | nilai prop `{gapX}`                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | nilai prop `{gapY}`                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | nilai prop `{justifyItems}`                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | nilai prop `{justifyContent}`                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | nilai prop `{alignItems}`                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | nilai prop `{alignContent}`                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | nilai prop `{minWidth}`                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | nilai prop `{width}`                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | nilai prop `{maxWidth}`                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | nilai prop `{minHeight}`                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | nilai prop `{height}`                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | nilai prop `{maxHeight}`                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` atau `error` saat pesan ditampilkan, dihilangkan saat pemeriksaan lolos |

### Ikon SVG

| Atribut               | Komponen                                            | Penggunaan                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | Semua 62 komponen ikon di `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — pengidentifikasi ikon |

### Label

| Atribut                         | Komponen                | Penggunaan                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — konten teks label                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — latar belakang opaque saat prop `opaque` true   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — teks terindentasi saat prop `indent` true  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — kursor pointer saat prop `clickable` diatur |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — efek hover saat prop `hoverable` diatur   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — state active/terpilih                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — teks placeholder di dalam input       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — memotong label/placeholder menjadi satu baris dengan elipsis |

### Badge

| Atribut                     | Komponen | Penggunaan                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — varian dari prop `variant`                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — ukuran dari prop `size`                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — radius border dari prop `borderRadius`, `"round"` = setengah tinggi badge |

### Input

| Atribut             | Komponen    | Penggunaan                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — pembungkus input           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — elemen input dalam |

### Textarea

| Atribut                           | Komponen    | Penggunaan                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — pembungkus textarea                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — jumlah baris dari prop `rows`        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — baris maksimum dari prop `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — resize dari prop `resize`    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — overlay placeholder             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — penghitung batas karakter    |

### Checkbox / MCheckbox

| Atribut                      | Komponen     | Penggunaan                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — state tercentang                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — elemen animasi tirai                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — ikon centang, berukuran sesuai aturan checkbox            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — arah tata letak dari prop `direction` |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — jumlah lajur, 1–10, dari `lanes`            |

### Radio / MRadio

| Atribut                   | Komponen  | Penggunaan                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — state tercentang               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — elemen animasi tirai  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — arah tata letak   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — jumlah lajur, 1–10      |

### Select

| Atribut                | Komponen  | Penggunaan                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — ikon caret dan hapus |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — span label terpilih di dalam pemicu |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — kontainer opsi di popup                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — item opsi individual di popup                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — `value` opsi                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — input filter di dalam popup                                        |

### MSelect

| Atribut                          | Komponen   | Penggunaan                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span label terpilih di pemicu |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — badge luapan `+N`       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — daftar badge di pemicu        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | hadir saat pemicu dirender dalam mode compact                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — input filter di dalam popup       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — tombol caret                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — kontainer opsi di popup             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — item opsi individual di popup       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — `value` opsi           |

### Options-Label

| Atribut                        | Komponen       | Penggunaan                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | nilai model yang terikat (nilai array digabung dengan `,`)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` di antara label yang di-resolve  |

### DateTimePicker

| Atribut           | Komponen          | Penggunaan                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — ikon kalender dan hapus |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — kontainer panel popup                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | bilah header popup, bilah footer (Today / hapus / OK), baris input waktu                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | kontainer panel hari / bulan / tahun                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | garis antara header hari dalam minggu dan grid hari                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | label kolom hari dalam minggu; nilainya adalah kunci hari (misalnya `mon`)                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | menandai kolom akhir pekan dan sel hari akhir pekan                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | tombol header dan footer: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | span inline di dalam label sel dengan nama era untuk tanggal tersebut         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | span inline dengan nama era alternatif yang digabung ` / ` (batas era) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | pada setiap sel grid; nilainya adalah kunci Gregorian sel (hari-dalam-bulan / bulan / nomor tahun) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | menandai sel BCE di panel hari / bulan                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | menandai sel di luar tahun 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | state tampilan panel saat beralih: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | hari / bulan / tahun tempat sorotan grid berada                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | menandai sel yang cocok dengan hari / bulan / tahun nilai model           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | menandai sel hari yang milik bulan yang ditampilkan                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | input bagian waktu: nilainya `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | garis dekoratif 1px di awal baris waktu                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | label `:` di antara input bagian waktu                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | hadir saat format menyertakan bagian menit / detik              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | elemen pemisah di dalam bilah footer                                                 |

### Button

| Atribut                       | Komponen                                                   | Penggunaan                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — varian dari prop `variant`    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — transformasi teks huruf kapital       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — tombol ikon tertanam di dalam input |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — tombol ikon khusus SVG                 |

### Actions

| Atribut                 | Komponen   | Penggunaan                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — kontainer opsi di popup |

### Upload

| Atribut                          | Komponen                                          | Penggunaan                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — pembungkus pemicu                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — pesan error                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — ikon drag-and-drop                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — teks upload drag-and-drop        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — teks deskripsi drag-and-drop    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — dekorasi border bawah  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — kontainer daftar file                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — item file individual                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — item file dengan error             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — bagian detail file           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — nama file                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — ekstensi file               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — ukuran file                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — tombol coba ulang upload          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — tombol unduh            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — tombol pratinjau              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — tombol hapus                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — ikon state uploading        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — baris yang membungkus tombol aksi |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — persentase progres upload |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — pesan error per file      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — kontainer thumbnail          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — ikon placeholder file non-gambar  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — gambar thumbnail                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — ikon pemicu galeri          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — teks pemicu galeri         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — backdrop modal             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — state modal pratinjau     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — kontainer konten pratinjau   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — rasio zoom pratinjau    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — batas rect pratinjau            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — elemen gambar yang di-zoom |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — baris aksi footer pratinjau |

`data-hx-upload-color` sudah tidak ada: upload sekarang menulis `data-hx-color` bersama (melalui prop `color` melalui computer-nya). `data-hx-upload-variant` masih ditulis dari prop `variant`.

### Separator

| Atribut                     | Komponen     | Penggunaan                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — horizontal/vertikal |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — panjang atau tinggi garis       |

### Callout

| Atribut                    | Komponen   | Penggunaan                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — area latar belakang        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — area konten              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — area ikon                    |

Warna callout tidak memiliki atributnya sendiri — `kind` resolves ke warna palet, yang ditulis komponen sebagai
`data-hx-color` pada `data-hx-callout-background`.

### Flex / Grid

| Atribut                | Komponen | Penggunaan                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — arah baris/kolom |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — pembungkusan aktif               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — jumlah kolom              |

### Panel

| Atribut                       | Komponen                | Penggunaan                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — panel yang dapat dilipat                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — state terlipat (melalui setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — kontainer header                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — teks judul                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — toggle lipat           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — kontainer body                          |

### Tabs

| Atribut                              | Komponen                  | Penggunaan                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — menandai posisi indikator tab aktif |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — indeks tab aktif                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — penanda tab aktif                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — kontainer header tab                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — header tab individual                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — kontainer body tab                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — body tab individual                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — penanda indeks tab                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — indeks tab                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — indikator garis bawah tab aktif        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — tab "lebih" saat meluap                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (internal)        | `<div data-hx-tabs-state-indicator="">` — elemen state internal di dalam konten; membawa `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Atribut                              | Komponen      | Penggunaan                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — total halaman         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — tampilan total item   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — kunci i18n "Total" |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — kunci i18n "Items" |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — pemilih ukuran halaman      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — nomor halaman saat ini    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — kunci i18n "/"    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — kunci i18n ","      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — nilai ukuran halaman   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — kunci i18n "/ Page"    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — jumlah total     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — halaman sebelumnya         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — halaman berikutnya             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — overlay loading             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — posisi spinner                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — overlay aktif saat callback perubahan berjalan        |

### Overlay

| Atribut                   | Komponen           | Penggunaan                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — elemen backdrop                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — state animasi overlay (melalui setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — pembungkus konten toast                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — baris ikon + pesan                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — ikon tipe                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — teks pesan                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — baris tombol footer                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — bilah progres tutup otomatis                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — state animasi penutupan  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — pembungkus konten alert                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — baris ikon + pesan                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — ikon kind                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — teks pesan                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — baris tombol footer                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — penanda dialog                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — penanda laci                                           |

### Popup

| Atribut                        | Komponen          | Penggunaan                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — state siklus hidup popup (melalui setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — melewati animasi buka/tutup |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — berlingkup ke popup select                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — berlingkup ke popup m-select                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — berlingkup ke popup actions                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — berlingkup ke popup datetime-picker                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — berlingkup ke popup urut tabel             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — berlingkup ke popup filter tabel         |

### Table

| Atribut | Komponen | Penggunaan |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — penanda komponen |
| `data-hx-table-layout` | `HxTableLayout` | kontainer grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | kontainer header / body |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | komponen sel | sel header / body individual |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | sel header | penempatan grid sel |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | sel body | penempatan grid sel |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | semua sel | nilai penempatan grid (nomor baris / kolom); perhitungan offset sticky membacanya |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | sel | penanda tepi sticky |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | sel | kolom pertama / terakhir rentang sticky; tempat bayangan tepi sticky digambar |
| `data-hx-table-cell-block-end` / `-inline-end` | sel body | baris terakhir / kolom terakhir blok body; placeholder simetri untuk styling tepi |
| `data-hx-table-cell-last-row` | sel body | hadir pada sel baris body terakhir |
| `data-hx-table-cell-z-index` | sel body | nilai urutan stack untuk sel sticky |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | sel | visibilitas garis grid |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | sel | garis baris |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | sel body | state baris bersarang |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | baris body | penanda baris bersarang terlipat / terbentang pada pembungkus baris |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | sel body | baris grup |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | operator baris bersarang | tombol perluas/lipat |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | kolom indeks baris | penomoran baris |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | sel terisi otomatis | placeholder untuk celah |
| `data-hx-table-body-no-data-cell` | body kosong | sel "no data" |
| `data-hx-table-toolbar` | `HxTableToolbar` | kontainer toolbar; dirender hanya saat pengurutan/penyaringan/fuzzy dideklarasikan |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | baris kriteria (input fuzzy + tombol urut/filter) dan spacer fleksibelnya |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | baris kriteria yang diterapkan (dirender saat kriteria urut/filter aktif) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | input filter fuzzy |
| `data-hx-table-toolbar-button` | tombol toolbar | nilainya `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | baris yang diterapkan | badge kriteria urut yang diterapkan (ikon asc/desc) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | baris yang diterapkan | badge kriteria filter yang diterapkan dan label metodenya |
| `data-hx-table-sort-columns` / `-sort-column` | popup urut | kontainer daftar kolom berurutan / satu baris per kolom urut |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | popup urut | indeks baris, kunci kolom, dan toggle asc/desc |
| `data-hx-table-sort-more-column` / `-no-sort-column` | popup urut | select tambah kolom / label state kosong |
| `data-hx-table-sort-button` / `-sort-operators` | popup urut | baris tombol konfirmasi/batal/hapus |
| `data-hx-active` | popup urut | menandai arah asc/desc aktif pada baris urut |
| `data-hx-table-filter-columns` / `-filter-column` | popup filter | kontainer daftar kolom berurutan / satu baris per kolom filter |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | popup filter | indeks baris, kunci kolom, pemilih metode, editor nilai |
| `data-hx-table-filter-column-button` | popup filter | tombol hapus per baris |
| `data-hx-table-filter-more-column` / `-no-filter-column` | popup filter | select tambah kolom / label state kosong |
| `data-hx-table-filter-button` / `-filter-operators` | popup filter | baris tombol konfirmasi/batal/hapus |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | footer dan spacer |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | area konten | state scroll/sticky |

### Tooltip

| Atribut | Komponen | Penggunaan |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | penanda root |
| `data-hx-tooltip-content` | `HxTooltip` | elemen konten |
| `data-hx-tooltip-arrow` | `HxTooltip` | elemen panah |
| `data-hx-tooltip-handle` | `HxTooltip` | id handle instance, ditulis pada `[data-hx-portal-root]` tooltip |
| `data-hx-tooltip-position` | `HxTooltip` | posisi yang di-resolve |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | arah pemicu adalah RTL |
| `data-hx-tooltip-podium` | komponen apa pun dengan prop `tooltip` | ditulis oleh `usePropsToDomExpose` pada elemen yang membawa tooltip; hover tooltip dalam menghentikan propagasi di podium terdekat |

### Sementara

| Atribut                                 | Komponen  | Penggunaan                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — menyimpan nilai display asli sebelum menyembunyikan opsi selama penyaringan |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | mekanisme yang sama dengan `HxSelect`, untuk popup multi-select                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (ditetapkan), `HxSelect` (dihormati) | mengunci titik aktivasi select tanpa state disabled visual — lihat [Konsep Umum](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | penjaga repeated-event `DOMUtils` | atribut sementara yang ditahan selama handler yang dijaga berjalan (`data-hx-aemt-suppress-error-report=""` memilih keluar dari laporan error timeout) — lihat [Utilitas](/components/utilities#repeated-event-guard) |

---

## Atribut yang dapat ditetapkan pengguna

Atribut yang Anda berikan sendiri untuk memilih ikut styling atau perilaku bersama. Sebagian di antaranya (misalnya atribut
label tertanam di bawah) juga ditetapkan secara internal oleh komponen untuk markup miliknya sendiri, tetapi computer data attribute
bersama tidak menambahkannya ke konten pengguna. Berikan sebagai prop pada elemen yang ingin dipengaruhi dan computer data attribute bersama meneruskannya ke DOM tanpa perubahan.

| Atribut                        | Penggunaan                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | Kontrol animasi ikon                   |
| `data-hx-button-min-width`       | Lebar minimum tombol kustom              |
| `data-hx-label-check-msg`        | Teks pesan pemeriksaan validasi            |
| `data-hx-label-svg-icon`         | Penanda ikon label; gabungkan dengan `data-hx-label-input-embed` untuk label ikon di dalam input (jangan tambahkan penanda prefix/suffix pada label ikon) |
| `data-hx-label-input-embed`      | Sematkan `HxLabel` di dalam `prefix`/`suffix` input; berpasangan dengan `data-hx-label-svg-icon` dan penanda sisi di bawah |
| `data-hx-label-input-prefix`     | Tandai label teks tertanam sebagai bagian dari `prefix` input (memerlukan `data-hx-label-input-embed`); menambahkan padding horizontal default 8px, 4px di sisi menghadap ikon di samping label ikon, dan menghilangkan padding kiri duplikat dari setiap label prefix teks berikutnya |
| `data-hx-label-input-suffix`     | Tandai label teks tertanam sebagai bagian dari `suffix` input (memerlukan `data-hx-label-input-embed`); menambahkan padding horizontal default 8px, 4px di sisi menghadap ikon di samping label ikon, dan menghilangkan padding kiri duplikat dari setiap label suffix teks berikutnya |
| `data-hx-margin-t`               | Margin atas kustom                        |
| `data-hx-margin-r`               | Margin kanan kustom                      |
| `data-hx-margin-b`               | Margin bawah kustom                     |
| `data-hx-margin-l`               | Margin kiri kustom                       |
| `data-hx-flex-cell-grow`         | Faktor grow sel flex                    |
| `data-hx-align-self`             | Perataan diri sel flex / grid          |
| `data-hx-grid-cell-row`          | Awal baris sel grid                      |
| `data-hx-grid-cell-rows`         | Rentang baris sel grid                       |
| `data-hx-grid-cell-col`          | Awal kolom sel grid                   |
| `data-hx-grid-cell-cols`         | Rentang kolom sel grid                    |
| `data-hx-justify-self`           | Perataan sendiri sel grid             |
| `data-hx-first-element`          | Target fokus yang ditetapkan pengguna untuk overlay     |

---

## Styling dengan Data Attribute

Karena setiap komponen mengekspos state-nya melalui atribut `data-hx-*`, Anda dapat menargetkan state yang presisi langsung di CSS:

```css
/* Red solid button */
[data-hx-button][data-hx-color="danger"][data-hx-button-variant="solid"] {
    /* custom styles */
}

/* Checked checkbox */
[data-hx-checkbox][data-hx-checkbox-checked] {
    /* custom styles */
}

/* Active tab header */
[data-hx-tab-header][data-hx-tab-active] {
    /* custom styles */
}

/* Collapsed panel body */
[data-hx-panel-body][data-hx-panel-collapsed] {
    display: none;
}
```

Penanda tipe komponen (`data-hx-button`, `data-hx-input`, …) selalu ditulis pada elemen root komponen, sehingga menjadi jangkar selector yang andal.
