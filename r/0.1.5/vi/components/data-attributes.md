# Thuộc tính data-hx-*

Tất cả thành phần dùng thuộc tính `data-hx-*` cho selector CSS và trạng thái nội bộ. Mọi thuộc tính được tạo bởi các computer thuộc tính data dùng chung trong `src/utils/props.ts`, được điều khiển bởi prop chuyên dụng hoặc bởi prop `data-*` truyền thẳng qua:

## HxOmittedDataAttributes

Được quản lý **nội bộ** bởi các thành phần. Bị loại khỏi props công khai — đặt chúng từ bên ngoài không có hiệu lực vì thành phần luôn ghi giá trị của riêng nó. Một số là dấu hiệu loại (luôn hiện diện), số khác mang trạng thái (chỉ hiện diện khi hoạt động).

### Dấu hiệu loại thành phần

Mỗi thành phần ghi dấu hiệu loại của riêng nó trên phần tử DOM gốc dưới dạng `<div data-hx-xxx="">`.

| Attribute              | Component                              | Usage                             |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — chỉ được ghi khi khai báo quy tắc `$check` (`handle` khác null) |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — wrapper bố cục của HOC, được ghi bất kể quy tắc |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — wrapper bố cục của HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — hàng đầu chứa nhãn và biểu tượng |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span văn bản nhãn |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span biểu tượng tooltip |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | loại biểu tượng dựng sẵn `required` / `info` / `question`; vắng mặt với biểu tượng tùy chỉnh |

### Root / Portal / Theme / Ngôn ngữ

| Attribute             | Component                                           | Usage                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — container ứng dụng ngoài cùng                                                                   |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — id duy nhất của root đó, dùng để giới hạn việc phân phát kiểm tra cho nó                  |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — đích portal trong `document.body`                                                        |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — id instance overlay, dùng để giới hạn việc phân phát kiểm tra cho overlay đó            |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` trên `[data-hx-root]` và `[data-hx-portal-root]` — mã theme hiện tại, khả dụng cho selector CSS của người tiêu thụ |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` trên `[data-hx-root]` và `[data-hx-portal-root]` — ngôn ngữ hiện tại           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` trên `<html>` và `<body>` — áp dụng reset toàn cục                            |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | được đặt trên `<body>` khi một lớp popup đang mở; lưu giá trị `pointer-events` gốc trước khi nó được đặt thành `none`     |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (các root đã bind: tabs root, tab header, tab body, panel root, overlay portal root) | ghi bởi `bind()`; giá trị là tên ngữ cảnh đã đăng ký, phần tử còn mang handle ngữ cảnh khóa bằng symbol — xem [Hooks](/components/hooks#usehxhierarchy) |

### Chung

Các thuộc tính này được tạo bởi các giao diện prop dùng chung (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, v.v.) và được ghi lên phần tử DOM gốc của mọi thành phần qua `DOMUtils.exposePropsToDOM`, hoặc điều khiển mệnh lệnh qua `setAttribute`/`removeAttribute`.

`DOMUtils.exposePropsToDOM` chuẩn hóa giá trị trước khi chúng chạm DOM, nên prop boolean và dạng thuộc tính có thể hoán đổi cho nhau:

- `data-hx-visible`: `true` / `''` / mọi giá trị không phải `false` render `''`; chỉ `false` render `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` render `''`; mọi giá trị khác (kể cả `false`) bỏ thuộc tính hoàn toàn
- Đây là lý do `data-hx-disabled={disabled}` có thể truyền một boolean thô trên phần tử nội bộ — computer chuyển đổi nó, không phải React render `="true"`

| Attribute                 | Component                                                                                                                                                                                                                                                                                                                           | Usage                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — đường dẫn dữ liệu reactive |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` khi hiển thị, `'no'` khi ẩn                     |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` khi bật, `''` khi bị vô hiệu hóa           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` khi không readonly, `''` khi readonly      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` khi popup mở  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` khi chuột vào |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | giá trị prop `{color}`                                |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` khi prop `border` là true, vắng mặt nếu không     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — màu border                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (chỉ HxBadge, nửa chiều cao badge) hoặc giá trị từ prop `borderRadius`          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | giá trị prop `{paddingX}`                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | giá trị prop `{paddingY}`                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | giá trị prop `{paddingT}`                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | giá trị prop `{paddingB}`                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | giá trị prop `{marginX}`                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | giá trị prop `{marginY}`                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | giá trị prop `{gapX}`                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | giá trị prop `{gapY}`                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | giá trị prop `{justifyItems}`                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | giá trị prop `{justifyContent}`                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | giá trị prop `{alignItems}`                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | giá trị prop `{alignContent}`                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | giá trị prop `{minWidth}`                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | giá trị prop `{width}`                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | giá trị prop `{maxWidth}`                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | giá trị prop `{minHeight}`                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | giá trị prop `{height}`                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | giá trị prop `{maxHeight}`                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` hoặc `error` khi thông điệp đang hiển thị, bị bỏ khi kiểm tra đạt |

