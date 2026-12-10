# ButtonBar

## 基本用法

水平栏，将按钮分为 leading（左侧）和 tailing（右侧）两个区域。继承 `HxFlex`。

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | 左侧按钮 |
| `tailing` | `ReactNode` | — | 右侧按钮 |
| `gapX` | size token | `'xs'` | 按钮之间的水平间距 |
| `gapY` | size token | `'xs'` | 按钮之间的垂直间距 |
| `paddingX` | size token | `'lg'` | 水平内边距 |
| `paddingT` | size token | `'md'` | 顶部内边距 |
| `paddingB` | size token | `'md'` | 底部内边距 |

继承所有 `HxFlex` props，但 `justifyContent` 和 `children` 除外。

## 对齐逻辑

| 状态 | `justify-content` |
|-------|-------------------|
| `leading` 和 `tailing` 都存在 | `space-between` |
| 只有 `leading` | `start` |
| 只有 `tailing` | `end` |

该值写入为 `data-hx-justify-content`（`start` / `end`，而不是 `flex-start` / `flex-end`）。

## HxCompactButtonBar

与 `HxButtonBar` 相同，但 `paddingX`、`paddingT` 和 `paddingB` 都设为 `'none'`；`gapX` / `gapY` 保持 `'xs'`。

## 原生 DOM 事件

与 `HxFlex` 相同：转发所有 `<div>` 事件，布局容器很少需要。

## 全局配置

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## 分组按钮

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
