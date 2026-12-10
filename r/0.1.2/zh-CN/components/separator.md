# Separator

## 基本用法

视觉分隔线。渲染 `<div>`。

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 方向。`'dir-x'` = 水平，`'dir-y'` = 垂直 |
| `color` | `HxColor` | — | 线条颜色 |
| `size` | size token | — | 线条长度（水平）或高度（垂直）。粗细固定为 1px |
| `marginX` | size token | `none` | 水平外边距 |
| `marginY` | size token | `none` | 垂直外边距 |
| `$model` | `HxObject<T>` | — | 响应式模型 |

## 原生 DOM 事件

所有标准 `<div>` 事件都会被转发。作为视觉分隔线，实践中很少需要 DOM 事件监听器。

## 全局配置

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## 垂直分隔线

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```
