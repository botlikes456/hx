# Alert

## 基本用法

模态警告对话框，带有类型特定的图标、消息和底栏。构建于 `HxOverlay` 之上。

警告框是一个**模板**：为它指定 `id`，渲染一次，然后用 `useHxOverlay().show(id, $model)` 打开它。在调用 `show` 之前不会渲染任何内容。

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` 选择图标和颜色；普通的 `HxAlert` **不渲染任何按钮**，除非你传入 `leadingFooter` / `tailingFooter`。

## 询问警告框

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## 预构建变体

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

所有回调接收 `(event, $model, context)`，回调运行后警告框会自行关闭。`yes` 必填；`no` 可选。

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `id` | `string` | — | **必填。** `show()` 使用的模板 id |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | 警告类型，或自定义图标元素 |
| `message` | `ReactNode` | — | 警告正文消息 |
| `leadingFooter` | `ReactNode` | — | 左侧底栏内容 |
| `tailingFooter` | `ReactNode` | — | 右侧底栏内容 |

预构建变体增加：

| 变体 | Prop | 类型 |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes`（必填）、`no` | `(ev, $model, context) => void` |

`HxAlertProps` 从浮层 props 中省略 `role`、`maxHeight`、`hideOnClickBackdrop`、`hideOnEscape` 和 `children`。`width` 被类型接受，但始终强制为 `"sm"`。点击背景和 Escape 不会关闭警告框。

## 类型映射

| `kind` | 图标 | 颜色 | 按钮 |
|--------|------|--------|---------|
| `'info'` | `Info` | `info`（蓝色） | 普通 `HxAlert` 无；`HxInfoAlert` 为 OK |
| `'success'` | `Success` | `success`（绿色） | `HxSuccessAlert` 为 OK |
| `'warn'` | `Exclamation` | `warn`（橙色） | `HxWarnAlert` 为 OK |
| `'error'` | `Error` | `danger`（红色） | `HxErrorAlert` 为 OK |
| `'question'` | `Question` | `info`（蓝色） | `HxQuestionAlert` 为 Yes / No |

## 确认

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
