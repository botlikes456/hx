# 提示

## 初用

行内之警示，有图标与文字。

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`、`'success'`、`'question'`、`'warn'`、`'error'`，或自定之图标元素 |
| `message` | `ReactNode` | — | 消息之内容 |

`HxCalloutProps` 承 `HxFlexProps`（除 `direction`、`wrap` 与 `children`），故 `$model`、`$field`、`justifyContent`、`alignItems`、`alignContent`、`gapX`、`gapY`、`border`、`borderRadius`、`paddingX/T/B`、弹性/网格单元格之 props，及 data 属性之透传，皆受之。`configHxCallout` 供 `border`、`borderRadius` 与内距之默认。

## 种类之映射

| `kind` | 图标 | 色 |
|--------|------|-------|
| `'info'` | `Info` | 蓝 |
| `'success'` | `Success` | 绿 |
| `'question'` | `Question` | 主（蓝） |
| `'warn'` | `Exclamation` | 黄 |
| `'error'` | `Error` | 红 |

## 原生 DOM 事件

凡 `<div>` 之标准事件皆得转发。提示为唯显之元素——实践中鲜需事件监听。

## 全局配置

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## 疑问之种类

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
