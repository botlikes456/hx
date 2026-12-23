# سمات data-hx-*

تستخدم جميع المكوّنات سمات `data-hx-*` لمحددات CSS والحالة الداخلية. تُنتَج كل سمة بواسطة حاسبات سمات البيانات المشتركة في `src/utils/props.ts`، مدفوعةً إما بخاصية مخصّصة أو بخاصية `data-*` تُمرَّر مباشرةً:

## HxOmittedDataAttributes

تُدار **داخليًا** بواسطة المكوّنات. مستبعدة من الخصائص العامة — تعيينها خارجيًا غير فعّال لأن المكوّن يكتب قيمته الخاصة دائمًا. بعضها علامات نوع (موجودة دائمًا)، وبعضها يحمل الحالة (موجود فقط عند التفعيل).

### علامات نوع المكوّن

يكتب كل مكوّن علامة نوعه الخاصة على عنصر DOM الجذري بصيغة `<div data-hx-xxx="">`.

| السمة              | المكوّن                              | الاستخدام                             |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — يُكتب فقط عند إعلان قاعدة `$check` (أي `handle` غير null) |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — غلاف التخطيط الخاص بـ HOC، يُكتب بغض النظر عن القاعدة |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — غلاف التخطيط الخاص بـ HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — الصف الأول الذي يحمل التسمية والأيقونة |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — نطاق نص التسمية |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — نطاق أيقونة التلميح |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | نوع الأيقونة المسبق `required` / `info` / `question`؛ غائب عند استخدام أيقونة مخصّصة |

### الجذر / البوابة / السمة / اللغة

