# 徽记

## 基本用法

小标或药丸，以示状态。渲染为 `<span>`。

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 徽记之内容 |
| `color` | `HxColor` | `'primary'` | 文字及背景之色 |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | 外观风格 |
| `size` | `'sm' \| 'std'` | `'sm'` | 大小之变体 |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | 圆角。`'round'` 则全圆如药丸 |
| `paddingX` | `HxLabelPaddingX` | `'md'` | 横向内距 |
| `valueUseI18N` | `boolean` | `false` | 对所自 `$model` / `$field` 读之值施以 i18n |
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 响应式文字之模型字段路径 |

另加 `HxLabel` 之诸属性，惟除 `opaque`、`borderRadius`。`variant="solid"`（默认）使所本之标不透明，故色满徽记；`outline` 与 `dashed` 则否。

## 原生 DOM 事件

标准 `<span>` 事件皆转发：`onClick`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onMouseMove`、`onFocus`、`onBlur`。实用徽记多为惟示之元。

## 全局配置

为每一 `HxBadge` 定其默认。默认于渲染时读取，故配置全局而立效；传于徽记之属性恒胜。

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## 状态变体

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
