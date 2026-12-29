# data-hx-* 属性

凡组件皆以 `data-hx-*` 属性为 CSS 选择器与内部状态之所凭。诸属性皆由 `src/utils/props.ts` 中共用之数据属性计算器所生，或以专设之 prop 驱动，或径以 `data-*` prop 直通而成：

## HxOmittedDataAttributes

由组件**内部**掌之。不入公开 props —— 自外设之则无效，盖组件恒自书其值也。中有类型标记（常存），亦有载状态者（唯活跃时方存）。

### 组件类型标记

各组件于根 DOM 元素自书其类型标记，如 `<div data-hx-xxx="">`。

| 属性              | 组件                              | 用法                             |
|------------------------|----------------------------------------|-----------------------------------|
| `data-hx-label`        | `HxLabel`                              | `<span data-hx-label="">`         |
| `data-hx-badge`        | `HxBadge`                              | `<span data-hx-badge="">`         |
| `data-hx-svg-icon`     | `computeSvgIconDefaults`（icons/utils） | `<svg data-hx-svg-icon="">`       |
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
| `data-hx-with-check`   | `HxWithCheck`（HOC）、`HxTextarea`、`HxUpload` | `<div data-hx-with-check="">` —— 唯声明 `$check` 规则（`handle` 非空）时方书 |
| `data-hx-with-check-box` | `HxWithCheck`（HOC） | `<div data-hx-with-check-box="">` —— HOC 之布局包裹，无论规则如何皆书 |
| `data-hx-with-label-box` | `HxWithLabel`（HOC） | `<div data-hx-with-label-box="">` —— HOC 之布局包裹 |
| `data-hx-with-label-row` | `HxWithLabel`（HOC） | `<div data-hx-with-label-row="">` —— 首行，藏标签与图标 |
| `data-hx-with-label-text` | `HxWithLabel`（HOC） | `<span data-hx-label="" data-hx-with-label-text="">` —— 标签文字之 span |
| `data-hx-with-label-icon` | `HxWithLabel`（HOC） | `<span data-hx-label="" data-hx-with-label-icon="">` —— 提示图标之 span |
| `data-hx-with-label-icon-kind` | `HxWithLabel`（HOC） | 预设图标之类 `required` / `info` / `question`；自定义图标则无 |

### 根、传送门、主题与语言

