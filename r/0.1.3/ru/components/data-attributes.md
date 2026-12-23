# Атрибуты data-hx-*

Все компоненты используют атрибуты `data-hx-*` для CSS-селекторов и внутреннего состояния. Каждый атрибут формируется общими вычислителями атрибутов данных в `src/utils/props.ts` — либо через специальный проп, либо через проп `data-*`, переданный напрямую:

## HxOmittedDataAttributes

Управляются **внутренне** компонентами. Исключены из публичных пропов — задание их извне неэффективно, поскольку компонент всегда записывает собственное значение. Одни являются маркерами типа (присутствуют всегда), другие несут состояние (присутствуют только в активном состоянии).

### Маркеры типа компонента

Каждый компонент записывает собственный маркер типа на корневой DOM-элемент как `<div data-hx-xxx="">`.

| Атрибут              | Компонент                              | Использование                             |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — записывается только когда объявлено правило `$check` (ненулевой `handle`) |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — обёртка разметки HOC, записывается независимо от правила |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — обёртка разметки HOC |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — первая строка с меткой и значком |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — span текста метки |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — span значка подсказки |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | предустановленный вид значка `required` / `info` / `question`; отсутствует для пользовательского значка |

### Корень / портал / тема / язык

| Атрибут             | Компонент                                           | Использование                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — самый внешний контейнер приложения                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — уникальный id этого корня, используется для ограничения диспетчеризации проверки его областью                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — назначение портала в `document.body`                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — id экземпляра оверлея, используется для ограничения диспетчеризации проверки этим оверлеем                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` на `[data-hx-root]` и `[data-hx-portal-root]` — код текущей темы, доступный CSS-селекторам потребителя |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` на `[data-hx-root]` и `[data-hx-portal-root]` — текущий язык           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` на `<html>` и `<body>` — применение глобального сброса                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | устанавливается на `<body>`, пока открыт слой попапа; сохраняет исходное значение `pointer-events` перед установкой `none`         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (bound roots: tabs root, tab header, tab body, panel root, overlay portal root) | записывается `bind()`; значение — имя зарегистрированного контекста, элемент также несёт обработчик контекста с символьным ключом — см. [Hooks](/components/hooks#usehxhierarchy) |

### Общие

Эти атрибуты формируются общими интерфейсами пропов (`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps` и т. д.)
и записываются на корневой DOM-элемент каждого компонента через `DOMUtils.exposePropsToDOM`, либо управляются императивно через `setAttribute`/
`removeAttribute`.

`DOMUtils.exposePropsToDOM` нормализует значения до попадания в DOM, поэтому булев проп и форма атрибута взаимозаменяемы:

- `data-hx-visible`: `true` / `''` / любое значение кроме `false` отрисовывает `''`; только `false` отрисовывает `'no'`
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''` отрисовывает `''`; любое другое значение (включая `false`) полностью удаляет атрибут
- Именно поэтому `data-hx-disabled={disabled}` может передавать необработанный boolean на внутренний элемент — его преобразует вычислитель, а не React рендерит `="true"`

| Атрибут                 | Компонент                                                                                                                                                                                                                                                                                                                           | Использование                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — путь реактивных данных     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | `''` при видимости, `'no'` при скрытии                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | `(void 0)` когда доступен, `''` когда отключён           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | `(void 0)` когда не только для чтения, `''` когда только для чтения      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | `el.setAttribute('data-hx-focus', '')` при открытии попапа  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | `el.setAttribute('data-hx-hover', '')` при наведении мыши |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | значение пропа `{color}`                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `''` когда проп `border` равен true, иначе отсутствует     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — цвет границы                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (только для HxBadge, половина высоты бейджа) или значение из пропа `borderRadius`          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | значение пропа `{paddingX}`                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | значение пропа `{paddingY}`                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | значение пропа `{paddingT}`                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | значение пропа `{paddingB}`                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | значение пропа `{marginX}`                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | значение пропа `{marginY}`                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | значение пропа `{gapX}`                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | значение пропа `{gapY}`                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | значение пропа `{justifyItems}`                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | значение пропа `{justifyContent}`                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | значение пропа `{alignItems}`                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | значение пропа `{alignContent}`                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | значение пропа `{minWidth}`                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | значение пропа `{width}`                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | значение пропа `{maxWidth}`                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | значение пропа `{minHeight}`                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | значение пропа `{height}`                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | значение пропа `{maxHeight}`                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | `warn` или `error`, пока показано сообщение; удаляется, когда проверка проходит |

