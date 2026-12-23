# 带标签组件

## 基本用法

在任意响应式组件上方添加标签行的高阶组件。标签通过 `HxLabel` 渲染，因此以 `~` 开头的字符串会作为 i18n key 翻译。可选 tooltip 挂载在标签旁的图标上。

---

## HxWithLabel (HOC)

用标签行包裹任意响应式组件：第一行是 `$label` 和 tooltip 图标，第二行是被包裹的组件。包装器为纵向 flex 容器，被包裹组件占满宽度。HOC 会解析 `$visible`、`$disabled` 和 `$readonly` 并将解析后的布尔值传给被包裹组件，同时自行消费布局 props（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`），并将它们写到包装器 `<div data-hx-with-label-box="">` 上。

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | 通过 `HxLabel` 渲染的标签内容。添加 `~` 前缀可作 i18n key |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | 显示在标签图标上的 tooltip；省略则不显示图标 |
| `$domLabelBox` | HTML 属性 | — | 附加到包装器 `<div>` 上的属性 |

### `$labelTooltip`

在共享 tooltip 选项（`content`、`position`、`zIndex`、`showDelay`、`hideDelay`）基础上增加 `icon` 字段。tooltip 仅挂载在图标上。

| `icon` | 渲染的图标 | 颜色 |
|--------|---------------|-------|
| `'required'`（默认） | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| 任意 `ReactNode` | 原样渲染 | — |

`info` 和 `question` 会额外增加行首外边距，避免圆形轮廓过于贴近标签文字。

### 数据属性

| 属性 | 用法 |
|-----------|-------|
| `data-hx-with-label-box` | 包装器 `<div>`；承载布局 props 和包装器 HTML props |
| `data-hx-with-label-row` | 第一行的 `<div>`，包含标签和图标 |
| `data-hx-with-label-text` | 标签 `HxLabel` span |
| `data-hx-with-label-icon` | 图标 `HxLabel` span |
| `data-hx-with-label-icon-kind` | 预设图标类型：`required` / `info` / `question`；自定义图标时不存在 |

---

## 创建带标签的组件

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

请在模块（或 `const`）层级定义包装后的组件，不要在 render 函数中调用 `HxWithLabel`，这样 React 才能保持组件身份稳定。


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
