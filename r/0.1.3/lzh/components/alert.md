# 警示

## 基本用法

模态之警示对话框，依型而有图标、消息与页脚。筑于 `HxOverlay`。

警示乃一**模板**：予之 `id`，渲之一次，然后以 `useHxOverlay().show(id, $model)` 开之。`show` 未呼之前，无所渲。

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

`kind` 择其图标与色；朴素之 `HxAlert` **不渲钮**，唯传 `leadingFooter`／`tailingFooter` 则不然。

## 询问之警示

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## 预制之变体

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

诸回调皆受 `(event, $model, context)`，而警示于回调行后自阖。`yes` 必填；`no` 可略。

## Props

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `id` | `string` | — | **必填。** `show()` 所用之模板 id |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | 警示之型，或自定义之图标元 |
| `message` | `ReactNode` | — | 警示之消息 |
| `leadingFooter` | `ReactNode` | — | 页脚左之内容 |
| `tailingFooter` | `ReactNode` | — | 页脚右之内容 |

预制之变体所加：

| 变体 | Prop | 类型 |
|---------|------|------|
| `HxInfoAlert`／`HxSuccessAlert`／`HxWarnAlert`／`HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes`（必填）、`no` | `(ev, $model, context) => void` |

`HxAlertProps` 于覆之 props 中略 `role`、`maxHeight`、`hideOnClickBackdrop`、`hideOnEscape` 与 `children`。`width` 虽为类型所受，然恒强为 `"sm"`。点背景与 Escape 皆不闭警示焉。

## 型之映射

| `kind` | 图标 | 色 | 钮 |
|--------|------|--------|---------|
| `'info'` | `Info` | `info`（蓝） | 朴素 `HxAlert` 无；`HxInfoAlert` 有 OK |
| `'success'` | `Success` | `success`（绿） | `HxSuccessAlert` 有 OK |
| `'warn'` | `Exclamation` | `warn`（橙） | `HxWarnAlert` 有 OK |
| `'error'` | `Error` | `danger`（红） | `HxErrorAlert` 有 OK |
| `'question'` | `Question` | `info`（蓝） | `HxQuestionAlert` 有 Yes／No |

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
