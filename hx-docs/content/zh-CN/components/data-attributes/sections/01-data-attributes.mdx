# data-hx-* 属性

所有组件都使用 `data-hx-*` 属性作为 CSS 选择器和内部状态。每个属性都由 `src/utils/props.ts` 中的共享数据属性计算器生成，既可由专用 prop 驱动，也可由直接透传的 `data-*` prop 驱动：

## HxOmittedDataAttributes

由组件**内部**管理。不属于公共 props —— 从外部设置无效，因为组件始终写入自己的值。有些是类型标记（始终存在），有些携带状态（仅在激活时存在）。

### 组件类型标记

每个组件在根 DOM 元素上写入自己的类型标记，形式为 `<div data-hx-xxx="">`。

| 属性              | 组件                              | 用法                             |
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
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — 仅在声明了 `$check` 规则（`handle` 非空）时写入 |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — HOC 的布局包装器，无论规则如何都会写入 |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — HOC 的布局包装器 |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — 第一行，包含标签和图标 |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — 标签文字 span |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — tooltip 图标 span |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | 预设图标类型 `required` / `info` / `question`；自定义图标时不存在 |

### 根 / Portal / 主题 / 语言

| 属性             | 组件                                           | 用法                                                                                                                     |
|-----------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — 最外层应用容器                                                                         |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — 该根的唯一 id，用于将 check 派发限定到该根                               |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — `document.body` 中的 portal 目标位置                                                    |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — 浮层实例 id，用于将 check 派发限定到该浮层                     |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-theme', value)` 在 `[data-hx-root]` 和 `[data-hx-portal-root]` 上执行 — 当前主题代码，可供使用方的 CSS 选择器使用 |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `el.setAttribute('data-hx-language', value)` 在 `[data-hx-root]` 和 `[data-hx-portal-root]` 上执行 — 当前语言           |
| `data-hx-reset-styles` | `HxRoot`                                | `el.setAttribute('data-hx-reset-styles', '')` 在 `<html>` 和 `<body>` 上执行 — 应用全局重置                           |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                              | 在弹出层打开期间设置到 `<body>` 上；在将 `pointer-events` 设为 `none` 之前保存其原始值         |
| `data-hx-hierarchy-context` | `HxHierarchyProvider`（绑定的根：标签页根、标签页表头、标签页主体、面板根、浮层 portal 根） | 由 `bind()` 写入；值是注册的上下文名称，元素还携带以 symbol 为键的上下文句柄 —— 参见 [Hooks](/components/hooks#usehxhierarchy) |

### 通用

这些属性由共享 prop 接口（`CommonBorderProps`、`CommonPaddingProps`、`VisibleProps`、`DisabledProps` 等）生成，并通过 `DOMUtils.exposePropsToDOM` 写入每个组件的根 DOM 元素，或通过 `setAttribute` / `removeAttribute` 以命令式方式控制。

`DOMUtils.exposePropsToDOM` 会在值到达 DOM 之前进行规范化，因此布尔 prop 和属性形式可以互换：

- `data-hx-visible`：`true` / `''` / 任何非 `false` 值都会渲染为 `''`；只有 `false` 渲染为 `'no'`
- `data-hx-disabled` / `data-hx-readonly`：`true` / `''` 渲染为 `''`；任何其他值（包括 `false`）都会完全移除该属性
- 这就是为什么 `data-hx-disabled={disabled}` 可以在内部元素上传入原始布尔值 —— 计算器会进行转换，而不是 React 渲染 `="true"`

| 属性                 | 组件                                                                                                                                                                                                                                                                                                                           | 用法                                                 |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — 响应式数据路径     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | 可见时为 `''`，隐藏时为 `'no'`                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | 启用时为 `(void 0)`，禁用时为 `''`           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | 非只读时为 `(void 0)`，只读时为 `''`      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | 弹出层打开时 `el.setAttribute('data-hx-focus', '')`  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | 鼠标进入时 `el.setAttribute('data-hx-hover', '')` |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | `{color}` prop 的值                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `border` prop 为 true 时为 `''`，否则不存在     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — 边框颜色                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`、`"round"`（仅 HxBadge，徽章高度的一半）或 `borderRadius` prop 的值          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | `{paddingX}` prop 的值                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | `{paddingY}` prop 的值                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | `{paddingT}` prop 的值                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | `{paddingB}` prop 的值                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | `{marginX}` prop 的值                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | `{marginY}` prop 的值                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | `{gapX}` prop 的值                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | `{gapY}` prop 的值                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | `{justifyItems}` prop 的值                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{justifyContent}` prop 的值                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{alignItems}` prop 的值                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{alignContent}` prop 的值                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | `{minWidth}` prop 的值                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | `{width}` prop 的值                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | `{maxWidth}` prop 的值                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | `{minHeight}` prop 的值                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | `{height}` prop 的值                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | `{maxHeight}` prop 的值                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | 显示消息时为 `warn` 或 `error`，校验通过时移除 |

### SVG 图标

| 属性               | 组件                                            | 用法                                                      |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | `src/components/icons/` 下的全部 62 个图标组件 | `<svg data-hx-svg-icon-name="calendar">` — 图标标识符 |

### Label

| 属性                         | 组件                | 用法                                                                             |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — 标签文本内容                            |
| `data-hx-label-opaque`            | `HxLabel`                | `<span data-hx-label-opaque="">` — `opaque` prop 为 true 时使用不透明背景   |
| `data-hx-label-text-indent`       | `HxLabel`                | `<span data-hx-label-text-indent="">` — `indent` prop 为 true 时缩进文本  |
| `data-hx-label-clickable`         | `HxLabel`                | `<span data-hx-label-clickable="">` — 设置 `clickable` prop 时使用指针光标 |
| `data-hx-label-hoverable`         | `HxLabel`                | `<span data-hx-label-hoverable="">` — 设置 `hoverable` prop 时启用悬停效果   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — 激活 / 选中状态                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — 输入框内的占位文本       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — 将标签 / 占位文本裁剪为单行并显示省略号 |

### Badge

| 属性                     | 组件 | 用法                                                                                 |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — 来自 `variant` prop 的变体                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — 来自 `size` prop 的尺寸                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — 来自 `borderRadius` prop 的边框半径，`"round"` = 徽章高度的一半 |

### 输入框

| 属性             | 组件    | 用法                                                  |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — 输入框包装器           |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — 内部输入元素 |

### 文本域

| 属性                           | 组件    | 用法                                                                      |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — 文本域包装器                         |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — 来自 `rows` prop 的行数        |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — 来自 `autoRows` prop 的最大行数 |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — 来自 `resize` prop 的调整大小方式    |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — 占位文本浮层             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — 字符限制计数器    |

### 复选框 / MCheckbox

| 属性                      | 组件     | 用法                                                                                 |
|--------------------------------|---------------|---------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — 选中状态                                   |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — 幕帘动画元素                      |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — 勾选图标，尺寸由复选框规则决定            |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — 来自 `direction` prop 的布局方向 |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — 来自 `lanes` 的通道数，1–10            |

### 单选框 / MRadio

| 属性                   | 组件  | 用法                                                          |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — 选中状态               |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — 幕帘动画元素  |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — 布局方向   |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — 通道数，1–10      |

### 选择器

| 属性                | 组件  | 用法                                                                                                        |
|--------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`    | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — 下拉箭头和清除图标 |
| `data-hx-select-input-label` | `HxSelect` | `<span data-hx-select-input-label="">` — 触发器内的已选标签 span |
| `data-hx-select-options` | `HxSelect` | `<div data-hx-select-options="">` — 弹出层中的选项容器                                               |
| `data-hx-select-option`  | `HxSelect` | `<span data-hx-select-option="">` — 弹出层中的单个选项项                                         |
| `data-hx-select-option-value` | `HxSelect` | `<span data-hx-select-option-value="us">` — 选项的 `value`                                             |
| `data-hx-select-input`   | `HxSelect` | `<input data-hx-select-input="">` — 弹出层内的过滤输入框                                        |

### MSelect

| 属性                          | 组件   | 用法                                                                        |
|------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`     | `HxMSelect` | `<span data-hx-m-select-input-label="">` — 触发器中的已选标签 span |
| `data-hx-m-select-input-label-more`| `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — `+N` 溢出徽章       |
| `data-hx-m-select-input-options`   | `HxMSelect` | `<span data-hx-m-select-input-options="">` — 触发器中的徽章列表        |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | 触发器以紧凑模式渲染时存在                       |
| `data-hx-m-select-input`           | `HxMSelect` | `<input data-hx-m-select-input="">` — 弹出层内的过滤输入框       |
| `data-hx-m-select-icon`            | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — 下拉箭头按钮                 |
| `data-hx-m-select-options`         | `HxMSelect` | `<div data-hx-m-select-options="">` — 弹出层中的选项容器             |
| `data-hx-m-select-option`          | `HxMSelect` | `<span data-hx-m-select-option="">` — 弹出层中的单个选项项       |
| `data-hx-m-select-option-value`    | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — 选项的 `value`           |

### Options-Label

| 属性                        | 组件       | 用法                                                                     |
|----------------------------------|-----------------|---------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel` | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel` | 绑定的模型值（数组值用 `,` 连接）                      |
| `data-hx-options-label-separator`| `HxOptionsLabel` | `<span data-hx-options-label-separator="">` — 已解析标签之间的 `,`  |

### DateTimePicker

| 属性           | 组件          | 用法                                                                                                   |
|---------------------|--------------------|---------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`  | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — 日历和清除图标 |
| `data-hx-dtp-panel` | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — 弹出层面板容器                                                    |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | 弹出层头部栏、底部栏（Today / clear / OK）、时间输入行                     |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | 日 / 月 / 年面板容器                                                  |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | 星期表头与日期网格之间的分隔线                                  |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | 星期列标签；值为星期键（例如 `mon`）                            |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | 标记周末列和周末日期单元格                                             |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | 头部和底部按钮：`prev-year`、`prev-month`、`month`、`year`、`next-month`、`next-year`、`today`、`clear`、`confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | 单元格标签内带有该日期纪元名称的行内 span         |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | 带有以 ` / ` 连接的替代纪元名称的行内 span（纪元边界） |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | 存在于每个网格单元格上；值是单元格的公历键（月内日期 / 月份 / 年份数字） |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | 标记日 / 月面板中的公元前单元格                                             |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | 标记超过 9999 年的单元格                                                            |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | 切换期间的面板显示状态：`hide` / `prepare` / `show`     |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | 网格高亮所在的日 / 月 / 年                     |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | 标记与模型值的日 / 月 / 年匹配的单元格           |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | 标记属于当前显示月份的日期单元格                                        |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | 时间部分输入框：值为 `hour` / `minute` / `second`                                |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | 时间行开头的 1px 装饰线                                        |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | 时间部分输入框之间的 `:` 标签                                                  |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | 格式包含分钟 / 秒部分时存在              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | 底部栏内的分隔元素                                                 |

### 按钮

| 属性                       | 组件                                                   | 用法                                                                        |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — 来自 `variant` prop 的变体    |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — 大写文本转换       |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — 嵌入输入框内的图标按钮 |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — 仅含 SVG 的图标按钮                 |

### 操作

| 属性                 | 组件   | 用法                                                           |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — 弹出层中的选项容器 |

### 上传

| 属性                          | 组件                                          | 用法                                                                   |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — 触发器包装器                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — 错误消息                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — 拖放图标                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — 拖放上传文本        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — 拖放描述文本    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — 底部边框装饰  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — 文件列表容器                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — 单个文件项                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — 带错误的文件项             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — 文件详情区域           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — 文件名                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — 文件扩展名               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — 文件大小                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — 重试上传按钮          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — 下载按钮            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — 预览按钮              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — 删除按钮                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — 上传中状态图标        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — 包裹操作按钮的行 |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — 上传进度百分比 |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — 每个文件的错误消息      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — 缩略图容器          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — 非图片文件的占位图标  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — 缩略图                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — 画廊触发图标          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — 画廊触发文本         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — 模态框背景             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — 预览模态框状态     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — 预览内容容器   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — 预览的缩放比例    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — 预览矩形边界            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — 缩放后的图片元素 |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — 预览的底部操作行 |

`data-hx-upload-color` 已移除：上传组件现在写入共享的 `data-hx-color`（通过其计算器从 `color` prop 写入）。`data-hx-upload-variant` 仍会从 `variant` prop 写入。

### 分隔符

| 属性                     | 组件     | 用法                                                             |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — 水平 / 垂直 |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — 线长度或高度       |

### 标注

| 属性                    | 组件   | 用法                                                          |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — 背景区域        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — 内容区域              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — 图标区域                    |

标注颜色没有自己的属性 —— `kind` 会解析为调色板颜色，组件会将其作为 `data-hx-color` 写入 `data-hx-callout-background`。

### Flex / Grid

| 属性                | 组件 | 用法                                                         |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — 行 / 列方向 |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — 已启用换行               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — 列数              |

### 面板

| 属性                       | 组件                | 用法                                                                   |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — 可折叠面板                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — 折叠状态（通过 setAttribute） |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — 表头容器                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — 标题文本                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — 折叠开关           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — 主体容器                          |

### 标签页

| 属性                              | 组件                  | 用法                                                                                   |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — 标记活动标签页指示器的位置 |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — 活动标签页索引                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — 活动标签页标记                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — 标签页表头容器                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — 单个标签页表头                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — 标签页主体容器                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — 单个标签页主体                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — 标签页索引标记                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — 标签页索引                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — 活动标签页下划线指示器        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — 溢出的“更多”标签页                           |
| `data-hx-tabs-state-indicator`         | `HxTabs`（内部）        | `<div data-hx-tabs-state-indicator="">` — 内容内部的内部状态元素；携带 `data-hx-tabs-active-mark` / `data-hx-tabs-active-index` |

### 分页

| 属性                              | 组件      | 用法                                                              |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — 总页数         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — 总条目数显示   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — “Total” i18n 键 |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — “Items” i18n 键 |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — 分页大小选择器      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — 当前页码    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — “/” i18n 键    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — “,” i18n 键      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — 分页大小值   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — “/ Page” i18n 键    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — 总条目数     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — 上一页         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — 下一页             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — 加载浮层             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — 加载指示器位置                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — change 回调执行期间浮层处于活动状态        |

### 浮层

| 属性                   | 组件           | 用法                                                                               |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — 背景元素                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — 浮层动画状态（通过 setAttribute） |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — Toast 内容包装器                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — 图标 + 消息行                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — 类型图标                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — 消息文本                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — 底部按钮行                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — 自动关闭进度条                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — 关闭动画状态  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — Alert 内容包装器                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — 图标 + 消息行                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — 类型图标                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — 消息文本                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — 底部按钮行                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — 对话框标记                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — 抽屉标记                                           |

### 弹出层

| 属性                        | 组件          | 用法                                                                                |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — 弹出层生命周期状态（通过 setAttribute）      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — 跳过打开 / 关闭动画 |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — 限定为选择器弹出层                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — 限定为多选弹出层                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — 限定为操作弹出层                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — 限定为日期时间选择器弹出层                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — 限定为表格排序弹出层             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — 限定为表格过滤弹出层         |

### 表格

| 属性 | 组件 | 用法 |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — 组件标记 |
| `data-hx-table-layout` | `HxTableLayout` | grid-template 容器 |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | 表头 / 主体容器 |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | 单元格组件 | 单个表头 / 主体单元格 |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | 表头单元格 | 单元格的网格放置 |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | 主体单元格 | 单元格的网格放置 |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | 所有单元格 | 网格放置值（行 / 列编号）；粘性偏移计算会读取它们 |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | 单元格 | 粘性边缘标记 |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | 单元格 | 粘性范围的第一 / 最后一列；粘性边缘阴影绘制的位置 |
| `data-hx-table-cell-block-end` / `-inline-end` | 主体单元格 | 主体块的最后一行 / 最后一列；用于边缘样式的对称占位符 |
| `data-hx-table-cell-last-row` | 主体单元格 | 存在于最后一个主体行的单元格上 |
| `data-hx-table-cell-z-index` | 主体单元格 | 粘性单元格的堆叠顺序值 |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | 单元格 | 网格线可见性 |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | 单元格 | 行条纹 |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | 主体单元格 | 嵌套行状态 |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | 主体行 | 行包装器上的折叠 / 展开嵌套行标记 |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | 主体单元格 | 分组行 |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | 嵌套行操作器 | 展开 / 折叠按钮 |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | 行索引列 | 行编号 |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | 自动填充单元格 | 间隙占位符 |
| `data-hx-table-body-no-data-cell` | 空主体 | “无数据”单元格 |
| `data-hx-table-toolbar` | `HxTableToolbar` | 工具栏容器；仅在声明排序 / 过滤 / 模糊搜索时渲染 |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | 条件行（模糊输入框 + 排序 / 过滤按钮）及其弹性间隔 |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | 已应用条件行（排序 / 过滤条件激活时渲染） |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | 模糊过滤输入框 |
| `data-hx-table-toolbar-button` | 工具栏按钮 | 值为 `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | 已应用行 | 已应用的排序条件徽章（升序 / 降序图标） |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | 已应用行 | 已应用的过滤条件徽章及其方法标签 |
| `data-hx-table-sort-columns` / `-sort-column` | 排序弹出层 | 有序的列列表容器 / 每个排序列一行 |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | 排序弹出层 | 行索引、列键以及升序 / 降序切换 |
| `data-hx-table-sort-more-column` / `-no-sort-column` | 排序弹出层 | 添加列选择器 / 空状态标签 |
| `data-hx-table-sort-button` / `-sort-operators` | 排序弹出层 | 确认 / 取消 / 清除按钮行 |
| `data-hx-active` | 排序弹出层 | 标记排序行上活动的升序 / 降序方向 |
| `data-hx-table-filter-columns` / `-filter-column` | 过滤弹出层 | 有序的列列表容器 / 每个过滤列一行 |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | 过滤弹出层 | 行索引、列键、方法选择器、值编辑器 |
| `data-hx-table-filter-column-button` | 过滤弹出层 | 每行的清除按钮 |
| `data-hx-table-filter-more-column` / `-no-filter-column` | 过滤弹出层 | 添加列选择器 / 空状态标签 |
| `data-hx-table-filter-button` / `-filter-operators` | 过滤弹出层 | 确认 / 取消 / 清除按钮行 |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | 页脚和间隔 |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | 内容区域 | 滚动 / 粘性状态 |

### 提示

| 属性 | 组件 | 用法 |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | 根标记 |
| `data-hx-tooltip-content` | `HxTooltip` | 内容元素 |
| `data-hx-tooltip-arrow` | `HxTooltip` | 箭头元素 |
| `data-hx-tooltip-handle` | `HxTooltip` | 实例句柄 id，写入提示的 `[data-hx-portal-root]` |
| `data-hx-tooltip-position` | `HxTooltip` | 解析后的位置 |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | 触发器方向为 RTL |
| `data-hx-tooltip-podium` | 任何带 `tooltip` prop 的组件 | 由 `usePropsToDomExpose` 写入带提示的元素；内部提示的悬停会在最近的 podium 处停止传播 |

### 临时

| 属性                                 | 组件  | 用法                                                                                                                                      |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — 过滤期间隐藏选项前保存原始 display 值 |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | 与 `HxSelect` 相同机制，用于多选弹出层                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination`（设置）、`HxSelect`（响应） | 在不显示禁用外观的情况下锁定选择器的激活点 —— 参见 [Common Concepts](/components/common#temporary-paralysis) |
| `data-hx-aemt-<event>` | `DOMUtils` 重复事件防护 | 受防护处理器运行期间持有的临时属性（`data-hx-aemt-suppress-error-report=""` 可退出超时错误上报）—— 参见 [Utilities](/components/utilities#repeated-event-guard) |

---

## 用户可设置的属性

你自己传给元素以启用共享样式或行为的属性。其中一些（例如下面的嵌入式标签属性）也会被组件内部用于自身标记，但共享数据属性计算器不会把它们加到用户内容上。将它们作为 props 传给你想影响的元素，共享数据属性计算器会原样转发到 DOM。

| 属性                        | 用法                                    |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | 图标动画控制                   |
| `data-hx-button-min-width`       | 自定义按钮最小宽度              |
| `data-hx-label-check-msg`        | 校验检查消息文本            |
| `data-hx-label-svg-icon`         | 标签图标指示器；用于输入框内图标标签时与 `data-hx-label-input-embed` 组合（不要给图标标签添加 prefix/suffix 标记） |
| `data-hx-label-input-embed`      | 将 `HxLabel` 嵌入输入框的 `prefix`/`suffix`；与 `data-hx-label-svg-icon` 及下方侧边标记配合使用 |
| `data-hx-label-input-prefix`     | 将文本嵌入式标签标记为输入框 `prefix` 的一部分（需同时设置 `data-hx-label-input-embed`）；添加默认 8px 水平 padding，邻近图标标签时朝向图标一侧为 4px，并移除后续文本 prefix 标签重复的左侧 padding |
| `data-hx-label-input-suffix`     | 将文本嵌入式标签标记为输入框 `suffix` 的一部分（需同时设置 `data-hx-label-input-embed`）；添加默认 8px 水平 padding，邻近图标标签时朝向图标一侧为 4px，并移除后续文本 suffix 标签重复的左侧 padding |
| `data-hx-margin-t`               | 自定义上边距                        |
| `data-hx-margin-r`               | 自定义右边距                      |
| `data-hx-margin-b`               | 自定义下边距                     |
| `data-hx-margin-l`               | 自定义左边距                       |
| `data-hx-flex-cell-grow`         | Flex 单元格增长因子                    |
| `data-hx-align-self`             | Flex / Grid 单元格自身对齐          |
| `data-hx-grid-cell-row`          | Grid 单元格行起始                      |
| `data-hx-grid-cell-rows`         | Grid 单元格行跨度                       |
| `data-hx-grid-cell-col`          | Grid 单元格列起始                   |
| `data-hx-grid-cell-cols`         | Grid 单元格列跨度                       |
| `data-hx-justify-self`           | Grid 单元格自身对齐             |
| `data-hx-first-element`          | 用户为浮层设置的焦点目标     |

---

## 使用数据属性设置样式

由于每个组件都通过 `data-hx-*` 属性暴露状态，你可以直接在 CSS 中定位精确状态：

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

组件类型标记（`data-hx-button`、`data-hx-input` 等）始终写入组件的根元素，因此是可靠的选择器锚点。
