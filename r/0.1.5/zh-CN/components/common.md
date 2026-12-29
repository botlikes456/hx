# 通用概念

适用于所有 Hx 组件的共享模式：全局配置、上下文、样式约定、原生事件转发，以及共享的选项类型。

---

## 全局配置

每个组件组都暴露一个 `configHx*()` 函数。默认值在渲染时读取（不会捕获在闭包中），因此配置会全局立即生效。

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

如需单一入口，`HxSettings.setup(settings)` 接受一个以组名为键的对象（`root`、`overlay`、`tooltip`、`withCheck`、`withCheckContext`、`withPopup` 等），并调用匹配的 `configHx*` 函数。

### 模型格式

`configHxRoot()` 还会为模型值的显示设置全局格式模式：

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## 上下文与主题

| 导出 | 用途 |
|--------|---------|
| `HxRoot` / `useHxContext` | 应用根；提供 `$model` 中介支持、主题、语言、浮层、tooltip、层级、检查注册表 `checks` 以及全局重置标志；渲染带有唯一 `data-hx-root-handle` 的 `data-hx-root` |
| `HxThemeProvider` / `useHxTheme` | 主题控制：`initialize`、`switchTo`、`light`、`dark`、`system`、`clear`、`current`、`currentForDOM`。切换会在根/portal 节点上写入 `data-hx-theme`，且不会重新渲染子级 |
| `HxLanguageProvider` / `useHxLanguage` | 语言控制（参见 [I18n](/components/i18n)） |
| `HxOverlayProvider` / `useHxOverlay` | 用于浮层模板的 `show(id, $model, callback)`（参见 [Overlay](/components/overlay)） |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | 逐模板的实例注册与隐藏完成 |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | 逐实例的 `getHandle()` 与 `hide`；可从任意上下文通过 `findClosestHxOverlayInstance(useHxContext())` 访问 |
| `HxHierarchyProvider` | 将组件上下文包装进祖先链（镜像 React 树）；配合 `useHxHierarchy` / `useHxHierarchyBound` 和 DOM 查找器使用（参见 [Hooks](/components/hooks#usehxhierarchy)） |
| `HxTooltipProvider` / `useHxTooltip` | Tooltip portal 与生命周期（参见 [Tooltip](/components/tooltip)） |

`HxRoot` 已经嵌套了主题、语言、浮层和 tooltip provider；仅在它之外构建时才需要单独渲染这些 provider。

## Tooltip（附属能力）

Tooltip 是一种附属能力，而非独立组件。任何接受通用 props 的组件都可以通过共享的 `tooltip` prop 附加一个；`usePropsToDomExpose` 会接好 `onMouseEnter` / `onMouseLeave`（仅悬停，不含焦点）。如需完全控制，组件可使用 tooltip 上下文（`useHxTooltip`）。

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

关于 12 种位置、上下文 API 与 `configHxTooltip` 默认值，参见 [Tooltip](/components/tooltip)。

---

## 样式约定

组件使用 `data-*` 属性进行样式化——没有 CSS-in-JS。所有设计 token 位于 `src/styles/variables/`，按类别拆分并由 `variables/index.css` 汇总。组件样式组织为 `src/styles/common/` 中的共享规则，加上 `src/styles/components/<name>/` 中的逐组件模块；每个模块设置共享规则所消费的样式插槽变量（`--hx-*-this` / `--hx-*-this-default`），因此父级或使用方只需设置一个插槽即可覆盖组件的某个方面，而无需重新样式化其内部。

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

`HxColor`、`HxSize`、`HxDirection` 等值是直接映射到 CSS 自定义属性的字符串字面量联合类型。

### 级联层

每个样式表都被导入 `hx` 级联层：`src/styles/index.css` 使用 `layer(hx)` 导入每个文件，构建后的 `hx-components.css` 以单个 `@layer hx { ... }` 块发布。因此，未分层的应用样式总是胜过 hx 样式，无论选择器特异性如何——覆盖组件规则既不需要 `!important`，也不需要更强的选择器。

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

设计 token 遵循相同规则：在未分层 CSS 中声明 token 会覆盖 hx 默认值。组件字体 token（`--hx-button-font-family`、`--hx-input-font-family` 等）默认为 `--hx-font-family`，且每个 `font-family` 声明都将其 token 作为整个字体栈消费，因此在覆盖 token 时应在其值中包含一个通用字体族（例如 `system-ui`）。

### 全局重置

该库只重置它自己拥有的内容。`box-sizing: border-box` 与 `div { position: relative }` 的作用域限定在 `[data-hx-root]` 与 `[data-hx-portal-root]` 树内，因此宿主页面保留自己的盒模型。

`html` 与 `body` 的重置由 `data-hx-reset-styles` 属性驱动：

| 元素 | 属性 | 控制者 |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | `HxRoot` 的 `resetHtmlStyles` prop |
| `<body>` | `data-hx-reset-styles` | `HxRoot` 的 `resetBodyStyles` prop |

两者默认均为 `true`。可按 provider 或全局方式关闭：

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## 原生 DOM 事件转发

所有组件都会将原生 DOM 事件转发到底层 HTML 元素。未被内部消费的事件会透传。各元素类型支持的事件类别：

| 元素 | 事件 |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | 以上全部 + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | 与 `<input>` 相同 |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | 所有标准 SVG 指针/焦点事件 |

---

## 临时瘫痪

一个刻意取名的古怪属性，用于在短暂操作期间锁定控件：

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

目前只有 `HxSelect` 支持它。当该属性存在时，选择器输入框会忽略指针激活、键盘激活和清除按钮，因此下拉菜单无法打开。它不是视觉上的 `disabled` 状态——控件保持其外观与焦点——而且它只守卫入口点：已经打开的弹出层不受其影响。

`HxPagination` 在页面或页大小请求进行中时会在其两个选择器上设置该属性，因此一个选择器无法发起第二个请求。仅当需要在不改变控件 `$disabled` 状态的情况下锁定它时才使用；常规禁用仍应使用 `$disabled`。

---

## 选择器选项

选项系统（`HxSelectOptions`）由 `HxSelect`、`HxMSelect`、`HxMCheckbox` 和 `HxMRadio` 共享。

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

没有 `disabled` 字段，也没有开放的索引签名。

### HxSelectOptions（联合类型）

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

函数形式接收模型与上下文，**而不是**搜索字符串。选项加载完成后，过滤是在客户端针对标签进行的；更改过滤条件不会重新查询。

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

这些使用方共享的相关 props：`optionsDependsOn`（当给定路径变化时刷新）和 `onOptionsChange`（`'none' | 'clear' | (options) => HxSelectOption | undefined`，默认 `'clear'`）。