### SVG-значок

| Атрибут               | Компонент                                            | Использование                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | Все 62 компонента значков в `src/components/icons/` | `<svg data-hx-svg-icon-name="calendar">` — идентификатор значка |

### Label

| Атрибут                         | Компонент                | Использование                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — содержимое текста метки                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — непрозрачный фон, когда проп `opaque` равен true   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — текст с отступом, когда проп `indent` равен true |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — курсор-указатель, когда задан проп `clickable` |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — эффект наведения, когда задан проп `hoverable`   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — активное/выбранное состояние                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — текст-заполнитель внутри поля ввода       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — обрезает метку/заполнитель до одной строки с многоточием |

### Badge

| Атрибут                     | Компонент | Использование                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — вариант из пропа `variant`                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — размер из пропа `size`                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — радиус скругления из пропа `borderRadius`, `"round"` = половина высоты бейджа |

### Input

| Атрибут             | Компонент    | Использование                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — обёртка поля ввода           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — внутренний элемент input |

### Textarea

| Атрибут                           | Компонент    | Использование                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — обёртка textarea                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — число строк из пропа `rows`        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — максимум строк из пропа `autoRows` |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — изменение размера из пропа `resize`    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — оверлей-заполнитель             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — счётчик лимита символов    |

### Checkbox / MCheckbox

| Атрибут                      | Компонент     | Использование                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — отмеченное состояние                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — элемент анимации занавеса                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — значок галочки, размер задаётся правилами чекбокса            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — направление раскладки из пропа `direction` |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — число полос, 1–10, из `lanes`            |

### Radio / MRadio

| Атрибут                   | Компонент  | Использование                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — отмеченное состояние               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — элемент анимации занавеса  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — направление раскладки   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — число полос, 1–10      |

### Select

| Атрибут                | Компонент  | Использование                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — значки стрелки и очистки |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — span выбранной метки внутри триггера |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — контейнер вариантов в попапе                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — отдельные элементы вариантов в попапе                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — `value` варианта                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — поле фильтра внутри попапа                                        |

### MSelect

| Атрибут                          | Компонент   | Использование                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — span выбранной метки в триггере |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — бейдж переполнения `+N`       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — список бейджей в триггере        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | присутствует, когда триггер отображается в компактном режиме                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — поле фильтра внутри попапа       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — кнопка стрелки                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — контейнер вариантов в попапе             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — отдельные элементы вариантов в попапе       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — `value` варианта           |

### Options-Label

| Атрибут                        | Компонент       | Использование                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | привязанное значение модели (значения массива объединяются через `,`)                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — `,` между разрешёнными метками  |

### DateTimePicker

| Атрибут           | Компонент          | Использование                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — значки календаря и очистки |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — контейнер панели попапа                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | верхняя панель попапа, нижняя панель (Today / clear / OK), строка ввода времени                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | контейнер панели дней / месяцев / лет                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | линия между заголовком дней недели и сеткой дней                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | метка столбца дня недели; значение — ключ дня недели (например, `mon`)                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | помечает столбцы выходных и ячейки выходных дней                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | кнопки заголовка и подвала: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | встроенный span внутри метки ячейки с названием эры для этой даты         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | встроенный span с альтернативными названиями эр, объединённых ` / ` (границы эр) |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | на каждой ячейке сетки; значение — григорианский ключ ячейки (номер дня месяца / месяца / года) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | помечает ячейки до н. э. в панелях дней / месяцев                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | помечает ячейки за пределами 9999 года                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | состояние отображения панели при переключении: `hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | день / месяц / год, на котором находится подсветка сетки                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | помечает ячейку, соответствующую дню / месяцу / году значения модели           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | помечает ячейки дней, принадлежащие отображаемому месяцу                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | поле части времени: значение — `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | декоративная линия 1px в начале строки времени                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | метка `:` между полями частей времени                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | присутствует, когда формат включает часть минут / секунд              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | элемент-разделитель внутри нижней панели                                                 |