| 属性             | 组件                                           | 用法                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` —— 应用最外层之容器                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` —— 此根之唯一标识，用以将校验派发限于此根                               |
| `data-hx-portal-root` | `HxPopupProvider`、`HxOverlayPortalRoot`、`HxTooltipProvider`、`UploadItemGalleryPreview` | `<div data-hx-portal-root="">` —— `document.body` 中传送之去处                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` —— 浮层实例之标识，用以将校验派发限于此浮层                     |
| `data-hx-theme`       | `HxRoot`、`HxPopupProvider`、`HxOverlayPortalRoot`、`HxTooltipProvider`、`UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` 于 `[data-hx-root]` 与 `[data-hx-portal-root]` —— 当前主题代码，可供使用方 CSS 选择器取用 |
| `data-hx-language`    | `HxRoot`、`HxPopupProvider`、`HxOverlayPortalRoot`、`HxTooltipProvider`、`UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` 于 `[data-hx-root]` 与 `[data-hx-portal-root]` —— 当前语言           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` 于 `<html>` 与 `<body>` —— 施全局重置                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | 浮层开启时置于 `<body>`；于其设为 `none` 之前，先存原有 `pointer-events` 之值         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider`（所系之根：标签根、标签首栏、标签主体、面板根、浮层传送根） | 由 `bind()` 所书；其值为注册之上下名，元素亦载以符号为键之上下文句柄 —— 见[钩子](/components/hooks#usehxhierarchy) |

### 通用

此诸属性由共用之 prop 接口（`CommonBorderProps`、`CommonPaddingProps`、`VisibleProps`、`DisabledProps` 等）所生，经 `DOMUtils.exposePropsToDOM` 书于各组件之根 DOM 元素，或以 `setAttribute`/`removeAttribute` 命令式御之。

`DOMUtils.exposePropsToDOM` 于值抵 DOM 之前先为归一，故布尔 prop 与属性之形可互易：

- `data-hx-visible`：`true` / `''` / 凡非 `false` 之值皆出 `''`；唯 `false` 出 `'no'`
- `data-hx-disabled` / `data-hx-readonly`：`true` / `''` 出 `''`；他值（含 `false`）则尽去其属性
- 此即 `data-hx-disabled={disabled}` 于内部元素可传原布尔之故 —— 计算器自转之，非 React 渲出 `="true"` 也

| 属性                 | 组件                                                                                                                                                                                                                                                                                                                           | 用法                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` —— 响应式数据之路径     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | 显时 `''`，隐时 `'no'`                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | 启用时 `(void 0)`，禁用时 `''`           |
| `data-hx-readonly`        | `HxInput`、`HxFormatInput`、`HxTextarea`、`HxInputBox`                                                                                                                                                                                                                                                                              | 非只读时 `(void 0)`，只读时 `''`      |
| `data-hx-focus`           | `HxSelect`、`HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | 弹层开启时 `el.setAttribute('data-hx-focus', '')`  |
| `data-hx-hover`           | `HxActions`、`HxCheckbox`、`HxRadio`、`HxSelect`、`HxDateTimePicker`                                                                                                                                                                                                                                                                 | 鼠标移入时 `el.setAttribute('data-hx-hover', '')` |
| `data-hx-color`           | `HxLabel`、`HxButton`、`HxCallout`、`HxSeparator`、`HxToast`                                                                                                                                                                                                                                                                        | `{color}` prop 之值                                  |
| `data-hx-border`          | `HxBox`、`HxFlex`、`HxGrid`、`HxPanel`、`HxTabs`                                                                                                                                                                                                                                                                                    | `border` prop 为真时 `''`，否则不存     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` —— 边框之色                              |
| `data-hx-border-radius`   | `HxLabel`、`HxBox`、`HxFlex`、`HxGrid`、`HxPanel`、`HxActions`、`HxTabs`、`HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`、`"round"`（唯 HxBadge，徽章高度之半）或 `borderRadius` prop 之值          |
| `data-hx-padding-x`       | `HxLabel`、`HxBox`、`HxFlex`、`HxGrid`、`HxTabs`                                                                                                                                                                                                                                                                                    | `{paddingX}` prop 之值                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | `{paddingY}` prop 之值                               |
| `data-hx-padding-t`       | `HxBox`、`HxFlex`、`HxGrid`、`HxTabs`                                                                                                                                                                                                                                                                                               | `{paddingT}` prop 之值                               |
| `data-hx-padding-b`       | `HxBox`、`HxFlex`、`HxGrid`、`HxTabs`                                                                                                                                                                                                                                                                                               | `{paddingB}` prop 之值                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | `{marginX}` prop 之值                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | `{marginY}` prop 之值                                |
| `data-hx-cell-gap-x`      | `HxFlex`、`HxGrid`、`HxMRadio`、`HxMCheckbox`                                                                                                                                                                                                                                                                                       | `{gapX}` prop 之值                                   |
| `data-hx-cell-gap-y`      | `HxFlex`、`HxGrid`、`HxMRadio`、`HxMCheckbox`                                                                                                                                                                                                                                                                                       | `{gapY}` prop 之值                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | `{justifyItems}` prop 之值                           |
| `data-hx-justify-content` | `HxFlex`、`HxGrid`                                                                                                                                                                                                                                                                                                                  | `{justifyContent}` prop 之值                         |
| `data-hx-align-items`     | `HxFlex`、`HxGrid`                                                                                                                                                                                                                                                                                                                  | `{alignItems}` prop 之值                             |
| `data-hx-align-content`   | `HxFlex`、`HxGrid`                                                                                                                                                                                                                                                                                                                  | `{alignContent}` prop 之值                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | `{minWidth}` prop 之值                               |
| `data-hx-width`           | `HxWidthConstrainedProps`、`HxOverlay`                                                                                                                                                                                                                                                                                              | `{width}` prop 之值                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | `{maxWidth}` prop 之值                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | `{minHeight}` prop 之值                              |
| `data-hx-height`          | `HxHeightConstrainedProps`、`HxOverlay`                                                                                                                                                                                                                                                                                             | `{height}` prop 之值                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`、`HxOverlay`                                                                                                                                                                                                                                                                                             | `{maxHeight}` prop 之值                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | 示消息时为 `warn` 或 `error`，校验通过则去之 |

### SVG 图标

| 属性               | 组件                                            | 用法                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | `src/components/icons/` 下之六十二图标组件 | `<svg data-hx-svg-icon-name="calendar">` —— 图标标识 |

### 标签

| 属性                         | 组件                | 用法                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` —— 标签之文                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` —— `opaque` prop 为真时之实底   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` —— `indent` prop 为真时缩进其文  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` —— 设 `clickable` prop 时指针呈手形 |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` —— 设 `hoverable` prop 时有悬停之效   |
| `data-hx-label-active`            | `HxLabel`、`HxSelect`    | `<span data-hx-label-active="">` —— 活跃／已选之态                          |
| `data-hx-label-input-placeholder` | `HxInputBox`、`HxSelect` | `<span data-hx-label-input-placeholder="">` —— 输入框内之占位文       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`、`HxSelect`、`HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` —— 将标签／占位裁为一行，缀以省略号 |

### 徽章

| 属性                     | 组件 | 用法                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` —— 取自 `variant` prop 之变体                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` —— 取自 `size` prop 之尺寸                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` —— 取自 `borderRadius` prop 之圆角，`"round"` 即徽章高度之半 |

