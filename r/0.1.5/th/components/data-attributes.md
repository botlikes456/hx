# แอตทริบิวต์ data-hx-*

คอมโพเนนต์ทั้งหมดใช้แอตทริบิวต์ `data-hx-*` สำหรับตัวเลือก CSS และสถานะภายใน แอตทริบิวต์ทุกตัวถูกสร้างโดย computer ของ shared data attribute ใน `src/utils/props.ts` ซึ่งขับเคลื่อนโดยพร็อพเฉพาะหรือพร็อพ `data-*` ที่ส่งผ่านโดยตรง:

## HxOmittedDataAttributes

จัดการ **ภายใน** โดยคอมโพเนนต์ ถูกยกเว้นจากพร็อพสาธารณะ — การตั้งค่าจากภายนอกจะไม่มีผลเพราะคอมโพเนนต์เขียนค่าของตัวเองเสมอ บางตัวเป็น type marker (มีอยู่เสมอ) บางตัวเก็บสถานะ (มีเฉพาะเมื่อทำงานอยู่)

### ตัวบอกชนิดคอมโพเนนต์

แต่ละคอมโพเนนต์เขียน type marker ของตัวเองบนอิลิเมนต์ DOM รูทเป็น `<div data-hx-xxx="">`

| แอตทริบิวต์              | คอมโพเนนต์                              | การใช้งาน                             |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — เขียนเฉพาะเมื่อประกาศกฎ `$check` (`handle` ที่ไม่เป็น null) |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — wrapper เลย์เอาต์ของ HOC เขียนเสมอไม่ว่ามีกฎหรือไม่ |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — wrapper เลย์เอาต์ของ HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — แถวแรกที่เก็บเลเบิลและไอคอน |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span ข้อความเลเบิล |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span ไอคอนทูลทิป |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | ชนิดไอคอนที่ตั้งไว้ล่วงหน้า `required` / `info` / `question`; ไม่มีสำหรับไอคอนที่กำหนดเอง |

### Root / Portal / ธีม / ภาษา

