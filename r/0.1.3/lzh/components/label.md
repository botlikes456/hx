# 标签

## 初用

有饰之文字标签，具悬停/活动之态，亦可选系于模型。渲染为 `<span>`。

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 标签之内容。前缀 `~` 者为 i18n 之键；书 `\~` 以示字面之首 `~`。兼有 `$model` 与 `$field` 时，此见略 |
| `color` | `HxColor` | — | 文字之色 |
| `opaque` | `boolean` | — | 文字之后示不透明之底 |
| `clickable` | `boolean` | — | `cursor: pointer` 之样式 |
| `hoverable` | `boolean` | — | 启悬停之视觉效果 |
| `hovered` | `boolean` | — | 强制悬停之态（受控） |
| `active` | `boolean` | — | 强制活动/按下之态（受控） |
| `borderRadius` | `HxBorderRadius` | — | 圆角 |
| `valueUseI18N` | `boolean` | `false` | 于 `$model` / `$field` 所读之值施 i18n。静态之 `text` 则依其 `~` 前缀而解 |
| `format` | `HxFormats` | — | 施于任何标签文字之格式转换器，含静态之 `text`。可为预定义之码（`ng` / `nf0`-`nf6`（英文分组）、`df` / `tf` / `dtf`），或 `(value) => ReactNode` 之函数；其余诸码，含预定义之本地化变体，皆须先经 `HxFmt.install(code, func, languageCode?)` 注册 |
| `paddingX` | `HxLabelPaddingX` | — | 水平内距（`HxPadding` 或 `'text-indent'`） |
| `paddingY` | `HxPadding` | — | 垂直内距 |
| `indent` | `boolean` | — | 内容两侧留行内之缩，同 `paddingX="text-indent"` |
| `singleLineEllipsis` *(data attr)* | — | — | 非 prop；输入于纯文字之标签设 `data-hx-label-single-line-ellipsis`，使其单行而溢出时示省略，元素之子则仍守默认之弹性布局 |
| `data-hx-label-input-embed` *(data attr)* | — | — | 用户所设之标，用于嵌于输入框 prefix／suffix 内之标签；连其高、内距及状态之色于周围输入框（组件亦自用于其内嵌标签） |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | 用户所设之标，用于输入框前／后侧之文字内嵌标签；须并设 `data-hx-label-input-embed`，添标准水平内距（邻图标标签时向图标一侧收为 4px），并去同侧后续文字标签重复之左内距。勿用于图标标签 |
| `data-hx-label-svg-icon` *(data attr)* | — | — | 用户所设之标，用于纯图标之内嵌标签；使标签为正方而居中其图。须并设 `data-hx-label-input-embed`，勿与 prefix／suffix 之标并用 |
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 既系，则示模型字段之值，而非 `text` |

## 原生 DOM 事件

凡 `<span>` 之事件皆得转发。启 `clickable` 或 `hoverable` 时有用：`onClick`、`onMouseEnter`、`onMouseLeave`。否则标签通常唯显，不需事件监听。

## 全局配置

为每一 `HxLabel` 定其默认。默认为渲染时读取，故配置全局而即效；标签所受之 prop 常胜。

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## 交互之态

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