### 输入

| 属性             | 组件    | 用法                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` —— 输入之包裹           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` —— 内层输入元素 |

### 文本域

| 属性                           | 组件    | 用法                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` —— 文本域之包裹                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` —— 取自 `rows` prop 之行数        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` —— 取自 `autoRows` prop 之最大行数 |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` —— 取自 `resize` prop 之缩放    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` —— 占位浮层             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` —— 字数上限之计数    |

### 复选框／MCheckbox

| 属性                      | 组件     | 用法                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` —— 已选之态                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` —— 幕帘动画元素                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` —— 勾选图标，尺寸依复选框之规则            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` —— 取自 `direction` prop 之布局向 |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` —— 列数，自一至十，取自 `lanes`            |

### 单选钮／MRadio

| 属性                   | 组件  | 用法                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` —— 已选之态               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` —— 幕帘动画元素  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` —— 布局之向   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` —— 列数，自一至十      |

### 选择器

| 属性                | 组件  | 用法                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` —— 折角与清除之图标 |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` —— 触发器内已选标签之 span |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` —— 弹层中之选项容器                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` —— 弹层中逐项之选项                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` —— 此选项之 `value`                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` —— 弹层内之筛选输入                                        |

### MSelect

| 属性                          | 组件   | 用法                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` —— 触发器中已选标签之 span |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` —— `+N` 溢出徽章       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` —— 触发器中徽章之列        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | 触发器以紧凑模式渲染时存                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` —— 弹层内之筛选输入       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` —— 折角按钮                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` —— 弹层中之选项容器             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` —— 弹层中逐项之选项       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` —— 此选项之 `value`           |

### 选项标签

| 属性                        | 组件       | 用法                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | 所系模型之值（数组之值以 `,` 相连）                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` —— 已解析标签间之 `,`  |

### 日期时间选择器

| 属性           | 组件          | 用法                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` —— 日历与清除之图标 |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` —— 弹层面板容器                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | 弹层之首栏、尾栏（今日／清除／确定）与时间输入之行                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | 日／月／年面板之容器                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | 星期之首与日格之间之界线                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | 星期列之标签；其值为星期之键（如 `mon`）                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | 标记周末之列与周末之日格                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | 首尾之按钮：`prev-year`、`prev-month`、`month`、`year`、`next-month`、`next-year`、`today`、`clear`、`confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | 格标签内之行内 span，载该日期之年号名         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | 行内 span，以 ` / ` 相连之异年号名（年号之界） |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | 施于各网格单元；其值为该格之公历键（月内之日／月／年数） |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | 标记日／月面板中之公元前单元                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | 标记逾九九九九年之单元                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | 切换时面板显示之态：`hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | 网格高亮所属之日／月／年                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | 标记与模型值之日／月／年相符之单元           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | 标记属于所示月份之日格                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | 时间分段之输入：值作 `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | 时间行首之装饰性一像素线                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | 时间分段输入间之 `:` 标签                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | 格式含分／秒之段时存              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | 尾栏内之分隔元素                                                 |

### 按钮

| 属性                       | 组件                                                   | 用法                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` —— 取自 `variant` prop 之变体    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` —— 文本转大写       |
| `data-hx-button-input-embed`    | `HxSelect`、`HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` —— 嵌于输入框内之图标按钮 |
| `data-hx-button-svg-icon`       | `HxActions`、`HxPagination`、`HxSelect`、`HxDateTimePicker` | `<button data-hx-button-svg-icon="">` —— 纯 SVG 之图标按钮                 |

### 动作

| 属性                 | 组件   | 用法                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` —— 弹层中之选项容器 |

