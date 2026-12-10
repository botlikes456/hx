# 按钮栏

## 基本用法

横栏，分钮为 leading（左）与 tailing（右）二区。扩 `HxFlex`。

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

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | 左之钮 |
| `tailing` | `ReactNode` | — | 右之钮 |
| `gapX` | 尺寸令牌 | `'xs'` | 钮间之横隙 |
| `gapY` | 尺寸令牌 | `'xs'` | 钮间之纵隙 |
| `paddingX` | 尺寸令牌 | `'lg'` | 横向之内距 |
| `paddingT` | 尺寸令牌 | `'md'` | 上之内距 |
| `paddingB` | 尺寸令牌 | `'md'` | 下之内距 |

承 `HxFlex` 之诸 props，唯除 `justifyContent` 与 `children`。

## 对齐之理

| 态 | `justify-content` |
|-------|-------------------|
| `leading` 与 `tailing` 俱在 | `space-between` |
| 唯 `leading` | `start` |
| 唯 `tailing` | `end` |

其值书为 `data-hx-justify-content`（`start`／`end`，非 `flex-start`／`flex-end`）。

## HxCompactButtonBar

与 `HxButtonBar` 同，唯 `paddingX`、`paddingT` 与 `paddingB` 皆设 `'none'`；`gapX`／`gapY` 仍为 `'xs'`。

## 原生 DOM 事件

与 `HxFlex` 同：凡 `<div>` 之事皆转致，然布局之容器罕需之。

## 全局配置

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## 群组之钮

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
