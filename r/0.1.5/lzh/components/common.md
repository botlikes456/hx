# 通义

通用于一切 Hx 组件之式：全局配置、上下文、文饰之例、原生事件之转发，及共享之选项类型。

---

## 全局配置

每组件之族皆出 `configHx*()` 之函数。默认为渲染时读取（非拘于闭包），故配置全局而即效。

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

若欲一途而设，`HxSettings.setup(settings)` 受一以族名为键之对象（`root`、`overlay`、`tooltip`、`withCheck`、`withCheckContext`、`withPopup`，……），而呼相应之 `configHx*` 函数。

### 模型之格式

`configHxRoot()` 亦为模型值之显设全局之格式式样：

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## 上下文与主题

| 导出 | 用 |
|--------|---------|
| `HxRoot` / `useHxContext` | 应用之根；供 `$model` 之中介、主题、语言、浮幕、提示、层级、校验登记 `checks`，及全局重置之旗；渲染 `data-hx-root`，并具唯一之 `data-hx-root-handle` |
| `HxThemeProvider` / `useHxTheme` | 主题之制：`initialize`、`switchTo`、`light`、`dark`、`system`、`clear`、`current`、`currentForDOM`。切换则书 `data-hx-theme` 于根/portal 之节点，而不重渲染其子 |
| `HxLanguageProvider` / `useHxLanguage` | 语言之制（见 [国际化](/components/i18n)） |
| `HxOverlayProvider` / `useHxOverlay` | 浮幕模板之 `show(id, $model, callback)`（见 [浮幕](/components/overlay)） |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | 逐模板之实例登记与隐藏之毕 |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | 逐实例之 `getHandle()` 与 `hide`；自任何上下文可经 `findClosestHxOverlayInstance(useHxContext())` 及之 |
| `HxHierarchyProvider` | 裹组件之上下文入于祖先之链（映 React 之树）；配 `useHxHierarchy` / `useHxHierarchyBound` 与 DOM 之寻者（见 [钩子](/components/hooks#usehxhierarchy)） |
| `HxTooltipProvider` / `useHxTooltip` | 提示之 portal 与生灭（见 [提示](/components/tooltip)） |

`HxRoot` 已嵌套主题、语言、浮幕与提示之 provider；唯于其外构建时，方需独渲染诸 provider。

## 提示（附属）

提示乃附属之能，非独立之组件也。凡受通有 props 之组件，皆可藉共享之 `tooltip` prop 而附之；`usePropsToDomExpose` 接 `onMouseEnter` / `onMouseLeave`（唯悬停，非焦点）。欲全权制之，组件则用提示之上下文（`useHxTooltip`）。

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

十二位、上下文 API 与 `configHxTooltip` 之默认，见 [提示](/components/tooltip)。

---

## 文饰之例

组件以 `data-*` 属性为文饰——不用 CSS-in-JS。设计令牌皆居 `src/styles/variables/` 中，按类而分，由 `variables/index.css` 总之。组件之文饰，编为 `src/styles/common/` 中共有之规，及 `src/styles/components/<name>/` 中逐组件之模；每模设文饰之槽变量（`--hx-*-this` / `--hx-*-this-default`），为共有之规所取，故父或用者欲改组件之一端，惟设一槽，不必重饰其内。

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

`HxColor`、`HxSize`、`HxDirection` 等值，皆字符串字面之并，直映 CSS 自定义属性。

### 层叠之层

每样式表皆入 `hx` 层叠之层：`src/styles/index.css` 以 `layer(hx)` 引入诸文件，所构建之 `hx-components.css` 则为单一 `@layer hx { ... }` 之块。故未入层之应用样式，常胜 hx 之样式，不问选择器之特异——改组件之规，既不需 `!important`，亦不需更强之选择器。

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

设计令牌亦循此规：于未入层之 CSS 中声明令牌，则改 hx 之默认。组件之字体令牌（`--hx-button-font-family`、`--hx-input-font-family`，……）默认 `--hx-font-family`，而每 `font-family` 之声明皆以其令牌为全字体之栈，故改之时，宜于令牌之值中含通用之族（如 `system-ui`）。

### 全局重置

库唯重置其所主者。`box-sizing: border-box` 与 `div { position: relative }` 皆限于 `[data-hx-root]` 与 `[data-hx-portal-root]` 之树，故宿主之页自守其盒模型。

`html` 与 `body` 之重置，由 `data-hx-reset-styles` 属性主之：

| 元素 | 属性 | 所由启闭 |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | `HxRoot` 之 prop `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | `HxRoot` 之 prop `resetBodyStyles` |

二者皆默认 `true`。可逐 provider 或全局而免：

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## 原生 DOM 事件之转发

诸组件皆转原生 DOM 事件于所依之 HTML 元素。内部不取之事件，则透而过之。各类元素所受之事件：

| 元素 | 事件 |
|---------|--------|
| `<button>` | `onClick`、`onMouseDown/Up/Enter/Leave/Move/Over/Out`、`onKeyDown/Up/Press`、`onFocus`、`onBlur`、`onTouchStart/End/Move`、`onPointerDown/Up/Enter/Leave` |
| `<input>` | 上述诸事 + `onChange`、`onInput`、`onBeforeInput`、`onCompositionStart/End/Update` |
| `<textarea>` | 同 `<input>` |
| `<div>`、`<span>` | `onClick`、`onMouseDown/Up/Enter/Leave/Move/Over/Out`、`onKeyDown/Up`、`onFocus`、`onBlur`、`onScroll`、`onTouchStart/End/Move`、`onPointerDown/Up/Enter/Leave` |
| `<svg>` | 凡标准 SVG 之指针/焦点事件 |

---

## 暂瘫

一故意怪异之属性名，以暂锁控件于一短操：

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

今唯 `HxSelect` 遵之。属性既在，
选择之输入则忽指针之激活、键盘之激活与清除之钮，
故下拉不可开。此非外观之 `disabled` 态——
控件仍守其貌与焦点——且唯护其入处：
既开之弹窗，则非其所及。

`HxPagination` 于页或页大小之请求在途时，
于其两选择皆设此属性，故一选择不得再发次请。
唯控件须锁而不改其 `$disabled` 之态时用之；
常禁仍宜用 `$disabled`。

---

## 选择之选项

选项之系（`HxSelectOptions`）为 `HxSelect`、`HxMSelect`、`HxMCheckbox` 与 `HxMRadio` 所共享。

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

无 `disabled` 之字段，亦无开放之索引签名。

### HxSelectOptions（并型）

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

函数之形，受模型与上下文，**非**搜索之字符串。选项既载，过滤则于客户端依标签而行；改其过滤，不复询。

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

此诸用者共享之相关 props：`optionsDependsOn`（所与之路径变更时刷新）与 `onOptionsChange`（`'none' | 'clear' | (options) => HxSelectOption | undefined`，默认 `'clear'`）。