### Button

| Атрибут                       | Компонент                                                   | Использование                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — вариант из пропа `variant`    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — преобразование текста в верхний регистр       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — кнопка-значок, встроенная в поле ввода |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — кнопка-значок только с SVG                 |

### Actions

| Атрибут                 | Компонент   | Использование                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — контейнер вариантов в попапе |

### Upload

| Атрибут                          | Компонент                                          | Использование                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — обёртка триггера                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — сообщение об ошибке                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — значок перетаскивания                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — текст загрузки перетаскиванием        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — описание загрузки перетаскиванием    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — декорация нижней границы  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — контейнер списка файлов                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — отдельный элемент файла                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — элемент файла с ошибкой             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — раздел сведений о файле           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — имя файла                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — расширение файла               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — размер файла                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — кнопка повторной загрузки          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — кнопка скачивания            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — кнопка предпросмотра              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — кнопка удаления                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — значок состояния загрузки        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — строка, оборачивающая кнопки действий |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — процент прогресса загрузки |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — сообщение об ошибке для отдельного файла      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — контейнер миниатюры          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — значок-заполнитель для файла не-изображения  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — изображение миниатюры                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — значок триггера галереи          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — текст триггера галереи         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — фон модального окна             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — состояние модального окна предпросмотра     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — контейнер содержимого предпросмотра   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — масштаб предпросмотра    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — границы прямоугольника предпросмотра            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — элемент увеличенного изображения |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — нижняя строка действий предпросмотра |

`data-hx-upload-color` больше не используется: upload теперь записывает общий `data-hx-color` (через проп `color` посредством своего вычислителя). `data-hx-upload-variant` по-прежнему записывается из пропа `variant`.

### Separator

| Атрибут                     | Компонент     | Использование                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — горизонтально/вертикально |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — длина или высота линии       |

### Callout

| Атрибут                    | Компонент   | Использование                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — область фона        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — область содержимого              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — область значка                    |

У callout нет собственного атрибута цвета — `kind` сопоставляется с цветом палитры, который компонент записывает как
`data-hx-color` на `data-hx-callout-background`.

### Flex / Grid

| Атрибут                | Компонент | Использование                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — направление строка/столбец |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — включён перенос               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — число столбцов              |

### Panel

| Атрибут                       | Компонент                | Использование                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — сворачиваемая панель                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — свёрнутое состояние (через setAttribute) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — контейнер заголовка                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — текст заголовка                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — переключатель сворачивания           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — контейнер тела                          |

### Tabs