### 上传

| 属性                          | 组件                                          | 用法                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`、`UploadGallery`、`UploadDnd` | `<div data-hx-upload-trigger="">` —— 触发之包裹                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` —— 错误之文                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` —— 拖放之图标                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` —— 拖放上传之文        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` —— 拖放之说明文    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` —— 底边装饰  |
| `data-hx-upload-files`             | `UploadButton`、`UploadDnd`                    | `<div data-hx-upload-files="">` —— 文件列之容器                   |
| `data-hx-upload-file`              | `UploadItemGallery`、`UploadItemList`          | `<div data-hx-upload-file="">` —— 逐项文件                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`、`UploadItemList`          | `<div data-hx-upload-file-error="">` —— 有误之文件项             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` —— 文件详情之区           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` —— 文件名                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` —— 文件扩展名               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` —— 文件大小                        |
| `data-hx-upload-file-upload`       | `UploadItemList`、`UploadItemGallery`          | `<button data-hx-upload-file-upload="">` —— 重传之按钮          |
| `data-hx-upload-file-download`     | `UploadItemList`、`UploadItemGallery`          | `<button data-hx-upload-file-download="">` —— 下载之按钮            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` —— 预览之按钮              |
| `data-hx-upload-file-delete`       | `UploadItemList`、`UploadItemGallery`          | `<button data-hx-upload-file-delete="">` —— 删除之按钮                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` —— 上传中之态图标        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` —— 裹动作按钮之行 |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`、`UploadItemList`          | `<span data-hx-upload-file-percentage="">` —— 上传进度之百分比 |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`、`UploadItemList`          | `<span data-hx-upload-file-error-msg="">` —— 各文件之错误文      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` —— 缩略图容器          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` —— 非图片文件之占位图标  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` —— 缩略之图                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` —— 画廊触发之图标          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` —— 画廊触发之文         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` —— 模态背景             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` —— 预览模态之态     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` —— 预览内容之容器   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` —— 预览缩放之比    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` —— 预览矩形之界            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` —— 已缩放之图元素 |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` —— 预览尾部动作之行 |

`data-hx-upload-color` 已废：今上传组件书共用之 `data-hx-color`（由 `color` prop 经其计算器而书）。`data-hx-upload-variant` 仍自 `variant` prop 书之。

### 分隔

| 属性                     | 组件     | 用法                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` —— 横／竖 |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` —— 线之长或高       |

### 提示框

| 属性                    | 组件   | 用法                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` —— 背景之区        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` —— 内容之区              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` —— 图标之区                    |

提示框之色无专属属性 —— `kind` 解为调色板之色，组件书作 `data-hx-color` 于 `data-hx-callout-background` 之上。

### Flex／Grid

| 属性                | 组件 | 用法                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` —— 行／列之向 |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` —— 已启换行               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` —— 列数              |

### 面板