### Biểu tượng SVG

| Attribute               | Component                                            | Usage                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | Tất cả 62 thành phần biểu tượng dưới `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — định danh biểu tượng |

### Label

| Attribute                         | Component                | Usage                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — nội dung văn bản nhãn                         |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — nền không trong suốt khi prop `opaque` là true |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — văn bản thụt vào khi prop `indent` là true |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — con trỏ pointer khi đặt prop `clickable` |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — hiệu ứng hover khi đặt prop `hoverable`   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — trạng thái active/đã chọn                      |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — văn bản placeholder bên trong input |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — cắt nhãn/placeholder thành một dòng với dấu ba chấm |

### Badge

| Attribute                     | Component | Usage                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — biến thể từ prop `variant`                   |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — kích thước từ prop `size`                          |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — bo góc từ prop `borderRadius`, `"round"` = nửa chiều cao badge |

### Input

| Attribute             | Component    | Usage                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — wrapper input           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — phần tử input bên trong |

### Textarea

| Attribute                           | Component    | Usage                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — wrapper textarea                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — số hàng từ prop `rows`            |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — số hàng tối đa từ prop `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — thay đổi kích thước từ prop `resize` |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — lớp phủ placeholder             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — bộ đếm giới hạn ký tự       |

### Checkbox / MCheckbox

| Attribute                      | Component     | Usage                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — trạng thái đã chọn                              |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — phần tử hoạt ảnh màn che                       |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — biểu tượng tick, kích thước theo quy tắc checkbox  |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — hướng bố cục từ prop `direction`       |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — số làn, 1–10, từ `lanes`                       |

### Radio / MRadio

| Attribute                   | Component  | Usage                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — trạng thái đã chọn          |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — phần tử hoạt ảnh màn che   |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — hướng bố cục       |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — số làn, 1–10               |

### Select

| Attribute                | Component  | Usage                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — biểu tượng caret và xóa |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — span nhãn đã chọn bên trong trigger                             |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — container tùy chọn trong popup                                           |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — các mục tùy chọn riêng lẻ trong popup                                   |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — `value` của tùy chọn                                 |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — input lọc bên trong popup                                                |

### MSelect

| Attribute                          | Component   | Usage                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span nhãn đã chọn trong trigger |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — badge tràn `+N`               |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — danh sách badge trong trigger   |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | hiện diện khi trigger render ở chế độ compact                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — input lọc bên trong popup              |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — nút caret                     |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — container tùy chọn trong popup          |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — các mục tùy chọn riêng lẻ trong popup  |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — `value` của tùy chọn            |

### Options-Label

