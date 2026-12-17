# 附标签

## 基本用法

于任一响应式组件之上加标签行之高阶组件。标签藉 `HxLabel` 而渲，故以 `~` 起之字符串，作 i18n 之键而译。可选之提示，附于标签旁之图标。

---

## HxWithLabel（高阶组件）

以标签行裹任一响应式组件：首行置 `$label` 与提示之图标，次行置所裹之组件。包裹为纵列 flex 容器，所裹组件占其全宽。HOC 解 `$visible`、`$disabled`、`$readonly`，以所解之布尔值传于所裹组件，且自受布局之属性（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`），书之于包裹 `<div data-hx-with-label-box="">`。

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

### 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | 藉 `HxLabel` 渲之标签内容。前缀 `~` 则为 i18n 之键 |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | 示于标签图标上之提示；略之则隐其图标 |
| `$domLabelBox` | HTML 属性 | — | 附于包裹 `<div>` 之属性 |

### `$labelTooltip`

于共用提示之选项（`content`、`position`、`zIndex`、`showDelay`、`hideDelay`）外加 `icon` 字段。提示唯附于图标。

| `icon` | 所渲之图标 | 色 |
|--------|---------------|-------|
| `'required'`（默认） | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| 任一 `ReactNode` | 如原而渲 | — |

`info` 与 `question` 另加行首之外边距，免其圆形之廓过于迫近标签之文。

### 数据属性

| 属性 | 用法 |
|-----------|-------|
| `data-hx-with-label-box` | 包裹 `<div>`；承受布局之属性与包裹之 HTML 属性 |
| `data-hx-with-label-row` | 首行之 `<div>`，藏标签与图标 |
| `data-hx-with-label-text` | 标签之 `HxLabel` span |
| `data-hx-with-label-icon` | 图标之 `HxLabel` span |
| `data-hx-with-label-icon-kind` | 预设图标之类：`required` / `info` / `question`；自定义图标则无 |

---

## 造附标签之组件

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

宜每模块（或每 `const`）定一已裹之组件，勿于 render 函数中呼 `HxWithLabel`，如此则 React 得保组件之身份恒定。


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
