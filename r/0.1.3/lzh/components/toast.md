# 轻示

## 基本用法

不阻之告示，附可选之自散，筑于 `HxOverlay`，以 toast 之角色定位焉。

轻示乃一**模板**：予之 `id`，渲之一次，然后以 `useHxOverlay().show(id, $model)` 开之。

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## 预制之变体

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `id` | `string` | — | **必填。** `show()` 所用之模板 id |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | 轻示之型或自定义之图标 |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | 轻示所现之屏角 |
| `message` | `ReactNode` | — | 轻示之消息内容 |
| `dismissDelay` | `boolean \| number` | — | `true` = 全局默认（5000 ms）；`number` = 其迟，至少 2000 ms；`false` 或略 = 不自散 |
| `leadingFooter` | `ReactNode` | — | 页脚左之内容 |
| `tailingFooter` | `ReactNode` | — | 页脚右之内容 |
| `onDismissed` | `($model, context) => void` | — | 轻示见散时发——由「散」之钮或散去之迟（无事件对象，故无 `ev` 之参）。经隐之受检而接，故每一轻示之例至多发一次 |

`HxToastProps` 略 `role`、`width`、`maxHeight`、`hideOnClickBackdrop`、`hideOnEscape`、`tabTrap`、`autoGrabFocus` 与 `children`。宽定为 `"md"`，而点背景／Escape 终不闭轻示。

## 预制之行为

| 组件 | 自散 | 默认之钮 |
|-----------|-------------|----------------|
| `HxInfoToast` | 是（5000 ms） | 散 |
| `HxSuccessToast` | 是（5000 ms） | 散 |
| `HxWarnToast` | 是（5000 ms） | 散 |
| `HxErrorToast` | 否 | 散 |

预制之变体略 `type`、`leadingFooter` 与 `tailingFooter`：其「散」之钮不可覆。

## 散去之迟

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