| Attribute                        | Component       | Usage                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | giá trị model đã liên kết (giá trị mảng nối bằng `,`)                     |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` giữa các nhãn đã phân giải |

### DateTimePicker

| Attribute           | Component          | Usage                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — biểu tượng lịch và xóa |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — container bảng của popup                                                  |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | thanh đầu trang, thanh footer (Today / clear / OK), hàng nhập thời gian của popup        |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | container bảng ngày / tháng / năm                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | đường kẻ giữa đầu trang ngày trong tuần và lưới ngày                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | nhãn cột ngày trong tuần; giá trị là khóa ngày trong tuần (ví dụ `mon`)               |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | đánh dấu các cột cuối tuần và ô ngày cuối tuần                                        |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | nút đầu trang và footer: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | span nội tuyến bên trong nhãn ô với tên kỷ nguyên của ngày đó        |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | span nội tuyến với các tên kỷ nguyên thay thế nối bằng ` / ` (ranh giới kỷ nguyên) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | trên mọi ô lưới; giá trị là khóa Gregory của ô (số ngày trong tháng / tháng / năm) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | đánh dấu các ô BCE trong bảng ngày / tháng                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | đánh dấu các ô vượt quá năm 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | trạng thái hiển thị bảng khi chuyển: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | ngày / tháng / năm mà điểm nổi bật lưới đang đứng                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | đánh dấu ô khớp ngày / tháng / năm của giá trị model           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | đánh dấu các ô ngày thuộc tháng đang hiển thị                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | một input phần thời gian: giá trị là `hour` / `minute` / `second`                    |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | đường kẻ trang trí 1px ở đầu hàng thời gian                                       |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | nhãn `:` giữa các input phần thời gian                                                 |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | hiện diện khi định dạng có phần phút / giây                          |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | phần tử phân cách bên trong thanh footer                                        |

### Button

| Attribute                       | Component                                                   | Usage                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — biến thể từ prop `variant`    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — chuyển đổi chữ hoa            |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — nút biểu tượng nhúng trong input |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — nút biểu tượng chỉ SVG              |

### Actions

| Attribute                 | Component   | Usage                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — container tùy chọn trong popup |

### Upload

| Attribute                          | Component                                          | Usage                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — wrapper trigger                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — thông điệp lỗi                   |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — biểu tượng kéo và thả              |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — văn bản upload kéo và thả         |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — văn bản mô tả kéo và thả           |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — trang trí border dưới      |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — container danh sách tệp                |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — mục tệp riêng lẻ                       |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — mục tệp có lỗi                    |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — phần chi tiết tệp              |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — tên tệp                           |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — phần mở rộng tệp              |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — kích thước tệp                    |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — nút upload lại                |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — nút tải xuống               |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — nút xem trước                |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — nút xóa                       |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — biểu tượng trạng thái đang upload |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — hàng bọc các nút hành động      |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — phần trăm tiến độ upload   |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — thông điệp lỗi theo từng tệp |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — container ảnh thu nhỏ          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — biểu tượng giữ chỗ cho tệp không phải ảnh |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — ảnh thu nhỏ                        |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — biểu tượng trigger gallery      |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — văn bản trigger gallery        |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — backdrop modal               |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — trạng thái modal xem trước |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — container nội dung xem trước  |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — tỷ lệ zoom của ảnh xem trước   |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — biên vùng xem trước              |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — phần tử ảnh đã zoom        |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — hàng hành động footer của xem trước |

`data-hx-upload-color` đã bị bỏ: upload giờ ghi `data-hx-color` dùng chung (qua prop `color` thông qua computer của nó). `data-hx-upload-variant` vẫn được ghi từ prop `variant`.

### Separator

| Attribute                     | Component     | Usage                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — ngang/dọc |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — độ dài hoặc chiều cao đường       |

### Callout

| Attribute                    | Component   | Usage                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — vùng nền        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — vùng nội dung              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — vùng biểu tượng                    |

Màu callout không có thuộc tính riêng — `kind` phân giải thành một màu trong bảng màu, mà thành phần ghi thành `data-hx-color` trên `data-hx-callout-background`.

### Flex / Grid

| Attribute                | Component | Usage                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — hướng hàng/cột |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — đã bật xuống dòng               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — số cột              |

### Panel

| Attribute                       | Component                | Usage                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — panel có thể thu gọn                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — trạng thái thu gọn (qua setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — container đầu trang                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — văn bản tiêu đề                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — nút bật/tắt thu gọn           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — container thân                          |

### Tabs

| Attribute                              | Component                  | Usage                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — đánh dấu vị trí chỉ báo tab đang hoạt động |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — chỉ số tab đang hoạt động                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — dấu hiệu tab đang hoạt động                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — container đầu trang tab                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — đầu trang tab riêng lẻ                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — container thân tab                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — thân tab riêng lẻ                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — dấu hiệu chỉ số tab                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — chỉ số tab                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — chỉ báo gạch chân tab đang hoạt động        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — tab "xem thêm" khi tràn                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (nội bộ)        | `<div data-hx-tabs-state-indicator="">` — phần tử trạng thái nội bộ bên trong nội dung; mang `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Attribute                              | Component      | Usage                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — tổng số trang         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — hiển thị tổng số mục   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — khóa i18n "Total" |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — khóa i18n "Items" |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — bộ chọn kích thước trang      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — số trang hiện tại    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — khóa i18n "/"    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — khóa i18n ","      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — giá trị kích thước trang   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — khóa i18n "/ Page"    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — tổng số đếm     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — trang trước         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — trang sau             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — lớp phủ đang tải             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — vị trí chỉ báo xoay                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — lớp phủ hoạt động trong khi callback thay đổi đang chạy        |

### Overlay