| แอตทริบิวต์             | คอมโพเนนต์                                           | การใช้งาน                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — คอนเทนเนอร์แอปชั้นนอกสุด                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — ไอดีไม่ซ้ำของรูทนั้น ใช้จำกัดขอบเขตการส่ง check ไปยังมัน                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — ปลายทางพอร์ทัลใน `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — ไอดีอินสแตนซ์ overlay ใช้จำกัดขอบเขตการส่ง check ไปยัง overlay นั้น                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` บน `[data-hx-root]` และ `[data-hx-portal-root]` — รหัสธีมปัจจุบัน ใช้ได้กับตัวเลือก CSS ของผู้บริโภค |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` บน `[data-hx-root]` และ `[data-hx-portal-root]` — ภาษาปัจจุบัน           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` บน `<html>` และ `<body>` — ใช้การรีเซ็ตส่วนกลาง                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | ตั้งบน `<body>` ขณะเลเยอร์ป็อปอัปเปิดอยู่; บันทึกค่า `pointer-events` เดิมก่อนตั้งเป็น `none`         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (รูทที่ผูก: รูท tabs, ส่วนหัว tab, เนื้อหา tab, รูท panel, รูทพอร์ทัล overlay) | เขียนโดย `bind()`; ค่าคือชื่อคอนเท็กซ์ที่ลงทะเบียน อิลิเมนต์ยังถือ handle คอนเท็กซ์แบบ symbol-keyed — ดู [Hooks](/components/hooks#usehxhierarchy) |

### ทั่วไป

แอตทริบิวต์เหล่านี้ถูกสร้างโดยอินเทอร์เฟซพร็อพร่วม (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps`, ฯลฯ)
และเขียนไปยังอิลิเมนต์ DOM รูทของทุกคอมโพเนนต์ผ่าน `DOMUtils.exposePropsToDOM` หรือควบคุมแบบ imperative ผ่าน `setAttribute`/`removeAttribute`

`DOMUtils.exposePropsToDOM` ปรับรูปแบบค่าก่อนถึง DOM ดังนั้นพร็อพแบบบูลีนและรูปแบบแอตทริบิวต์ใช้แทนกันได้:

- `data-hx-visible`: `true` / `''` / ค่าใด ๆ ที่ไม่ใช่ `false` แสดงเป็น `''`; มีเพียง `false` ที่แสดง `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` แสดงเป็น `''`; ค่าอื่นใด (รวมถึง `false`) ลบแอตทริบิวต์ออกทั้งหมด
- นี่คือเหตุผลที่ `data-hx-disabled={disabled}` อาจส่งบูลีนดิบที่อิลิเมนต์ภายในได้ — computer แปลงมัน ไม่ใช่ React เรนเดอร์ `="true"`

| แอตทริบิวต์                 | คอมโพเนนต์                                                                                                                                                                                                                                                                                                                           | การใช้งาน                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — พาธข้อมูลรีแอกทีฟ     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` เมื่อแสดงผล, `'no'` เมื่อซ่อน                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` เมื่อเปิดใช้งาน, `''` เมื่อปิดใช้งาน           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` เมื่อไม่ใช่ readonly, `''` เมื่อ readonly      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` เมื่อเปิดป็อปอัป  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` เมื่อเมาส์เข้า |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | ค่าพร็อพ `{color}`                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` เมื่อพร็อพ `border` เป็น true, ไม่มีมิฉะนั้น     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — สีเส้นขอบ                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (เฉพาะ HxBadge ครึ่งหนึ่งของความสูงแบดจ์) หรือค่าจากพร็อพ `borderRadius`          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | ค่าพร็อพ `{paddingX}`                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | ค่าพร็อพ `{paddingY}`                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | ค่าพร็อพ `{paddingT}`                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | ค่าพร็อพ `{paddingB}`                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | ค่าพร็อพ `{marginX}`                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | ค่าพร็อพ `{marginY}`                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | ค่าพร็อพ `{gapX}`                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | ค่าพร็อพ `{gapY}`                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | ค่าพร็อพ `{justifyItems}`                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | ค่าพร็อพ `{justifyContent}`                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | ค่าพร็อพ `{alignItems}`                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | ค่าพร็อพ `{alignContent}`                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | ค่าพร็อพ `{minWidth}`                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | ค่าพร็อพ `{width}`                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | ค่าพร็อพ `{maxWidth}`                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | ค่าพร็อพ `{minHeight}`                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | ค่าพร็อพ `{height}`                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | ค่าพร็อพ `{maxHeight}`                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` หรือ `error` ขณะแสดงข้อความ, ถูกทิ้งเมื่อ check ผ่าน |

### ไอคอน SVG

| แอตทริบิวต์               | คอมโพเนนต์                                            | การใช้งาน                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | ไอคอนทั้ง 62 คอมโพเนนต์ใต้ `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — ตัวระบุไอคอน |

### Label

| แอตทริบิวต์                         | คอมโพเนนต์                | การใช้งาน                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — เนื้อหาข้อความเลเบิล                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — พื้นหลังทึบเมื่อพร็อพ `opaque` เป็น true   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — ข้อความเยื้องเมื่อพร็อพ `indent` เป็น true  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — เคอร์เซอร์ pointer เมื่อตั้งพร็อพ `clickable` |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — เอฟเฟกต์ hover เมื่อตั้งพร็อพ `hoverable`   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — สถานะ active/selected                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — ข้อความตัวแทนในอินพุต       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — ตัดเลเบิล/ข้อความตัวแทนเป็นบรรทัดเดียวพร้อมจุดไข่ปลา |

### Badge

| แอตทริบิวต์                     | คอมโพเนนต์ | การใช้งาน                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — ตัวแปรจากพร็อพ `variant`                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — ขนาดจากพร็อพ `size`                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — รัศมีมุมจากพร็อพ `borderRadius`, `"round"` = ครึ่งหนึ่งของความสูงแบดจ์ |

### Input

| แอตทริบิวต์             | คอมโพเนนต์    | การใช้งาน                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — wrapper ของอินพุต           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — อิลิเมนต์อินพุตภายใน |

### Textarea

| แอตทริบิวต์                           | คอมโพเนนต์ | การใช้งาน                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — wrapper ของ textarea                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — จำนวนแถวจากพร็อพ `rows`        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — แถวสูงสุดจากพร็อพ `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — การปรับขนาดจากพร็อพ `resize`    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — โอเวอร์เลย์ข้อความตัวแทน             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — ตัวนับจำกัดอักขระ    |

### Checkbox / MCheckbox

| แอตทริบิวต์                      | คอมโพเนนต์     | การใช้งาน                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — สถานะถูกเลือก                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — อิลิเมนต์แอนิเมชันม่าน                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — ไอคอนเครื่องหมาย กำหนดขนาดตามกฎของ checkbox            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — ทิศทางเลย์เอาต์จากพร็อพ `direction` |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — จำนวนเลน 1–10 จาก `lanes`            |

### Radio / MRadio

| แอตทริบิวต์                   | คอมโพเนนต์  | การใช้งาน                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — สถานะถูกเลือก               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — อิลิเมนต์แอนิเมชันม่าน  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — ทิศทางเลย์เอาต์   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — จำนวนเลน 1–10      |

### Select

| แอตทริบิวต์                | คอมโพเนนต์  | การใช้งาน                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — ไอคอน caret และล้าง |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — span เลเบิลที่เลือกภายในทริกเกอร์ |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — คอนเทนเนอร์ตัวเลือกในป็อปอัป                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — รายการตัวเลือกแต่ละรายการในป็อปอัป                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — `value` ของตัวเลือก                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — อินพุตตัวกรองในป็อปอัป                                        |

### MSelect

| แอตทริบิวต์                          | คอมโพเนนต์   | การใช้งาน                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span เลเบิลที่เลือกในทริกเกอร์ |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — แบดจ์ส่วนเกิน `+N`       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — รายการแบดจ์ในทริกเกอร์        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | มีเมื่อทริกเกอร์เรนเดอร์ในโหมดกะทัดรัด                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — อินพุตตัวกรองในป็อปอัป       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — ปุ่ม caret                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — คอนเทนเนอร์ตัวเลือกในป็อปอัป             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — รายการตัวเลือกแต่ละรายการในป็อปอัป       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — `value` ของตัวเลือก           |

### Options-Label

| แอตทริบิวต์                        | คอมโพเนนต์       | การใช้งาน                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | ค่าโมเดลที่ผูก (ค่าอาร์เรย์เชื่อมด้วย `,`)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` ระหว่างเลเบิลที่แก้แล้ว  |

### DateTimePicker

| แอตทริบิวต์           | คอมโพเนนต์          | การใช้งาน                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — ไอคอนปฏิทินและล้าง |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — คอนเทนเนอร์แผงป็อปอัป                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | แถบส่วนหัวป็อปอัป, แถบส่วนท้าย (Today / clear / OK), แถวอินพุตเวลา                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | คอนเทนเนอร์แผงวัน / เดือน / ปี                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | เส้นแบ่งระหว่างส่วนหัววันในสัปดาห์กับกริดวัน                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | เลเบิลคอลัมน์วันในสัปดาห์; ค่าคือคีย์วัน เช่น `mon`                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | ทำเครื่องหมายคอลัมน์วันหยุดและเซลล์วันหยุด                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | ปุ่มส่วนหัวและส่วนท้าย: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | span ในบรรทัดภายในเลเบิลเซลล์พร้อมชื่อยุคของวันนั้น         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | span ในบรรทัดพร้อมชื่อยุคทางเลือกที่เชื่อมด้วย ` / ` (ขอบเขตยุค) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | บนทุกเซลล์กริด; ค่าคือคีย์เกรกอเรียนของเซลล์ (วันในเดือน / เดือน / เลขปี) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | ทำเครื่องหมายเซลล์ BCE ในแผงวัน / เดือน                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | ทำเครื่องหมายเซลล์เกินปี 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | สถานะการแสดงแผงขณะสลับ: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | วัน / เดือน / ปีที่ไฮไลต์กริดอยู่ใน                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | ทำเครื่องหมายเซลล์ที่ตรงกับวัน / เดือน / ปีของค่าโมเดล           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | ทำเครื่องหมายเซลล์วันที่อยู่ในเดือนที่แสดง                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | อินพุตส่วนเวลา: ค่าคือ `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | เส้นตกแต่ง 1px ที่ต้นแถวเวลา                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | เลเบิล `:` ระหว่างอินพุตส่วนเวลา                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | มีเมื่อรูปแบบรวมส่วนนาที / วินาที              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | อิลิเมนต์ตัวคั่นภายในแถบส่วนท้าย                                                 |

### Button

| แอตทริบิวต์                       | คอมโพเนนต์                                                   | การใช้งาน                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — ตัวแปรจากพร็อพ `variant`    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — การแปลงข้อความเป็นตัวพิมพ์ใหญ่       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — ปุ่มไอคอนที่ฝังในอินพุต |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — ปุ่มไอคอนแบบ SVG อย่างเดียว                 |

### Actions

| แอตทริบิวต์                 | คอมโพเนนต์   | การใช้งาน                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — คอนเทนเนอร์ตัวเลือกในป็อปอัป |

### Upload

| แอตทริบิวต์                          | คอมโพเนนต์                                          | การใช้งาน                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — wrapper ทริกเกอร์                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — ข้อความข้อผิดพลาด                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — ไอคอนลากและวาง                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — ข้อความอัปโหลดแบบลากและวาง        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — ข้อความคำอธิบายลากและวาง    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — เส้นขอบล่างตกแต่ง  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — คอนเทนเนอร์รายการไฟล์                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — รายการไฟล์แต่ละไฟล์                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — รายการไฟล์ที่มีข้อผิดพลาด             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — ส่วนรายละเอียดไฟล์           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — ชื่อไฟล์                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — นามสกุลไฟล์               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — ขนาดไฟล์                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — ปุ่มลองอัปโหลดใหม่          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — ปุ่มดาวน์โหลด            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — ปุ่มดูตัวอย่าง              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — ปุ่มลบ                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — ไอคอนสถานะกำลังอัปโหลด        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — แถวที่ห่อปุ่มการทำงาน |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — เปอร์เซ็นต์ความคืบหน้าการอัปโหลด |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — ข้อความข้อผิดพลาดต่อไฟล์      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — คอนเทนเนอร์ภาพย่อ          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — ไอคอนตัวแทนไฟล์ที่ไม่ใช่ภาพ  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — ภาพย่อ                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — ไอคอนทริกเกอร์แกลเลอรี          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — ข้อความทริกเกอร์แกลเลอรี         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — แบ็กดร็อปโมดัล             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — สถานะโมดัลดูตัวอย่าง     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — คอนเทนเนอร์เนื้อหาดูตัวอย่าง   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — อัตราซูมของการดูตัวอย่าง    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — ขอบเขตสี่เหลี่ยมดูตัวอย่าง            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — อิลิเมนต์ภาพที่ซูม |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — แถวการทำงานส่วนท้ายของการดูตัวอย่าง |

`data-hx-upload-color` ถูกตัดออกแล้ว: upload ตอนนี้เขียน `data-hx-color` ร่วม (ผ่านพร็อพ `color` ผ่าน computer ของมัน) `data-hx-upload-variant` ยังถูกเขียนจากพร็อพ `variant`

### Separator

| แอตทริบิวต์                     | คอมโพเนนต์     | การใช้งาน                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — แนวนอน/แนวตั้ง |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — ความยาวหรือความสูงของเส้น       |

### Callout

| แอตทริบิวต์                    | คอมโพเนนต์   | การใช้งาน                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — พื้นที่พื้นหลัง        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — พื้นที่เนื้อหา              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — พื้นที่ไอคอน                    |

สีของ callout ไม่มีแอตทริบิวต์ของตัวเอง — `kind` แปลงเป็นสีจานสี ซึ่งคอมโพเนนต์เขียนเป็น
`data-hx-color` บน `data-hx-callout-background`

### Flex / Grid

| แอตทริบิวต์                | คอมโพเนนต์ | การใช้งาน                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — ทิศทางแถว/คอลัมน์ |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — เปิดใช้การตัดบรรทัด               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — จำนวนคอลัมน์              |

### Panel

| แอตทริบิวต์                       | คอมโพเนนต์                | การใช้งาน                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — แผงที่พับได้                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — สถานะพับ (ผ่าน setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — คอนเทนเนอร์ส่วนหัว                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — ข้อความชื่อเรื่อง                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — ปุ่มสลับการพับ           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — คอนเทนเนอร์เนื้อหา                          |

### Tabs

| แอตทริบิวต์                              | คอมโพเนนต์                  | การใช้งาน                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — ทำเครื่องหมายตำแหน่งตัวชี้แท็บที่ทำงานอยู่ |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — ดัชนีแท็บที่ทำงานอยู่                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — ตัวทำเครื่องหมายแท็บที่ทำงานอยู่                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — คอนเทนเนอร์ส่วนหัวแท็บ                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — ส่วนหัวแท็บแต่ละแท็บ                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — คอนเทนเนอร์เนื้อหาแท็บ                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — เนื้อหาแท็บแต่ละแท็บ                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — ตัวทำเครื่องหมายดัชนีแท็บ                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — ดัชนีแท็บ                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — ตัวชี้ขีดเส้นใต้แท็บที่ทำงานอยู่        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — แท็บ "more" ส่วนเกิน                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (ภายใน)        | `<div data-hx-tabs-state-indicator="">` — อิลิเมนต์สถานะภายในเนื้อหา; ถือ `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| แอตทริบิวต์                              | คอมโพเนนต์      | การใช้งาน                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — จำนวนหน้าทั้งหมด         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — การแสดงรายการทั้งหมด   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — คีย์ i18n "Total" |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — คีย์ i18n "Items" |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — ตัวเลือกขนาดหน้า      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — หมายเลขหน้าปัจจุบัน    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — คีย์ i18n "/"    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — คีย์ i18n ","      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — ค่าขนาดหน้า   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — คีย์ i18n "/ Page"    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — จำนวนทั้งหมด     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — หน้าก่อนหน้า         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — หน้าถัดไป             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — โอเวอร์เลย์กำลังโหลด             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — ตำแหน่งตัวหมุน                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — โอเวอร์เลย์ทำงานอยู่ขณะ callback การเปลี่ยนกำลังดำเนินการ        |

### Overlay

| แอตทริบิวต์                   | คอมโพเนนต์           | การใช้งาน                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — อิลิเมนต์แบ็กดร็อป                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — สถานะแอนิเมชัน overlay (ผ่าน setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — wrapper เนื้อหา toast                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — แถวไอคอน + ข้อความ                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — ไอคอนประเภท                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — ข้อความ                                    |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — แถวปุ่มส่วนท้าย                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — แถบความคืบหน้าการปิดอัตโนมัติ                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — สถานะแอนิเมชันการปิด  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — wrapper เนื้อหาการแจ้งเตือน                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — แถวไอคอน + ข้อความ                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — ไอคอนชนิด                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — ข้อความ                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — แถวปุ่มส่วนท้าย                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — ตัวทำเครื่องหมายไดอะล็อก                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — ตัวทำเครื่องหมายดรอว์เวอร์                                           |

### Popup

| แอตทริบิวต์                        | คอมโพเนนต์          | การใช้งาน                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — สถานะวงจรชีวิตป็อปอัป (ผ่าน setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — ข้ามแอนิเมชันเปิด/ปิด |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — จำกัดขอบเขตป็อปอัปของ select                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — จำกัดขอบเขตป็อปอัปของ m-select                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — จำกัดขอบเขตป็อปอัปของ actions                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — จำกัดขอบเขตป็อปอัปของ datetime-picker                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — จำกัดขอบเขตป็อปอัปการเรียงตาราง             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — จำกัดขอบเขตป็อปอัปตัวกรองตาราง         |

### Table

| แอตทริบิวต์ | คอมโพเนนต์ | การใช้งาน |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — ตัวทำเครื่องหมายคอมโพเนนต์ |
| `data-hx-table-layout` | `HxTableLayout` | คอนเทนเนอร์ grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | คอนเทนเนอร์ส่วนหัว / เนื้อหา |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | คอมโพเนนต์เซลล์ | เซลล์ส่วนหัว / เนื้อหาแต่ละเซลล์ |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | เซลล์ส่วนหัว | การวางตำแหน่งเซลล์ในกริด |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | เซลล์เนื้อหา | การวางตำแหน่งเซลล์ในกริด |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | ทุกเซลล์ | ค่าการวางตำแหน่งในกริด (เลขแถว / คอลัมน์); การคำนวณ sticky-offset อ่านค่าเหล่านี้ |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | เซลล์ | ตัวทำเครื่องหมายขอบ sticky |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | เซลล์ | คอลัมน์แรก / สุดท้ายของช่วง sticky; ตำแหน่งที่วาดเงาขอบ sticky |
| `data-hx-table-cell-block-end` / `-inline-end` | เซลล์เนื้อหา | แถวสุดท้าย / คอลัมน์สุดท้ายของบล็อกเนื้อหา; ตัวแทนความสมมาตรสำหรับสไตล์ขอบ |
| `data-hx-table-cell-last-row` | เซลล์เนื้อหา | มีบนเซลล์ของแถวเนื้อหาสุดท้าย |
| `data-hx-table-cell-z-index` | เซลล์เนื้อหา | ค่าลำดับการซ้อนสำหรับเซลล์ sticky |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | เซลล์ | การแสดงเส้นกริด |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | เซลล์ | การแถบสีแถว |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | เซลล์เนื้อหา | สถานะแถวซ้อน |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | แถวเนื้อหา | ตัวทำเครื่องหมายแถวซ้อนที่พับ / ขยายบน wrapper แถว |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | เซลล์เนื้อหา | แถวกลุ่ม |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | ตัวดำเนินการแถวซ้อน | ปุ่มขยาย/พับ |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | คอลัมน์ดัชนีแถว | การนับเลขแถว |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | เซลล์ที่เติมอัตโนมัติ | ตัวแทนช่องว่าง |
| `data-hx-table-body-no-data-cell` | เนื้อหาว่าง | เซลล์ "no data" |
| `data-hx-table-toolbar` | `HxTableToolbar` | คอนเทนเนอร์แถบเครื่องมือ; เรนเดอร์เฉพาะเมื่อประกาศการเรียง/กรอง/fuzzy |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | แถวเกณฑ์ (อินพุต fuzzy + ปุ่มเรียง/กรอง) และ spacer ที่ยืดหยุ่น |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | แถวเกณฑ์ที่ใช้ (เรนเดอร์เมื่อเกณฑ์เรียง/กรองทำงานอยู่) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | อินพุตตัวกรอง fuzzy |
| `data-hx-table-toolbar-button` | ปุ่มแถบเครื่องมือ | ค่าคือ `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | แถวที่ใช้ | แบดจ์เกณฑ์การเรียงที่ใช้ (ไอคอน asc/desc) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | แถวที่ใช้ | แบดจ์เกณฑ์การกรองที่ใช้และเลเบิลเมธอด |
| `data-hx-table-sort-columns` / `-sort-column` | ป็อปอัปเรียง | คอนเทนเนอร์รายการคอลัมน์ตามลำดับ / หนึ่งแถวต่อคอลัมน์เรียง |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | ป็อปอัปเรียง | ดัชนีแถว คีย์คอลัมน์ และปุ่มสลับ asc/desc |
| `data-hx-table-sort-more-column` / `-no-sort-column` | ป็อปอัปเรียง | select เพิ่มคอลัมน์ / เลเบิลสถานะว่าง |
| `data-hx-table-sort-button` / `-sort-operators` | ป็อปอัปเรียง | แถวปุ่มยืนยัน/ยกเลิก/ล้าง |
| `data-hx-active` | ป็อปอัปเรียง | ทำเครื่องหมายทิศทาง asc/desc ที่ทำงานอยู่บนแถวเรียง |
| `data-hx-table-filter-columns` / `-filter-column` | ป็อปอัปกรอง | คอนเทนเนอร์รายการคอลัมน์ตามลำดับ / หนึ่งแถวต่อคอลัมน์กรอง |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | ป็อปอัปกรอง | ดัชนีแถว คีย์คอลัมน์ ตัวเลือกเมธอด ตัวแก้ไขค่า |
| `data-hx-table-filter-column-button` | ป็อปอัปกรอง | ปุ่มล้างต่อแถว |
| `data-hx-table-filter-more-column` / `-no-filter-column` | ป็อปอัปกรอง | select เพิ่มคอลัมน์ / เลเบิลสถานะว่าง |
| `data-hx-table-filter-button` / `-filter-operators` | ป็อปอัปกรอง | แถวปุ่มยืนยัน/ยกเลิก/ล้าง |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | ส่วนท้ายและ spacer |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | พื้นที่เนื้อหา | สถานะเลื่อน/sticky |

### Tooltip

| แอตทริบิวต์ | คอมโพเนนต์ | การใช้งาน |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | ตัวทำเครื่องหมายรูท |
| `data-hx-tooltip-content` | `HxTooltip` | อิลิเมนต์เนื้อหา |
| `data-hx-tooltip-arrow` | `HxTooltip` | อิลิเมนต์ลูกศร |
| `data-hx-tooltip-handle` | `HxTooltip` | ไอดี handle ของอินสแตนซ์ เขียนบน `[data-hx-portal-root]` ของ tooltip |
| `data-hx-tooltip-position` | `HxTooltip` | ตำแหน่งที่แก้ไขแล้ว |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | ทิศทางทริกเกอร์เป็น RTL |
| `data-hx-tooltip-podium` | คอมโพเนนต์ใดก็ตามที่มีพร็อพ `tooltip` | เขียนโดย `usePropsToDomExpose` บนอิลิเมนต์ที่มี tooltip; การ hover ของ tooltip ภายในหยุดการส่งต่อที่ podium ที่ใกล้ที่สุด |

### ชั่วคราว

| แอตทริบิวต์                                 | คอมโพเนนต์  | การใช้งาน                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — บันทึกค่า display เดิมก่อนซ่อนตัวเลือกระหว่างกรอง |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | กลไกเดียวกับ `HxSelect` สำหรับป็อปอัป multi-select                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (ตั้ง), `HxSelect` (ใช้) | ล็อกจุดเปิดใช้งานของ select โดยไม่มีสถานะ disabled ทางภาพ — ดู [Common Concepts](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | `DOMUtils` repeated-event guard | แอตทริบิวต์ชั่วคราวที่ถือไว้ระหว่างตัวจัดการเหตุการณ์ที่มีการป้องกันทำงาน (`data-hx-aemt-suppress-error-report=""` เลือกไม่รายงานข้อผิดพลาดหมดเวลา) — ดู [Utilities](/components/utilities#repeated-event-guard) |

---

## แอตทริบิวต์ที่ผู้ใช้ตั้งได้

แอตทริบิวต์ที่คุณส่งเองเพื่อเลือกใช้สไตล์หรือพฤติกรรมร่วม บางตัว (เช่น แอตทริบิวต์เลเบิลที่ฝังด้านล่าง) ยังถูกตั้งภายในโดยคอมโพเนนต์สำหรับมาร์กอัปของตัวเอง แต่ computer ของ shared data attribute ไม่เพิ่มให้กับเนื้อหาผู้ใช้ ส่งเป็นพร็อพบนอิลิเมนต์ที่คุณต้องการให้มีผล แล้ว computer ของ shared data attribute จะส่งต่อไปยัง DOM โดยไม่เปลี่ยนแปลง

| แอตทริบิวต์                        | การใช้งาน                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | ควบคุมแอนิเมชันไอคอน                   |
| `data-hx-button-min-width`       | ความกว้างขั้นต่ำของปุ่มที่กำหนดเอง                  |
| `data-hx-label-check-msg`        | ข้อความการตรวจสอบความถูกต้อง            |
| `data-hx-label-svg-icon`         | ตัวบอกไอคอนของเลเบิล; ใช้ร่วมกับ `data-hx-label-input-embed` สำหรับเลเบิลไอคอนในอินพุต (อย่าใส่ตัวทำเครื่องหมาย prefix/suffix กับเลเบิลไอคอน) |
| `data-hx-label-input-embed`      | ฝัง `HxLabel` ภายใน `prefix`/`suffix` ของอินพุต; จับคู่กับ `data-hx-label-svg-icon` และตัวทำเครื่องหมายด้านล่าง |
| `data-hx-label-input-prefix`     | ทำเครื่องหมายเลเบิลข้อความที่ฝังเป็นส่วนหนึ่งของ `prefix` ของอินพุต (ต้องมี `data-hx-label-input-embed`); เพิ่ม padding แนวนอนเริ่มต้น 8px, 4px ด้านที่หันไปทางไอคอนถัดจากเลเบิลไอคอน และลบ padding ซ้ายซ้ำจากเลเบิล prefix ข้อความถัดไปทุกตัว |
| `data-hx-label-input-suffix`     | ทำเครื่องหมายเลเบิลข้อความที่ฝังเป็นส่วนหนึ่งของ `suffix` ของอินพุต (ต้องมี `data-hx-label-input-embed`); เพิ่ม padding แนวนอนเริ่มต้น 8px, 4px ด้านที่หันไปทางไอคอนถัดจากเลเบิลไอคอน และลบ padding ซ้ายซ้ำจากเลเบิล suffix ข้อความถัดไปทุกตัว |
| `data-hx-margin-t`               | ระยะขอบด้านบนที่กำหนดเอง                        |
| `data-hx-margin-r`               | ระยะขอบด้านขวาที่กำหนดเอง                      |
| `data-hx-margin-b`               | ระยะขอบด้านล่างที่กำหนดเอง                     |
| `data-hx-margin-l`               | ระยะขอบด้านซ้ายที่กำหนดเอง                       |
| `data-hx-flex-cell-grow`         | ตัวคูณการขยายของเซลล์ flex                    |
| `data-hx-align-self`             | การจัดแนวตัวเองของเซลล์ Flex / Grid          |
| `data-hx-grid-cell-row`          | แถวเริ่มต้นของเซลล์กริด                      |
| `data-hx-grid-cell-rows`         | ช่วงแถวของเซลล์กริด                       |
| `data-hx-grid-cell-col`          | คอลัมน์เริ่มต้นของเซลล์กริด                   |
| `data-hx-grid-cell-cols`         | ช่วงคอลัมน์ของเซลล์กริด                    |
| `data-hx-justify-self`           | การจัดแนวตัวเองของเซลล์กริด             |
| `data-hx-first-element`          | เป้าหมายโฟกัสที่ผู้ใช้ตั้งสำหรับ overlay     |

---

## การจัดสไตล์ด้วย Data Attributes

เพราะทุกคอมโพเนนต์เปิดเผยสถานะผ่านแอตทริบิวต์ `data-hx-*` คุณจึงเล็งสถานะที่แม่นยำใน CSS ได้โดยตรง:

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

ตัวบอกชนิดคอมโพเนนต์ (`data-hx-button`, `data-hx-input`, …) ถูกเขียนบนอิลิเมนต์รูทของคอมโพเนนต์เสมอ ดังนั้นจึงเป็นจุดยึดตัวเลือกที่เชื่อถือได้
