# Badge

## 基本用法

用于状态指示的小标签/胶囊。渲染 `<span>`。

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 标记内容 |
| `color` | `HxColor` | `'primary'` | 文本和背景颜色 |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | 视觉样式 |
| `size` | `'sm' \| 'std'` | `'sm'` | 尺寸变体 |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | 圆角半径。`'round'` = 完全圆角的胶囊 |
| `paddingX` | `HxLabelPaddingX` | `'md'` | 水平内边距 |
| `valueUseI18N` | `boolean` | `false` | 对从 `$model` / `$field` 读取的值应用 i18n |
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 响应式文本的模型字段路径 |

此外还有除 `opaque`、`borderRadius` 之外的所有 `HxLabel` props。`variant="solid"`（默认）会以不透明方式渲染底层 label，因此颜色填充标记；`outline` 和 `dashed` 不会。

## 原生 DOM 事件

所有标准 `<span>` 事件都会被转发：`onClick`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onMouseMove`、`onFocus`、`onBlur`。实践中，Badge 通常是仅用于显示的元素。

## 全局配置

为每个 `HxBadge` 设置默认值。默认值在渲染时读取，因此配置会立即全局生效；传给 badge 的属性始终优先。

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
