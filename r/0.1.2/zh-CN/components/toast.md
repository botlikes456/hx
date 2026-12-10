# Toast

## 基本用法

非阻塞通知，带有可选的自动关闭。构建于 `HxOverlay` 之上，使用 toast 角色定位。

toast 是一个**模板**：为它指定 `id`，渲染一次，然后用 `useHxOverlay().show(id, $model)` 打开它。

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

## 预构建变体

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `id` | `string` | — | **必填。** `show()` 使用的模板 id |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | toast 类型或自定义图标 |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | toast 出现的屏幕角落 |
| `message` | `ReactNode` | — | toast 消息内容 |
| `dismissDelay` | `boolean \| number` | — | `true` = 全局默认值（5000 ms）；`number` = 该延迟，下限为 2000 ms；`false` 或省略 = 不自动关闭 |
| `leadingFooter` | `ReactNode` | — | 左侧底栏内容 |
| `tailingFooter` | `ReactNode` | — | 右侧底栏内容 |
| `onDismissed` | `($model, context) => void` | — | 当 toast 被关闭时触发——通过 Dismiss 按钮或关闭延迟（没有事件对象，因此没有 `ev` 参数）。通过隐藏接受检查接入，因此每个 toast 实例最多触发一次 |

`HxToastProps` 省略 `role`、`width`、`maxHeight`、`hideOnClickBackdrop`、`hideOnEscape`、`tabTrap`、`autoGrabFocus` 和 `children`。宽度固定为 `"md"`，点击背景 / Escape 永远不会关闭 toast。

## 预构建行为

| 组件 | 自动关闭 | 默认按钮 |
|-----------|-------------|----------------|
| `HxInfoToast` | 是（5000 ms） | Dismiss |
| `HxSuccessToast` | 是（5000 ms） | Dismiss |
| `HxWarnToast` | 是（5000 ms） | Dismiss |
| `HxErrorToast` | 否 | Dismiss |

预构建变体省略 `type`、`leadingFooter` 和 `tailingFooter`：它们的 Dismiss 按钮无法被覆盖。

## 关闭延迟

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