| Атрибут                              | Компонент                  | Использование                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — отмечает позицию индикатора активной вкладки |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — индекс активной вкладки                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — маркер активной вкладки                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — контейнер заголовков вкладок                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — отдельный заголовок вкладки                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — контейнер тел вкладок                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — отдельное тело вкладки                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — маркер индекса вкладки                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — индекс вкладки                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — подчёркивающий индикатор активной вкладки        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — вкладка переполнения «more»                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (внутренний)        | `<div data-hx-tabs-state-indicator="">` — внутренний элемент состояния внутри содержимого; несёт `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### Pagination

| Атрибут                              | Компонент      | Использование                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — всего страниц         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — отображение общего числа элементов   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — i18n-ключ «Total» |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — i18n-ключ «Items» |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — селектор размера страницы      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — номер текущей страницы    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — i18n-ключ «/»    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — i18n-ключ «,»      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — значение размера страницы   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — i18n-ключ «/ Page»    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — общее количество     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — предыдущая страница         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — следующая страница             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — оверлей загрузки             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — позиция спиннера                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — оверлей активен, пока выполняется колбэк изменения        |

### Overlay

| Атрибут                   | Компонент           | Использование                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — элемент фона                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — состояние анимации оверлея (через setAttribute) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — обёртка содержимого toast                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — строка со значком и сообщением                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — значок типа                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — текст сообщения                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — строка кнопок подвала                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — индикатор прогресса автоскрытия                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — состояние анимации скрытия  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — обёртка содержимого alert                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — строка со значком и сообщением                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — значок вида                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — текст сообщения                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — строка кнопок подвала                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — маркер диалога                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — маркер ящика                                           |

### Popup

| Атрибут                        | Компонент          | Использование                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — состояние жизненного цикла попапа (через setAttribute)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — пропускает анимацию открытия/закрытия |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — привязано к попапу select                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — привязано к попапу m-select                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — привязано к попапу actions                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — привязано к попапу datetime-picker                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — привязано к попапу сортировки таблицы             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — привязано к попапу фильтра таблицы         |

### Table

| Атрибут | Компонент | Использование |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — маркер компонента |
| `data-hx-table-layout` | `HxTableLayout` | контейнер grid-template |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | контейнеры заголовка / тела |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | ячейки-компоненты | отдельные ячейки заголовка / тела |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | ячейки заголовка | расположение ячейки в сетке |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | ячейки тела | расположение ячейки в сетке |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | все ячейки | значения расположения в сетке (номера строк / столбцов); их читает вычисление sticky-смещения |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | ячейки | маркеры закреплённых краёв |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | ячейки | первый / последний столбец закреплённого диапазона; место отрисовки тени закреплённого края |
| `data-hx-table-cell-block-end` / `-inline-end` | ячейки тела | последняя строка / последний столбец блока тела; симметричные заполнители для стилизации краёв |
| `data-hx-table-cell-last-row` | ячейки тела | присутствует на ячейках последней строки тела |
| `data-hx-table-cell-z-index` | ячейки тела | значение порядка наложения для закреплённых ячеек |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | ячейки | видимость линий сетки |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | ячейки | чередование строк |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | ячейки тела | состояние вложенных строк |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | строки тела | маркер свёрнутой / развёрнутой вложенной строки на обёртке строки |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | ячейки тела | строки групп |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | оператор вложенной строки | кнопка разворачивания/сворачивания |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | столбец индекса строки | нумерация строк |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | автозаполняемая ячейка | заполнители для промежутков |
| `data-hx-table-body-no-data-cell` | пустое тело | ячейка «нет данных» |
| `data-hx-table-toolbar` | `HxTableToolbar` | контейнер панели инструментов; отображается только когда объявлены сортировка/фильтрация/fuzzy |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | строка критериев (поле fuzzy + кнопки сортировки/фильтрации) и её гибкий распорный элемент |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | строка применённых критериев (отображается, когда активны критерии сортировки/фильтрации) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | поле fuzzy-фильтра |
| `data-hx-table-toolbar-button` | кнопки панели инструментов | значение — `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | строка применённых | бейдж применённого критерия сортировки (значок asc/desc) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | строка применённых | бейдж применённого критерия фильтрации и метка его метода |
| `data-hx-table-sort-columns` / `-sort-column` | попап сортировки | контейнер упорядоченного списка столбцов / одна строка на столбец сортировки |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | попап сортировки | индекс строки, ключ столбца и переключатель asc/desc |
| `data-hx-table-sort-more-column` / `-no-sort-column` | попап сортировки | селектор добавления столбца / метка пустого состояния |
| `data-hx-table-sort-button` / `-sort-operators` | попап сортировки | строка кнопок подтверждения/отмены/очистки |
| `data-hx-active` | попап сортировки | отмечает активное направление asc/desc в строке сортировки |
| `data-hx-table-filter-columns` / `-filter-column` | попап фильтрации | контейнер упорядоченного списка столбцов / одна строка на столбец фильтрации |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | попап фильтрации | индекс строки, ключ столбца, селектор метода, редактор значения |
| `data-hx-table-filter-column-button` | попап фильтрации | кнопка очистки для строки |
| `data-hx-table-filter-more-column` / `-no-filter-column` | попап фильтрации | селектор добавления столбца / метка пустого состояния |
| `data-hx-table-filter-button` / `-filter-operators` | попап фильтрации | строка кнопок подтверждения/отмены/очистки |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | подвал и распорка |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | область содержимого | состояние прокрутки/закрепления |

### Tooltip