| Attribute                   | Component           | Usage                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — phần tử backdrop                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — trạng thái hoạt ảnh overlay (qua setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — wrapper nội dung toast                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — hàng biểu tượng + thông điệp                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — biểu tượng theo loại                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — văn bản thông điệp                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — hàng nút footer                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — thanh tiến độ tự động ẩn                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — trạng thái hoạt ảnh ẩn  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — wrapper nội dung alert                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — hàng biểu tượng + thông điệp                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — biểu tượng theo kind                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — văn bản thông điệp                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — hàng nút footer                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — dấu hiệu dialog                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — dấu hiệu drawer                                           |

### Popup

| Attribute                        | Component          | Usage                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — trạng thái vòng đời popup (qua setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — bỏ qua hoạt ảnh mở/đóng |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — giới hạn cho popup select                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — giới hạn cho popup m-select                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — giới hạn cho popup actions                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — giới hạn cho popup date-time-picker                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — giới hạn cho popup sắp xếp của bảng           |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — giới hạn cho popup lọc của bảng             |

### Table

| Attribute | Component | Usage |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — dấu hiệu thành phần |
| `data-hx-table-layout` | `HxTableLayout` | container grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | container đầu trang / thân |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | thành phần ô | các ô đầu trang / thân riêng lẻ |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | ô đầu trang | vị trí lưới của ô |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | ô thân | vị trí lưới của ô |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | mọi ô | giá trị vị trí lưới (số hàng / cột); phép tính offset dính đọc chúng |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | ô | dấu hiệu mép dính |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | ô | cột đầu / cuối của phạm vi dính; nơi vẽ bóng mép dính |
| `data-hx-table-cell-block-end` / `-inline-end` | ô thân | hàng cuối / cột cuối của khối thân; chỗ giữ đối xứng cho styling mép |
| `data-hx-table-cell-last-row` | ô thân | hiện diện trên các ô của hàng thân cuối |
| `data-hx-table-cell-z-index` | ô thân | giá trị thứ tự xếp chồng cho các ô dính |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | ô | khả năng hiển thị đường lưới |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | ô | sọc hàng |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | ô thân | trạng thái hàng lồng nhau |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | hàng thân | dấu hiệu hàng lồng nhau thu gọn / mở rộng trên wrapper hàng |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | ô thân | hàng nhóm |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | toán tử hàng lồng nhau | nút mở rộng/thu gọn |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | cột chỉ số hàng | đánh số hàng |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | ô tự động lấp | chỗ giữ cho khoảng trống |
| `data-hx-table-body-no-data-cell` | thân rỗng | ô "không có dữ liệu" |
| `data-hx-table-toolbar` | `HxTableToolbar` | container thanh công cụ; chỉ render khi khai báo sắp xếp/lọc/fuzzy |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | hàng tiêu chí (input mờ + nút sắp xếp/lọc) và khoảng giãn linh hoạt của nó |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | hàng tiêu chí đã áp dụng (render khi tiêu chí sắp xếp/lọc đang hoạt động) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | input lọc mờ |
| `data-hx-table-toolbar-button` | nút thanh công cụ | giá trị là `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | hàng đã áp dụng | badge tiêu chí sắp xếp đã áp dụng (biểu tượng asc/desc) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | hàng đã áp dụng | badge tiêu chí lọc đã áp dụng và nhãn phương thức của nó |
| `data-hx-table-sort-columns` / `-sort-column` | popup sắp xếp | container danh sách cột có thứ tự / một hàng mỗi cột sắp xếp |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | popup sắp xếp | chỉ số hàng, khóa cột và nút bật/tắt asc/desc |
| `data-hx-table-sort-more-column` / `-no-sort-column` | popup sắp xếp | select thêm cột / nhãn trạng thái rỗng |
| `data-hx-table-sort-button` / `-sort-operators` | popup sắp xếp | hàng nút xác nhận/hủy/xóa |
| `data-hx-active` | popup sắp xếp | đánh dấu hướng asc/desc đang hoạt động trên một hàng sắp xếp |
| `data-hx-table-filter-columns` / `-filter-column` | popup lọc | container danh sách cột có thứ tự / một hàng mỗi cột lọc |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | popup lọc | chỉ số hàng, khóa cột, bộ chọn phương thức, trình biên tập giá trị |
| `data-hx-table-filter-column-button` | popup lọc | nút xóa theo từng hàng |
| `data-hx-table-filter-more-column` / `-no-filter-column` | popup lọc | select thêm cột / nhãn trạng thái rỗng |
| `data-hx-table-filter-button` / `-filter-operators` | popup lọc | hàng nút xác nhận/hủy/xóa |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | footer và khoảng giãn |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | vùng nội dung | trạng thái cuộn/dính |

### Tooltip

| Attribute | Component | Usage |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | dấu hiệu gốc |
| `data-hx-tooltip-content` | `HxTooltip` | phần tử nội dung |
| `data-hx-tooltip-arrow` | `HxTooltip` | phần tử mũi tên |
| `data-hx-tooltip-handle` | `HxTooltip` | id handle của instance, được ghi trên `[data-hx-portal-root]` của tooltip |
| `data-hx-tooltip-position` | `HxTooltip` | vị trí đã phân giải |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | hướng trigger là RTL |
| `data-hx-tooltip-podium` | bất kỳ thành phần nào có prop `tooltip` | được ghi bởi `usePropsToDomExpose` trên các phần tử mang tooltip; hover tooltip bên trong dừng lan truyền ở podium gần nhất |

### Tạm thời

| Attribute                                 | Component  | Usage                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — lưu giá trị display gốc trước khi ẩn một tùy chọn trong lúc lọc |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | cùng cơ chế như `HxSelect`, cho popup chọn nhiều                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (đặt), `HxSelect` (tôn trọng) | khóa các điểm kích hoạt của select mà không có trạng thái disabled thị giác — xem [Khái niệm chung](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | `DOMUtils` repeated-event guard | thuộc tính tạm thời được giữ trong khi trình xử lý được bảo vệ đang chạy (`data-hx-aemt-suppress-error-report=""` chọn không báo lỗi timeout) — xem [Tiện ích](/components/utilities#repeated-event-guard) |

---

## Thuộc tính do người dùng đặt

Các thuộc tính bạn tự truyền để chọn tham gia styling hoặc hành vi dùng chung. Một số trong chúng (ví dụ các thuộc tính nhãn nhúng bên dưới) cũng được các thành phần tự đặt cho markup của riêng chúng, nhưng các computer thuộc tính data dùng chung không thêm chúng vào nội dung người dùng. Truyền chúng dưới dạng prop trên phần tử bạn muốn tác động và các computer thuộc tính data dùng chung sẽ chuyển tiếp chúng tới DOM nguyên vẹn.

| Attribute                        | Usage                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | Điều khiển hoạt ảnh biểu tượng           |
| `data-hx-button-min-width`       | Chiều rộng tối thiểu tùy chỉnh của nút    |
| `data-hx-label-check-msg`        | Văn bản thông điệp kiểm tra hợp lệ        |
| `data-hx-label-svg-icon`         | Dấu hiệu biểu tượng nhãn; kết hợp với `data-hx-label-input-embed` cho nhãn biểu tượng bên trong input (không thêm dấu prefix/suffix cho nhãn biểu tượng) |
| `data-hx-label-input-embed`      | Nhúng một `HxLabel` bên trong `prefix`/`suffix` của input; ghép với `data-hx-label-svg-icon` và các dấu phía bên dưới |
| `data-hx-label-input-prefix`     | Đánh dấu nhãn văn bản nhúng là một phần của `prefix` input (yêu cầu `data-hx-label-input-embed`); thêm padding ngang mặc định 8px, 4px ở phía giáp biểu tượng khi cạnh nhãn biểu tượng, và loại bỏ padding trái bị trùng lặp từ mọi nhãn prefix văn bản kế tiếp |
| `data-hx-label-input-suffix`     | Đánh dấu nhãn văn bản nhúng là một phần của `suffix` input (yêu cầu `data-hx-label-input-embed`); thêm padding ngang mặc định 8px, 4px ở phía giáp biểu tượng khi cạnh nhãn biểu tượng, và loại bỏ padding trái bị trùng lặp từ mọi nhãn suffix văn bản kế tiếp |
| `data-hx-margin-t`               | Lề trên tùy chỉnh                        |
| `data-hx-margin-r`               | Lề phải tùy chỉnh                       |
| `data-hx-margin-b`               | Lề dưới tùy chỉnh                        |
| `data-hx-margin-l`               | Lề trái tùy chỉnh                       |
| `data-hx-flex-cell-grow`         | Hệ số giãn của ô flex                    |
| `data-hx-align-self`             | Căn chỉnh tự thân của ô flex / grid      |
| `data-hx-grid-cell-row`          | Hàng bắt đầu của ô grid                  |
| `data-hx-grid-cell-rows`         | Số hàng chiếm của ô grid                 |
| `data-hx-grid-cell-col`          | Cột bắt đầu của ô grid                   |
| `data-hx-grid-cell-cols`         | Số cột chiếm của ô grid                  |
| `data-hx-justify-self`           | Tự căn chỉnh của ô grid                  |
| `data-hx-first-element`          | Mục tiêu focus do người dùng đặt cho overlay |

---

## Styling bằng thuộc tính data

Vì mọi thành phần phơi bày trạng thái của nó qua thuộc tính `data-hx-*`, bạn có thể nhắm tới một trạng thái chính xác trực tiếp trong CSS:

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

Dấu hiệu loại thành phần (`data-hx-button`, `data-hx-input`, …) luôn được ghi trên phần tử gốc của thành phần, nên nó là điểm neo selector đáng tin cậy.