| 属性                       | 组件                | 用法                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` —— 可折叠之面板                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` —— 折叠之态（经 setAttribute） |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` —— 首栏容器                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` —— 标题之文                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` —— 折叠开关           |
| `data-hx-panel-body`            | `HxPanelBody`、`HxPanel` | `<div data-hx-panel-body="">` —— 主体容器                          |

### 标签（Tabs）

| 属性                              | 组件                  | 用法                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` —— 标活跃标签指示之位 |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` —— 活跃标签之序                  |
| `data-hx-tab-active`                   | `HxTabHeader`、`HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` —— 活跃标签之标记                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` —— 标签首栏之容器                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` —— 逐项标签之首                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` —— 标签主体之容器                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` —— 逐项标签之体                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`、`HxTabBody` | `<div data-hx-tab-mark="0">` —— 标签序之标记                                         |
| `data-hx-tab-index`                    | `HxTabHeader`、`HxTabBody` | `<div data-hx-tab-index="0">` —— 标签之序                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` —— 活跃标签之底线指示        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` —— 溢出之「更多」标签                           |
| `data-hx-tabs-state-indicator`         | `HxTabs`（内部）        | `<div data-hx-tabs-state-indicator="">` —— 内容内部之状态元素；载 `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### 分页

| 属性                              | 组件      | 用法                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` —— 总页数         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` —— 总项数之示   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` —— 「总计」之 i18n 键 |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` —— 「项」之 i18n 键 |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` —— 页大小之选      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` —— 当前页数    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` —— 「/」之 i18n 键    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` —— 「,」之 i18n 键      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` —— 页大小之值   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` —— 「/ 页」之 i18n 键    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` —— 总数     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` —— 前页         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` —— 后页             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` —— 载入浮层             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` —— 转轮之位                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` —— 变更回调未竟时浮层活跃        |

### 浮层

| 属性                   | 组件           | 用法                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` —— 背景元素                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` —— 浮层动画之态（经 setAttribute） |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` —— 吐司内容之包裹                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` —— 图标与消息之行                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` —— 类型图标                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` —— 消息之文                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` —— 尾部按钮之行                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` —— 自散进度之条                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` —— 消散动画之态  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` —— 警示内容之包裹                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` —— 图标与消息之行                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` —— 种类图标                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` —— 消息之文                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` —— 尾部按钮之行                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` —— 对话框之标记                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` —— 抽屉之标记                                           |

### 弹层

| 属性                        | 组件          | 用法                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` —— 弹层生命周期之态（经 setAttribute）      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` —— 略开合之动画 |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` —— 限于选择器弹层                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` —— 限于 MSelect 弹层                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` —— 限于动作弹层                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` —— 限于日期时间选择器弹层                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` —— 限于表之排序弹层             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` —— 限于表之筛选弹层         |

### 表

| 属性 | 组件 | 用法 |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` —— 组件之标记 |
| `data-hx-table-layout` | `HxTableLayout` | grid-template 容器 |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | 首栏／主体之容器 |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | 各单元格组件 | 逐项首／身之单元格 |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | 首栏单元格 | 单元格于网格中之置 |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | 主体单元格 | 单元格于网格中之置 |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | 诸单元格 | 网格置值（行／列之数）；粘附偏移之算读之 |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | 单元格 | 粘附边缘之标记 |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | 单元格 | 粘附范围之首／末列；粘附边缘之影所绘之处 |
| `data-hx-table-cell-block-end` / `-inline-end` | 主体单元格 | 主体块之末行／末列；边缘装饰之对称占位 |
| `data-hx-table-cell-last-row` | 主体单元格 | 存于主体末行诸单元格 |
| `data-hx-table-cell-z-index` | 主体单元格 | 粘附单元之层叠序值 |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | 单元格 | 网格线之显 |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | 单元格 | 行之斑纹 |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | 主体单元格 | 嵌套行之态 |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | 主体诸行 | 行包裹上折叠／展开之嵌套行标记 |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | 主体单元格 | 分群之行 |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | 嵌套行之算子 | 展开／折叠之按钮 |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | 行序之列 | 行之编号 |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | 自填之单元格 | 空隙之占位 |
| `data-hx-table-body-no-data-cell` | 空之主体 | 「无数据」之单元格 |
| `data-hx-table-toolbar` | `HxTableToolbar` | 工具栏容器；唯声明排序／筛选／模糊时方渲染 |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | 条件之行（模糊输入与排序／筛选按钮）及其可伸之隔 |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | 已施条件之行（排序／筛选条件活跃时渲染） |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | 模糊筛选之输入 |
| `data-hx-table-toolbar-button` | 工具栏之按钮 | 值为 `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | 已施之行 | 已施排序条件之徽章（升／降图标） |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | 已施之行 | 已施筛选条件之徽章及其法名 |
| `data-hx-table-sort-columns` / `-sort-column` | 排序弹层 | 有序列之容器／每排序列一行 |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | 排序弹层 | 行之序、列之键与升降之开关 |
| `data-hx-table-sort-more-column` / `-no-sort-column` | 排序弹层 | 增列之选／空态之标签 |
| `data-hx-table-sort-button` / `-sort-operators` | 排序弹层 | 确定／取消／清除按钮之行 |
| `data-hx-active` | 排序弹层 | 标记排序列上活跃之升／降向 |
| `data-hx-table-filter-columns` / `-filter-column` | 筛选弹层 | 有序列之容器／每筛选列一行 |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | 筛选弹层 | 行之序、列之键、方法之选、值之编辑器 |
| `data-hx-table-filter-column-button` | 筛选弹层 | 逐行清除之按钮 |
| `data-hx-table-filter-more-column` / `-no-filter-column` | 筛选弹层 | 增列之选／空态之标签 |
| `data-hx-table-filter-button` / `-filter-operators` | 筛选弹层 | 确定／取消／清除按钮之行 |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | 尾部与隔 |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | 内容之区 | 滚动／粘附之态 |

### 提示

| 属性 | 组件 | 用法 |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | 根之标记 |
| `data-hx-tooltip-content` | `HxTooltip` | 内容元素 |
| `data-hx-tooltip-arrow` | `HxTooltip` | 箭标元素 |
| `data-hx-tooltip-handle` | `HxTooltip` | 实例句柄之标识，书于提示之 `[data-hx-portal-root]` |
| `data-hx-tooltip-position` | `HxTooltip` | 已解析之位 |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | 触发之向为 RTL |
| `data-hx-tooltip-podium` | 凡带 `tooltip` prop 之组件 | 由 `usePropsToDomExpose` 书于载提示之元素；内层提示悬停时，止其传导于最近之台 |

### 暂态

| 属性                                 | 组件  | 用法                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` —— 筛选时于隐选项之前，先存原 display 之值 |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | 与 `HxSelect` 同法，用于多选弹层                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination`（所设）、`HxSelect`（所遵） | 锁选择器之激活点而不示禁用之态 —— 见[通用概念](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | `DOMUtils` 重复事件之护 | 守护处理运行时所持之暂态属性（`data-hx-aemt-suppress-error-report=""` 可免超时错误之报）—— 见[器用](/components/utilities#repeated-event-guard) |

---

## 用户可设之属性

君自传于元素以启共用之样式或行者。其数（如下方内嵌标签之属性）亦为组件自用于其标记，然共用之数据属性计算器不加之于用户内容。欲影响何元素，即以 props 传之，共用之数据属性计算器原样转致 DOM。

| 属性                        | 用法                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | 图标动画之控                   |
| `data-hx-button-min-width`       | 自定义按钮最小之宽              |
| `data-hx-label-check-msg`        | 校验消息之文            |
| `data-hx-label-svg-icon`         | 标签图标之示；用于输入框内图标标签时与 `data-hx-label-input-embed` 并用（勿与图标标签加 prefix／suffix 之标） |
| `data-hx-label-input-embed`      | 将 `HxLabel` 嵌于输入框之 `prefix`／`suffix`；与 `data-hx-label-svg-icon` 及下诸侧标并用 |
| `data-hx-label-input-prefix`     | 标文字内嵌标签为输入框 `prefix` 之一分（须并设 `data-hx-label-input-embed`）；添默认 8px 水平 padding，邻图标标签时向图标一侧为 4px，并去后续文字 prefix 标签重复之左 padding |
| `data-hx-label-input-suffix`     | 标文字内嵌标签为输入框 `suffix` 之一分（须并设 `data-hx-label-input-embed`）；添默认 8px 水平 padding，邻图标标签时向图标一侧为 4px，并去后续文字 suffix 标签重复之左 padding |
| `data-hx-margin-t`               | 自定义上边距                        |
| `data-hx-margin-r`               | 自定义右边距                      |
| `data-hx-margin-b`               | 自定义下边距                        |
| `data-hx-margin-l`               | 自定义左边距                        |
| `data-hx-flex-cell-grow`         | Flex 单元伸长之因数                    |
| `data-hx-align-self`             | Flex／Grid 单元自身之对齐          |
| `data-hx-grid-cell-row`          | 网格单元行之首                      |
| `data-hx-grid-cell-rows`         | 网格单元行所跨                       |
| `data-hx-grid-cell-col`          | 网格单元列之首                   |
| `data-hx-grid-cell-cols`         | 网格单元列所跨                    |
| `data-hx-justify-self`           | 网格单元自身之齐             |
| `data-hx-first-element`          | 用户为浮层所设之聚焦目标     |

---

## 以数据属性为文饰

诸组件皆以 `data-hx-*` 属性呈其状态，故可径于 CSS 中取其确切之态：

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

组件类型之标记（`data-hx-button`、`data-hx-input` 等）恒书于组件之根元素，故为可靠之选择锚。