| Атрибут | Компонент | Использование |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | маркер корня |
| `data-hx-tooltip-content` | `HxTooltip` | элемент содержимого |
| `data-hx-tooltip-arrow` | `HxTooltip` | элемент стрелки |
| `data-hx-tooltip-handle` | `HxTooltip` | id обработчика экземпляра, записывается на `[data-hx-portal-root]` подсказки |
| `data-hx-tooltip-position` | `HxTooltip` | вычисленная позиция |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | направление триггера — RTL |
| `data-hx-tooltip-podium` | любой компонент с пропом `tooltip` | записывается `usePropsToDomExpose` на элементах с подсказкой; наведение внутренней подсказки останавливает распространение на ближайшем подиуме |

### Временные

| Атрибут                                 | Компонент  | Использование                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — сохраняет исходное значение display перед скрытием варианта во время фильтрации |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | тот же механизм, что и в `HxSelect`, для попапа множественного выбора                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (set), `HxSelect` (honoured) | блокирует точки активации select без визуального отключённого состояния — см. [Common Concepts](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | `DOMUtils` repeated-event guard | временный атрибут, удерживаемый, пока выполняется защищённый обработчик (`data-hx-aemt-suppress-error-report=""` отключает отчёт об ошибке по таймауту) — см. [Utilities](/components/utilities#repeated-event-guard) |

---

## Атрибуты, задаваемые пользователем

Атрибуты, которые вы передаёте сами, чтобы задействовать общую стилизацию или поведение. Некоторые из них (например, атрибуты встроенных меток ниже) также устанавливаются компонентами внутренне для их собственной разметки, но общие вычислители атрибутов данных не добавляют их к пользовательскому содержимому. Передайте их как пропы на элемент, на который нужно повлиять, и общие вычислители атрибутов данных пересылают их в DOM без изменений.

| Атрибут                        | Использование                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | управление анимацией значка                   |
| `data-hx-button-min-width`       | пользовательская минимальная ширина кнопки              |
| `data-hx-label-check-msg`        | текст сообщения проверки валидации            |
| `data-hx-label-svg-icon`         | индикатор значка метки; комбинируйте с `data-hx-label-input-embed` для значков-меток внутри полей ввода (не добавляйте маркеры prefix/suffix к значкам-меткам) |
| `data-hx-label-input-embed`      | встраивает `HxLabel` в `prefix`/`suffix` поля ввода; работает в паре с `data-hx-label-svg-icon` и боковыми маркерами ниже |
| `data-hx-label-input-prefix`     | помечает текстовую встроенную метку как часть `prefix` поля ввода (требует `data-hx-label-input-embed`); добавляет горизонтальный отступ 8px по умолчанию, 4px со стороны значка рядом со значком-меткой, и убирает дублирующийся левый отступ у каждой последующей текстовой prefix-метки |
| `data-hx-label-input-suffix`     | помечает текстовую встроенную метку как часть `suffix` поля ввода (требует `data-hx-label-input-embed`); добавляет горизонтальный отступ 8px по умолчанию, 4px со стороны значка рядом со значком-меткой, и убирает дублирующийся левый отступ у каждой последующей текстовой suffix-метки |
| `data-hx-margin-t`               | пользовательский верхний отступ                        |
| `data-hx-margin-r`               | пользовательский правый отступ                      |
| `data-hx-margin-b`               | пользовательский нижний отступ                     |
| `data-hx-margin-l`               | пользовательский левый отступ                       |
| `data-hx-flex-cell-grow`         | коэффициент grow flex-ячейки                    |
| `data-hx-align-self`             | выравнивание flex/grid-ячейки по себе          |
| `data-hx-grid-cell-row`          | начало строки grid-ячейки                      |
| `data-hx-grid-cell-rows`         | размах строки grid-ячейки                       |
| `data-hx-grid-cell-col`          | начало столбца grid-ячейки                   |
| `data-hx-grid-cell-cols`         | размах столбца grid-ячейки                    |
| `data-hx-justify-self`           | самовыравнивание grid-ячейки по горизонтали             |
| `data-hx-first-element`          | задаваемая пользователем цель фокуса для оверлея     |

---

## Стилизация с помощью атрибутов данных

Поскольку каждый компонент раскрывает своё состояние через атрибуты `data-hx-*`, вы можете напрямую адресовать нужное состояние в CSS:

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

Маркер типа компонента (`data-hx-button`, `data-hx-input`, …) всегда записывается на корневом элементе компонента, поэтому он служит надёжным якорем для селектора.