| السمة             | المكوّن                                           | الاستخدام                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — الحاوية الخارجية للتطبيق                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — المعرّف الفريد لذلك الجذر، يُستخدم لحصر إرسال التحقق فيه                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — وجهة البوابة في `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — معرّف نسخة التراكب، يُستخدم لحصر إرسال التحقق في ذلك التراكب                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` على `[data-hx-root]` و`[data-hx-portal-root]` — رمز السمة الحالية، متاح لمحددات CSS لدى المستهلك |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` على `[data-hx-root]` و`[data-hx-portal-root]` — اللغة الحالية           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` على `<html>` و`<body>` — تطبيق إعادة الضبط العالمية                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | تُضبط على `<body>` أثناء فتح طبقة نافذة منبثقة؛ تحفظ قيمة `pointer-events` الأصلية قبل ضبطها على `none`         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (الجذور المرتبطة: جذر التبويبات، ورأس التبويب، وجسم التبويب، وجذر اللوحة، وجذر بوابة التراكب) | تكتبها `bind()`؛ القيمة هي اسم السياق المسجّل، ويحمل العنصر أيضًا مقبض السياق المفتاحي بالرمز — انظر [Hooks](/components/hooks#usehxhierarchy) |

### المشتركة

تُنتَج هذه السمات بواسطة واجهات الخصائص المشتركة (`CommonBorderProps`، `CommonPaddingProps`، `VisibleProps`، `DisabledProps`، إلخ)
وتُكتب على عنصر DOM الجذري لكل مكوّن عبر `DOMUtils.exposePropsToDOM`، أو تُتحكم بها إجراءً عبر `setAttribute`/
`removeAttribute`.

يطبّع `DOMUtils.exposePropsToDOM` القيم قبل وصولها إلى DOM، لذا يمكن استبدال الخاصية المنطقية بشكل السمة:

- `data-hx-visible`: `true` / `''` / أي قيمة ليست `false` تُعرض `''`؛ فقط `false` يُعرض `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` تُعرض `''`؛ أي قيمة أخرى (بما فيها `false`) تُسقط السمة بالكامل
- لهذا السبب قد يمرّر `data-hx-disabled={disabled}` قيمة منطقية خام على عنصر داخلي — فالحاسب يحوّلها، وليس React هو من يعرض `="true"`

| السمة                 | المكوّن                                                                                                                                                                                                                                                                                                                           | الاستخدام                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — مسار البيانات التفاعلي     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` عند الظهور، و`'no'` عند الإخفاء                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` عند التمكين، و`''` عند التعطيل           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` عند عدم القراءة فقط، و`''` عند القراءة فقط      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` عند فتح النافذة المنبثقة  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` عند دخول المؤشر |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | قيمة الخاصية `{color}`                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` عند كون الخاصية `border` صحيحة، وغائبة خلاف ذلك     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — لون الحدود                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`، `"round"` (لـ HxBadge فقط، نصف ارتفاع الشارة) أو القيمة من الخاصية `borderRadius`          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | قيمة الخاصية `{paddingX}`                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | قيمة الخاصية `{paddingY}`                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | قيمة الخاصية `{paddingT}`                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | قيمة الخاصية `{paddingB}`                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | قيمة الخاصية `{marginX}`                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | قيمة الخاصية `{marginY}`                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | قيمة الخاصية `{gapX}`                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | قيمة الخاصية `{gapY}`                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | قيمة الخاصية `{justifyItems}`                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | قيمة الخاصية `{justifyContent}`                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | قيمة الخاصية `{alignItems}`                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | قيمة الخاصية `{alignContent}`                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | قيمة الخاصية `{minWidth}`                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | قيمة الخاصية `{width}`                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | قيمة الخاصية `{maxWidth}`                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | قيمة الخاصية `{minHeight}`                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | قيمة الخاصية `{height}`                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | قيمة الخاصية `{maxHeight}`                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` أو `error` أثناء عرض رسالة، وتُزاح عند نجاح التحقق |

### أيقونة SVG

| السمة               | المكوّن                                            | الاستخدام                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | جميع مكوّنات الأيقونات الـ 62 تحت `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — معرّف الأيقونة |

### التسمية

| السمة                         | المكوّن                | الاستخدام                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — محتوى نص التسمية                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — خلفية معتمة عند كون الخاصية `opaque` صحيحة   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — نص مُزاح للداخل عند كون الخاصية `indent` صحيحة  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — مؤشر يد عند تعيين الخاصية `clickable` |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — تأثير التمرير عند تعيين الخاصية `hoverable`   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — الحالة النشطة/المحدّدة                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — نص العنصر النائب داخل الإدخال       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — يقتطع التسمية/العنصر النائب إلى سطر واحد مع علامة حذف |

### الشارة

| السمة                     | المكوّن | الاستخدام                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — الواجهة من الخاصية `variant`                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — الحجم من الخاصية `size`                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — نصف قطر الحدود من الخاصية `borderRadius`، و`"round"` = نصف ارتفاع الشارة |

### الإدخال

| السمة             | المكوّن    | الاستخدام                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — غلاف الإدخال           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — عنصر الإدخال الداخلي |

### منطقة النص

| السمة                           | المكوّن    | الاستخدام                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — غلاف منطقة النص                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — عدد الصفوف من الخاصية `rows`        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — الحد الأقصى للصفوف من الخاصية `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — تغيير الحجم من الخاصية `resize`    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — طبقة العنصر النائب             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — عدّاد حد الأحرف    |

### Checkbox / MCheckbox

| السمة                      | المكوّن     | الاستخدام                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — الحالة المحدّدة                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — عنصر حركة الستارة                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — أيقونة علامة الاختيار، يُضبط حجمها بقواعد مربع الاختيار            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — اتجاه التخطيط من الخاصية `direction` |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — عدد المسارات، 1–10، من `lanes`            |

### Radio / MRadio

| السمة                   | المكوّن  | الاستخدام                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — الحالة المحدّدة               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — عنصر حركة الستارة  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — اتجاه التخطيط   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — عدد المسارات، 1–10      |

### Select

| السمة                | المكوّن  | الاستخدام                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — أيقونتا السهم والمسح |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — نطاق التسمية المحدّدة داخل المشغّل |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — حاوية الخيارات في النافذة المنبثقة                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — عناصر الخيارات الفردية في النافذة المنبثقة                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — قيمة الخيار `value`                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — حقل التصفية داخل النافذة المنبثقة                                        |

### MSelect

| السمة                          | المكوّن   | الاستخدام                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — نطاق التسمية المحدّدة في المشغّل |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — شارة التجاوز `+N`       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — قائمة الشارات في المشغّل        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | موجود عند عرض المشغّل بالوضع المدمج                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — حقل التصفية داخل النافذة المنبثقة       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — زر السهم                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — حاوية الخيارات في النافذة المنبثقة             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — عناصر الخيارات الفردية في النافذة المنبثقة       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — قيمة الخيار `value`           |

### Options-Label

| السمة                        | المكوّن       | الاستخدام                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | قيمة النموذج المرتبطة (تُدمج قيم المصفوفة بـ `,`)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` بين التسميات المحلولة  |

### DateTimePicker

| السمة           | المكوّن          | الاستخدام                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — أيقونتا التقويم والمسح |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — حاوية لوحة النافذة المنبثقة                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | شريط رأس النافذة المنبثقة، شريط التذييل (Today / clear / OK)، صف إدخال الوقت                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | حاوية لوحة الأيام / الأشهر / السنوات                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | القاعدة بين رأس أيام الأسبوع وشبكة الأيام                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | تسمية عمود يوم الأسبوع؛ القيمة هي مفتاح يوم الأسبوع (مثل `mon`)                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | يحدّد أعمدة نهاية الأسبوع وخلايا أيام نهاية الأسبوع                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | أزرار الرأس والتذييل: `prev-year`، `prev-month`، `month`، `year`، `next-month`، `next-year`، `today`، `clear`، `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | نطاق مضمّن داخل تسمية الخلية يحمل اسم الحقبة لذلك التاريخ         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | نطاق مضمّن يحمل أسماء حقب بديلة مدموجة بـ ` / ` (حدود الحقبات) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | على كل خلية شبكة؛ القيمة هي مفتاح الخلية الميلادي (يوم الشهر / الشهر / رقم السنة) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | يحدّد خلايا ما قبل الميلاد في لوحتي الأيام / الأشهر                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | يحدّد الخلايا التي تتجاوز السنة 9999                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | حالة عرض اللوحة أثناء التبديل: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | اليوم / الشهر / السنة التي يستقر عليها تظليل الشبكة                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | يحدّد الخلية المطابقة ليوم / شهر / سنة قيمة النموذج           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | يحدّد خلايا الأيام التي تنتمي إلى الشهر المعروض                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | حقل جزء من الوقت: القيمة هي `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | قاعدة زخرفية بسماكة 1px عند بداية صف الوقت                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | تسمية `:` بين حقول أجزاء الوقت                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | موجود عندما يتضمن التنسيق جزء الدقائق / الثواني              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | عنصر الفاصل داخل شريط التذييل                                                 |

### Button

| السمة                       | المكوّن                                                   | الاستخدام                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — الواجهة من الخاصية `variant`    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — تحويل النص إلى أحرف كبيرة       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — زر أيقونة مضمّن داخل الإدخال |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — زر أيقونة SVG فقط                 |

### Actions

| السمة                 | المكوّن   | الاستخدام                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — حاوية الخيارات في النافذة المنبثقة |

### Upload

| السمة                          | المكوّن                                          | الاستخدام                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — غلاف المشغّل                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — رسالة الخطأ                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — أيقونة السحب والإفلات                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — نص الرفع بالسحب والإفلات        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — نص وصف السحب والإفلات    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — زخرفة الحد السفلي  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — حاوية قائمة الملفات                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — عنصر ملف فردي                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — عنصر ملف به خطأ             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — قسم تفاصيل الملف           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — اسم الملف                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — امتداد الملف               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — حجم الملف                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — زر إعادة محاولة الرفع          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — زر التنزيل            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — زر المعاينة              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — زر الحذف                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — أيقونة حالة الرفع        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — الصف الذي يحيط بأزرار الإجراء |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — نسبة تقدم الرفع |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — رسالة خطأ لكل ملف      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — حاوية الصورة المصغّرة          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — أيقونة بديلة للملفات غير المصوّرة  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — الصورة المصغّرة                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — أيقونة مشغّل المعرض          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — نص مشغّل المعرض         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — الخلفية خلف النافذة الحوارية             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — حالة النافذة الحوارية للمعاينة     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — حاوية محتوى المعاينة   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — نسبة التكبير للمعاينة    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — حدود مستطيل المعاينة            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — عنصر الصورة المكبّرة |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — صف إجراءات تذييل المعاينة |

لم يعد `data-hx-upload-color` موجودًا: فمكوّن الرفع يكتب الآن `data-hx-color` المشتركة (عبر الخاصية `color` من خلال حاسبها). أما `data-hx-upload-variant` فلا يزال يُكتب من الخاصية `variant`.

### Separator

| السمة                     | المكوّن     | الاستخدام                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — أفقي/عمودي |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — طول الخط أو ارتفاعه       |

### Callout

| السمة                    | المكوّن   | الاستخدام                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — منطقة الخلفية        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — منطقة المحتوى              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — منطقة الأيقونة                    |

لا يملك لون الـ callout سمة خاصة به — يُحَلّ `kind` إلى لون من اللوحة، ويكتبه المكوّن باسم
`data-hx-color` على `data-hx-callout-background`.

### Flex / Grid

| السمة                | المكوّن | الاستخدام                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — اتجاه الصف/العمود |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — تمكين الالتفاف               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — عدد الأعمدة              |

### Panel

| السمة                       | المكوّن                | الاستخدام                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — لوحة قابلة للطي                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — حالة الطي (عبر setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — حاوية الرأس                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — نص العنوان                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — مفتاح الطي           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — حاوية الجسم                          |

### Tabs

| السمة                              | المكوّن                  | الاستخدام                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — يحدّد موضع مؤشر التبويب النشط |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — فهرس التبويب النشط                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — علامة التبويب النشط                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — حاوية رؤوس التبويبات                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — رأس تبويب فردي                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — حاوية أجسام التبويبات                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — جسم تبويب فردي                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — علامة فهرس التبويب                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — فهرس التبويب                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — مؤشر الخط السفلي للتبويب النشط        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — تبويب "المزيد" للتجاوز                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (internal)        | `<div data-hx-tabs-state-indicator="">` — عنصر الحالة الداخلي داخل المحتوى؛ يحمل `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| السمة                              | المكوّن      | الاستخدام                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — إجمالي الصفحات         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — عرض إجمالي العناصر   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — مفتاح i18n لـ "Total" |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — مفتاح i18n لـ "Items" |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — محدد حجم الصفحة      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — رقم الصفحة الحالية    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — مفتاح i18n لـ "/"    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — مفتاح i18n لـ ","      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — قيمة حجم الصفحة   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — مفتاح i18n لـ "/ Page"    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — العدد الإجمالي     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — الصفحة السابقة         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — الصفحة التالية             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — طبقة التحميل             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — موضع المؤشر الدوّار                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — الطبقة نشطة أثناء تنفيذ دالة رد اتصال التغيير        |

### Overlay

| السمة                   | المكوّن           | الاستخدام                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — عنصر الخلفية                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — حالة حركة التراكب (عبر setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — غلاف محتوى الـ toast                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — صف الأيقونة + الرسالة                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — أيقونة النوع                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — نص الرسالة                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — صف أزرار التذييل                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — شريط تقدم الإغلاق التلقائي                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — حالة حركة الإغلاق  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — غلاف محتوى التنبيه                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — صف الأيقونة + الرسالة                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — أيقونة النوع                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — نص الرسالة                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — صف أزرار التذييل                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — علامة الحوار                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — علامة الدرج                                           |

### Popup

| السمة                        | المكوّن          | الاستخدام                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — حالة دورة حياة النافذة المنبثقة (عبر setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — يتجاوز حركة الفتح/الإغلاق |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — مقتصر على نافذة Select المنبثقة                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — مقتصر على نافذة m-select المنبثقة                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — مقتصر على نافذة actions المنبثقة                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — مقتصر على نافذة datetime-picker المنبثقة                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — مقتصر على نافذة فرز الجدول المنبثقة             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — مقتصر على نافذة تصفية الجدول المنبثقة         |

### Table

| السمة | المكوّن | الاستخدام |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — علامة المكوّن |
| `data-hx-table-layout` | `HxTableLayout` | حاوية grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | حاويتا الرأس / الجسم |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | cell components | خلايا الرأس / الجسم الفردية |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | header cells | موضع الخلية في الشبكة |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | body cells | موضع الخلية في الشبكة |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | all cells | قيم موضع الشبكة (أرقام الصفوف / الأعمدة)؛ يقرأها حساب إزاحة التثبيت |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | cells | علامات حواف التثبيت |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | cells | العمود الأول / الأخير في نطاق التثبيت؛ حيث يُرسم ظل حافة التثبيت |
| `data-hx-table-cell-block-end` / `-inline-end` | body cells | الصف الأخير / العمود الأخير من كتلة الجسم؛ عناصر نائبة للتماثل في تنسيق الحواف |
| `data-hx-table-cell-last-row` | body cells | موجود على خلايا الصف الأخير من الجسم |
| `data-hx-table-cell-z-index` | body cells | قيمة ترتيب التكديس للخلايا المثبّتة |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | cells | ظهور خطوط الشبكة |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | cells | تخطيط الصفوف |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | body cells | حالة الصف المتداخل |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | body rows | علامة الصف المتداخل المطوي / الموسّع على غلاف الصف |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | body cells | صفوف المجموعات |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | nested row operator | زر التوسيع/الطي |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | row index column | ترقيم الصفوف |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | auto-filled cell | عناصر نائبة للفجوات |
| `data-hx-table-body-no-data-cell` | empty body | خلية "لا توجد بيانات" |
| `data-hx-table-toolbar` | `HxTableToolbar` | حاوية شريط الأدوات؛ تُعرض فقط عند إعلان الفرز/التصفية/fuzzy |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | صف المعايير (حقل fuzzy + أزرار الفرز/التصفية) والفاصل المرن الخاص به |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | صف المعايير المطبّقة (يُعرض عند تفعيل معايير الفرز/التصفية) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | حقل تصفية fuzzy |
| `data-hx-table-toolbar-button` | toolbar buttons | القيمة هي `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | applied row | شارة معيار فرز مطبّق (أيقونة تصاعدي/تنازلي) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | applied row | شارة معيار تصفية مطبّق وتسمية طريقتها |
| `data-hx-table-sort-columns` / `-sort-column` | sort popup | حاوية قائمة الأعمدة المرتّبة / صف واحد لكل عمود فرز |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | sort popup | فهرس الصف ومفتاح العمود ومفتاح التبديل تصاعدي/تنازلي |
| `data-hx-table-sort-more-column` / `-no-sort-column` | sort popup | محدد إضافة عمود / تسمية الحالة الفارغة |
| `data-hx-table-sort-button` / `-sort-operators` | sort popup | صف أزرار التأكيد/الإلغاء/المسح |
| `data-hx-active` | sort popup | يحدّد اتجاه تصاعدي/تنازلي النشط في صف الفرز |
| `data-hx-table-filter-columns` / `-filter-column` | filter popup | حاوية قائمة الأعمدة المرتّبة / صف واحد لكل عمود تصفية |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | filter popup | فهرس الصف ومفتاح العمود ومحدد الطريقة ومحرّر القيمة |
| `data-hx-table-filter-column-button` | filter popup | زر المسح لكل صف |
| `data-hx-table-filter-more-column` / `-no-filter-column` | filter popup | محدد إضافة عمود / تسمية الحالة الفارغة |
| `data-hx-table-filter-button` / `-filter-operators` | filter popup | صف أزرار التأكيد/الإلغاء/المسح |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | التذييل والفاصل |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | content area | حالة التمرير/التثبيت |

### Tooltip

| السمة | المكوّن | الاستخدام |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | علامة الجذر |
| `data-hx-tooltip-content` | `HxTooltip` | عنصر المحتوى |
| `data-hx-tooltip-arrow` | `HxTooltip` | عنصر السهم |
| `data-hx-tooltip-handle` | `HxTooltip` | معرّف مقبض النسخة، يُكتب على `[data-hx-portal-root]` الخاص بالتلميح |
| `data-hx-tooltip-position` | `HxTooltip` | الموضع المحلول |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | اتجاه المشغّل هو RTL |
| `data-hx-tooltip-podium` | أي مكوّن يملك الخاصية `tooltip` | يكتبها `usePropsToDomExpose` على العناصر التي تحمل التلميح؛ تمرير التلميح الداخلي يوقف الانتشار عند أقرب podium |

### مؤقتة

| السمة                                 | المكوّن  | الاستخدام                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — يحفظ قيمة display الأصلية قبل إخفاء خيار أثناء التصفية |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | نفس آلية `HxSelect`، لنافذة التحديد المتعدّد المنبثقة                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (set), `HxSelect` (honoured) | يقفل نقاط تفعيل Select دون حالة تعطيل مرئية — انظر [Common Concepts](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | `DOMUtils` repeated-event guard | سمة عابرة تُحتفَظ بها أثناء تشغيل معالج محمي (`data-hx-aemt-suppress-error-report=""` يعطّل الإبلاغ عن خطأ المهلة) — انظر [Utilities](/components/utilities#repeated-event-guard) |

---

## السمات القابلة للتحديد من المستخدم

سمات تمرّرها بنفسك للاشتراك في تنسيق أو سلوك مشترك. بعضها (مثل سمات التسمية المضمّنة أدناه) تضبطها المكوّنات أيضًا داخليًا لترميزها الخاص، لكن حاسبات سمات البيانات المشتركة لا تضيفها إلى محتوى المستخدم. مرّرها كخصائص على العنصر الذي تريد التأثير فيه، وستمرّرها حاسبات سمات البيانات المشتركة إلى DOM دون تغيير.

| السمة                        | الاستخدام                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | التحكم في حركة الأيقونة                   |
| `data-hx-button-min-width`       | عرض أدنى مخصّص للزر              |
| `data-hx-label-check-msg`        | نص رسالة تحقق                 |
| `data-hx-label-svg-icon`         | مؤشر أيقونة التسمية؛ اجمعها مع `data-hx-label-input-embed` لتسميات الأيقونات داخل الإدخالات (لا تضف علامات بادئة/لاحقة لتسميات الأيقونات) |
| `data-hx-label-input-embed`      | تضمين `HxLabel` داخل `prefix`/`suffix` الخاص بالإدخال؛ تُقرَن مع `data-hx-label-svg-icon` وعلامات الجانب أدناه |
| `data-hx-label-input-prefix`     | تحديد تسمية نصية مضمّنة كجزء من `prefix` الإدخال (تتطلب `data-hx-label-input-embed`)؛ تضيف حشوة أفقية افتراضية 8px، و4px على الجانب المواجه للأيقونة بجوار تسمية أيقونة، وتزيل حشوة اليسار المكرّرة من كل تسمية بادئة نصية لاحقة |
| `data-hx-label-input-suffix`     | تحديد تسمية نصية مضمّنة كجزء من `suffix` الإدخال (تتطلب `data-hx-label-input-embed`)؛ تضيف حشوة أفقية افتراضية 8px، و4px على الجانب المواجه للأيقونة بجوار تسمية أيقونة، وتزيل حشوة اليسار المكرّرة من كل تسمية لاحقة نصية |
| `data-hx-margin-t`               | هامش علوي مخصّص                        |
| `data-hx-margin-r`               | هامش أيمن مخصّص                      |
| `data-hx-margin-b`               | هامش سفلي مخصّص                     |
| `data-hx-margin-l`               | هامش أيسر مخصّص                       |
| `data-hx-flex-cell-grow`         | معامل نمو خلية Flex                    |
| `data-hx-align-self`             | محاذاة خلية Flex / Grid الذاتية          |
| `data-hx-grid-cell-row`          | بداية صف خلية الشبكة                      |
| `data-hx-grid-cell-rows`         | امتداد صفوف خلية الشبكة                       |
| `data-hx-grid-cell-col`          | بداية عمود خلية الشبكة                   |
| `data-hx-grid-cell-cols`         | امتداد أعمدة خلية الشبكة                    |
| `data-hx-justify-self`           | المحاذاة الذاتية لخلية الشبكة             |
| `data-hx-first-element`          | هدف التركيز الذي يحدّده المستخدم لطبقة تراكب     |

---

## التنسيق باستخدام سمات البيانات

لأن كل مكوّن يكشف عن حالته عبر سمات `data-hx-*`، يمكنك استهداف حالة محددة بدقة مباشرةً في CSS:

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

تُكتب علامة نوع المكوّن (`data-hx-button`، `data-hx-input`، …) دائمًا على العنصر الجذري للمكوّن، لذا فهي مرساة محدّد موثوقة.
