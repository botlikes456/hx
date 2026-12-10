# Callout

## 基本用法

带有图标与文本的行内提示消息。

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`、`'success'`、`'question'`、`'warn'`、`'error'`，或自定义图标元素 |
| `message` | `ReactNode` | — | 消息内容 |

`HxCalloutProps` 继承自 `HxFlexProps`（除 `direction`、`wrap` 和 `children` 外），因此 `$model`、`$field`、`justifyContent`、`alignItems`、`alignContent`、`gapX`、`gapY`、`border`、`borderRadius`、`paddingX/T/B`、flex/grid 单元格 props 以及 data 属性透传均可使用。`configHxCallout` 为 `border`、`borderRadius` 和内边距提供默认值。

## Kind 映射

| `kind` | 图标 | 颜色 |
|--------|------|-------|
| `'info'` | `Info` | 蓝色 |
| `'success'` | `Success` | 绿色 |
| `'question'` | `Question` | primary（蓝色） |
| `'warn'` | `Exclamation` | 黄色 |
| `'error'` | `Error` | 红色 |

## 原生 DOM 事件

所有标准的 `<div>` 事件都会被转发。Callout 是仅用于展示的元素——实践中很少需要事件监听器。

## 全局配置

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Question 类型

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
