# Alert

## الاستخدام الأساسي

مربع حوار تنبيه مشروط بأيقونة خاصة بكل نوع ورسالة وتذييل. مبني على `HxOverlay`.

التنبيه **قالب**: أعطه `id`، واعرضه مرة واحدة، ثم افتحه باستخدام `useHxOverlay().show(id, $model)`. لا يُعرض شيء حتى يُستدعى `show`.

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

يحدّد `kind` الأيقونة واللون؛ ولا يعرض `HxAlert` العادي **أي أزرار** إلا إذا مرّرت `leadingFooter` / `tailingFooter`.

## تنبيه السؤال

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## متغيرات جاهزة

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

تتلقى جميع دوال رد الاتصال `(event, $model, context)` ويُغلق التنبيه نفسه بعد تشغيل دالة رد الاتصال. `yes` مطلوب؛ و`no` اختياري.

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `id` | `string` | — | **مطلوب.** معرّف القالب المستخدم بواسطة `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | نوع التنبيه، أو عنصر أيقونة مخصص |
| `message` | `ReactNode` | — | رسالة متن التنبيه |
| `leadingFooter` | `ReactNode` | — | محتوى التذييل على اليسار |
| `tailingFooter` | `ReactNode` | — | محتوى التذييل على اليمين |

تضيف المتغيرات الجاهزة:

| المتغير | الخاصية | النوع |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (مطلوب)، `no` | `(ev, $model, context) => void` |

يستبعد `HxAlertProps` الخصائص `role`، و`maxHeight`، و`hideOnClickBackdrop`، و`hideOnEscape`، و`children` من خصائص التراكب. يُقبل `width` من حيث النوع لكنه يُفرض دائمًا على `"sm"`. النقر على الخلفية وزر Escape لا يغلقان التنبيه.

## مطابقات النوع

| `kind` | الأيقونة | اللون | الأزرار |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (أزرق) | لا شيء في `HxAlert` العادي؛ OK في `HxInfoAlert` |
| `'success'` | `Success` | `success` (أخضر) | OK في `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (برتقالي) | OK في `HxWarnAlert` |
| `'error'` | `Error` | `danger` (أحمر) | OK في `HxErrorAlert` |
| `'question'` | `Question` | `info` (أزرق) | Yes / No في `HxQuestionAlert` |

## التأكيد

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
