# 标签

## 基本用法

带悬停/活动状态与可选模型绑定的样式化文本标签。渲染为 `<span>`。

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 标签内容。以 `~` 为前缀表示 i18n 键；写入 `\~` 可显示字面量前缀 `~`。当同时指定 `$model` 与 `$field` 时忽略 |
| `color` | `HxColor` | — | 文本颜色 |
| `opaque` | `boolean` | — | 在文本后方显示不透明背景 |
| `clickable` | `boolean` | — | `cursor: pointer` 样式 |
| `hoverable` | `boolean` | — | 启用悬停视觉效果 |
| `hovered` | `boolean` | — | 强制悬停状态（受控） |
| `active` | `boolean` | — | 强制活动/按下状态（受控） |
| `borderRadius` | `HxBorderRadius` | — | 圆角 |
| `valueUseI18N` | `boolean` | `false` | 对从 `$model` / `$field` 读取的值应用 i18n。静态 `text` 则改为根据其 `~` 前缀解析 |
| `format` | `HxFormats` | — | 应用于任意标签文本（包括静态 `text`）的格式转换器。预定义代码（`ng` / `nf0`-`nf6`（英文分组）、`df` / `tf` / `dtf`）或一个 `(value) => ReactNode` 函数；其他所有代码（包括预定义代码的本地化变体）必须先通过 `HxFmt.install(code, func, languageCode?)` 注册 |
| `paddingX` | `HxLabelPaddingX` | — | 水平内边距（`HxPadding` 或 `'text-indent'`） |
| `paddingY` | `HxPadding` | — | 垂直内边距 |
| `indent` | `boolean` | — | 保持内容两侧行内缩进，等同于 `paddingX="text-indent"` |
| `singleLineEllipsis` *(data attr)* | — | — | 不是 prop；输入框会在纯文本标签上设置 `data-hx-label-single-line-ellipsis`，使其在溢出时以单行省略号渲染（元素子级保持默认 flex 布局） |
| `data-hx-label-input-embed` *(data attr)* | — | — | 用户设置的标记，用于嵌入输入框 prefix/suffix 内的标签；将高度、padding 和状态颜色关联到周围输入框（组件也会在内部为自身嵌入式标签设置它） |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | 用户设置的标记，用于输入框前/后侧的文本嵌入式标签；需配合 `data-hx-label-input-embed`，添加标准水平 padding（紧邻图标标签时朝向图标一侧缩为 4px），并移除同一侧后续文本标签重复的左侧 padding。不要用于图标标签 |
| `data-hx-label-svg-icon` *(data attr)* | — | — | 用户设置的标记，用于纯图标嵌入式标签；将标签尺寸设为正方形并居中图标。需配合 `data-hx-label-input-embed`，且不得与 prefix/suffix 标记组合 |
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 绑定时显示模型字段值而非 `text` |

## 原生 DOM 事件

所有 `<span>` 事件都会被转发。当启用 `clickable` 或 `hoverable` 时很有用：`onClick`、`onMouseEnter`、`onMouseLeave`。否则 Label 通常仅用于展示，不需要事件监听器。

## 全局配置

为每个 `HxLabel` 设置默认值。默认值在渲染时读取，因此配置会全局立即生效；传给标签的 prop 始终优先。

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## 交互状态

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
